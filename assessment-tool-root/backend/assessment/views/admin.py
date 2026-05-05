
# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/views/admin.py
#
# Responsibilities:
# - Mount the React SPA inside Django Admin via TemplateView.
# - Expose admin-only JSON APIs for SPA data, retention cleanup, and n8n email trigger.
# - Keep all endpoints behind Django Admin auth using admin_site.admin_view.
#
# Security:
# - All endpoints are wrapped with admin_site.admin_view (enforces staff auth, CSRF).
# - Explicit @csrf_exempt used only where the SPA or webhook constraints require it
#   (adjust if you later add CSRF tokens to SPA requests).
#
# Notes:
# - Explain each loop and conditional inline for maintainability.

from django.contrib import admin
from django.urls import path
from django.shortcuts import redirect, get_object_or_404
from django.http import JsonResponse, HttpResponseBadRequest
from django.views.decorators.csrf import csrf_exempt
from django.views.generic import TemplateView
from django.utils import timezone
from datetime import timedelta
import json
import os
import statistics
import requests  # ensure 'requests' is listed in requirements.txt

from ..models import AssessmentTaker
from ..services.calculations import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
)
from ..services.recommendations import pick_statistical_recommendations


class ReactAppView(TemplateView):
    """Render CRA build's index.html; React mounts the SPA into #root."""
    template_name = "index.html"


@admin.register(AssessmentTaker)
class AssessmentTakerAdmin(admin.ModelAdmin):
    """Admin registration with custom routes for the SPA and SPA data APIs."""

    list_display = ("name", "email", "submitted_at")

    def get_urls(self):
        """
        Extend the admin URLs with SPA routes and admin-protected APIs.
        No loops/ifs: we just build a list of path() entries and prepend to default.
        """
        urls = super().get_urls()
        custom = [
            # --- SPA routes (UI-only; React handles internal routing) ---
            path("choose/", self.admin_site.admin_view(ReactAppView.as_view()), name="assessment_choose"),
            path("settings/", self.admin_site.admin_view(ReactAppView.as_view()), name="assessment_settings"),
            path("<int:taker_id>/<str:which>/", self.admin_site.admin_view(ReactAppView.as_view()), name="assessment_dashboard"),
            path("<int:taker_id>/", self.admin_site.admin_view(self._redirect_default), name="assessment_dashboard_default"),

            # --- SPA data endpoints (JSON) ---
            path("api/data/<int:taker_id>/", self.admin_site.admin_view(self.assessment_data_api), name="assessment_data_api"),

            # --- Retention & housekeeping ---
            path("api/cleanup/", self.admin_site.admin_view(self.cleanup_api), name="assessment_cleanup_api"),

            # --- n8n email trigger (admin-initiated) ---
            path("api/n8n/send/", self.admin_site.admin_view(self.n8n_send_api), name="assessment_n8n_send_api"),
        ]
        # Return custom first so they win over defaults.
        return custom + urls

    def _redirect_default(self, request, taker_id):
        """
        Redirect bare /<taker_id>/ to a default SPA tab (quadrant).
        IF the route matches this view, we redirect to the canonical SPA path.
        """
        # No complex conditions; always redirect to quadrant tab for this taker.
        return redirect(f"/admin/assessment/assessmenttaker/{taker_id}/quadrant")

    @csrf_exempt
    def assessment_data_api(self, request, taker_id):
        """
        JSON for the SPA dashboard (one taker).
        Steps:
        - Fetch taker + responses.
        - Compute per-category averages and quadrant coordinates.
        - Build z-scores to estimate "level" per category (1..4).
        - Provide low/high question lists and axes comparison helpers.
        """
        taker = get_object_or_404(AssessmentTaker, pk=taker_id)

        # Query once; reuse for multiple calculations.
        qs = taker.responses.all()

        # Build plain list of dicts for lightweight JSON.
        responses = list(qs.values("question_id", "response_value"))

        # Derived metrics (pure functions over qs):
        coords = calculate_quadrant_coordinates(qs)
        averages = calculate_category_averages(qs)
        summary_data = pick_statistical_recommendations(coords)

        # Compute mean and std over category averages for z-scores.
        # IF no numeric averages exist → use defaults (mu=0, sd=1) to avoid ZeroDivision.
        vals = [v for v in averages.values() if isinstance(v, (int, float))]
        mu = statistics.mean(vals) if vals else 0.0
        sd = statistics.pstdev(vals) or 1.0
        # Dict comprehension; no loop body/ifs needed here besides 'vals' guard above.
        z = {cat: (avg - mu) / sd for cat, avg in averages.items()} if vals else {}

        # Build quick lists of "low"/"high" questions based on thresholds.
        # LOOP: iterate all response rows once.
        lows = [r["question_id"] for r in responses if r["response_value"] <= 2]  # IF value <=2 → "low"
        highs = [r["question_id"] for r in responses if r["response_value"] >= 4]  # IF value >=4 → "high"

        # Build category-level array with "level" derived from abs(z).
        categories = []
        # LOOP: visit each category average to compute a display level.
        for cat, avg in averages.items():
            # round(abs(z)) yields 0..N; clamp to [1..4] for UI.
            lvl_raw = round(abs(z.get(cat, 0)))
            # IF we had no vals at all, default to level=1; ELSE clamp between 1 and 4.
            level = max(1, min(4, int(lvl_raw))) if vals else 1
            categories.append({
                "name": cat,
                "average": avg,
                "level": level,
            })

        # Provide some cross-category axes comparisons used by UI charts.
        compare_axes = {
            "social_vs_learning": {
                "x": coords.get("Social and Cultural Learning", {}).get("x"),
                "y": coords.get("Learning Preferences", {}).get("y"),
            },
            "community_vs_motivation": {
                "x": coords.get("Community and Support Networks", {}).get("x"),
                "y": coords.get("Motivation and Problem-Solving", {}).get("y"),
            },
        }

        return JsonResponse({
            "taker": {
                "id": taker.id,
                "name": taker.name,
                "email": taker.email,
                "submitted_at": taker.submitted_at,
            },
            "quadrant_coordinates": coords,
            "category_averages": averages,
            "recommendation_summary": summary_data,
            "categories": categories,
            "compare_axes": compare_axes,
            "low_questions": lows,
            "high_questions": highs,
        })

    @csrf_exempt
    def cleanup_api(self, request):
        """
        POST /admin/assessment/assessmenttaker/api/cleanup/
        Body:
            { "older_than_days": <int>, "dry_run": true|false }
        Deletes takers older than the given age; cascades to responses.
        """
        # IF method not POST → reject (safety).
        if request.method != "POST":
            return HttpResponseBadRequest("POST required")

        # Parse JSON body safely.
        try:
            data = json.loads(request.body.decode("utf-8") or "{}")
        except Exception:
            return HttpResponseBadRequest("Invalid JSON body")

        older_than_days = data.get("older_than_days")
        dry_run = bool(data.get("dry_run", True))

        # IF invalid older_than_days → reject with clear message.
        if not isinstance(older_than_days, int) or older_than_days <= 0:
            return HttpResponseBadRequest("older_than_days must be a positive integer")

        # Compute cutoff timestamp.
        cutoff = timezone.now() - timedelta(days=older_than_days)

        # Filter matches once; reuse .count() for reporting.
        qs = AssessmentTaker.objects.filter(submitted_at__lt=cutoff)

        # IF dry_run → do not delete; just return would-be count.
        if dry_run:
            return JsonResponse({
                "ok": True,
                "dry_run": True,
                "cutoff": cutoff.isoformat(),
                "matches": qs.count(),
            })

        # ELSE perform deletion (cascades via FK).
        deleted = qs.count()
        qs.delete()
        return JsonResponse({
            "ok": True,
            "dry_run": False,
            "cutoff": cutoff.isoformat(),
            "deleted": deleted,
        })

    @csrf_exempt
    def n8n_send_api(self, request):
        """
        POST /admin/assessment/assessmenttaker/api/n8n/send/
        Body JSON:
          {
            "taker_id": <int>,           # required
            "to_email": "addr@ex.com",   # optional override for taker.email
            "template": "invite",        # optional; n8n flow can switch on this
            "metadata": {...}            # optional passthrough
          }
        Requires env var: N8N_ASSESS_EMAIL_WEBHOOK (full n8n webhook URL).
        """
        # IF method not POST → reject (safety).
        if request.method != "POST":
            return HttpResponseBadRequest("POST required")

        # Parse body JSON.
        try:
            data = json.loads(request.body.decode("utf-8") or "{}")
        except Exception:
            return HttpResponseBadRequest("Invalid JSON body")

        taker_id = data.get("taker_id")
        to_email = (data.get("to_email") or "").strip()
        template = (data.get("template") or "default").strip()
        metadata = data.get("metadata") or {}

        # IF taker_id invalid → reject early.
        if not isinstance(taker_id, int) or taker_id <= 0:
            return HttpResponseBadRequest("taker_id must be a positive integer")

        taker = get_object_or_404(AssessmentTaker, pk=taker_id)

        webhook = os.getenv("N8N_ASSESS_EMAIL_WEBHOOK", "").strip()
        # IF missing webhook config → misconfiguration.
        if not webhook:
            return HttpResponseBadRequest("Server misconfiguration: N8N_ASSESS_EMAIL_WEBHOOK is not set")

        # Build payload sent to n8n (kept minimal and explicit).
        payload = {
            "taker": {
                "id": taker.id,
                "name": taker.name,
                "email": taker.email,
                "submitted_at": taker.submitted_at.isoformat(),
            },
            "to_email": to_email or taker.email,  # IF override provided, use it; ELSE taker.email
            "template": template or "default",    # IF empty string passed, fallback to "default"
            "metadata": metadata,
        }

        # POST to n8n; network failures and HTTP errors are handled separately.
        try:
            r = requests.post(webhook, json=payload, timeout=10)
        except requests.RequestException as e:
            # Network-level failure: return 502 with a short message.
            return JsonResponse({"ok": False, "error": f"n8n request failed: {e}"}, status=502)

        # Try decoding JSON (n8n often returns JSON). Fall back to text.
        try:
            n8n_json = r.json()
        except Exception:
            n8n_json = {"text": r.text[:500]}

        # IF n8n returned 4xx/5xx → bubble it up as 502 to caller.
        if r.status_code >= 400:
            return JsonResponse({"ok": False, "status": r.status_code, "n8n": n8n_json}, status=502)

        # ELSE success.
        return JsonResponse({"ok": True, "n8n": n8n_json})


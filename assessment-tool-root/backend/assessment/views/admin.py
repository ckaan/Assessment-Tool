# assessment/views/admin.py
from django.contrib import admin
from django.urls import path, reverse
from django.shortcuts import redirect, get_object_or_404
from django.http import Http404
from django.template.response import TemplateResponse
import statistics

from ..models import AssessmentTaker
from ..services.calculations import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
)
from ..services.recommendations import RECOMMENDATIONS  # {cat: {1:[...],2:[...],3:[...],4:[...]}}


@admin.register(AssessmentTaker)
class AssessmentTakerAdmin(admin.ModelAdmin):
    list_display = ("name", "email", "submitted_at")
    change_form_template = "admin/assessment/change_form.html"

    def get_urls(self):
        urls = super().get_urls()
        custom = [
            path("choose/", self.admin_site.admin_view(self.choose_view), name="assessment_choose"),
            path("<int:taker_id>/<str:which>/", self.admin_site.admin_view(self.dashboard_view), name="assessment_dashboard"),
            path("<int:taker_id>/", self.admin_site.admin_view(self._redirect_default), name="assessment_dashboard_default"),
        ]
        return custom + urls

    def _redirect_default(self, request, taker_id):
        return redirect(reverse("admin:assessment_dashboard", args=[taker_id, "quadrant"]))

    def choose_view(self, request):
        takers = AssessmentTaker.objects.order_by("-submitted_at")
        return TemplateResponse(
            request,
            "admin/assessment/choose.html",
            {"takers": takers, "title": "Choose an Assessment"},
        )

    def dashboard_view(self, request, taker_id, which):
        taker = get_object_or_404(AssessmentTaker, pk=taker_id)

        # data
        qs         = taker.responses.all()
        responses  = list(qs.values("question_id", "response_value"))
        coords     = calculate_quadrant_coordinates(qs)
        averages   = calculate_category_averages(qs)  # {cat: avg 1..5}

        # z-scores (used only to derive a level 1..4; clamp & ensure at least 1)
        vals = list(averages.values())
        mu   = statistics.mean(vals)
        sd   = statistics.pstdev(vals) or 1.0
        z    = {cat: (avg - mu) / sd for cat, avg in averages.items()}

        # low/high question callouts
        lows  = [r["question_id"] for r in responses if r["response_value"] <= 2]
        highs = [r["question_id"] for r in responses if r["response_value"] >= 4]
        low_msg  = f"You rated question(s) {', '.join(map(str, lows))} low (≤2); consider targeted support." if lows else None
        high_msg = f"You rated question(s) {', '.join(map(str, highs))} high (≥4); leverage these strengths." if highs else None

        # build categories for Summary
        categories = []
        for cat, avg in averages.items():
            # level from |z| → round to nearest, clamp 1..4
            lvl_raw = round(abs(z[cat]))
            level   = max(1, min(4, int(lvl_raw)))

            cat_recs = RECOMMENDATIONS.get(cat, {}).get(level, []).copy()
            if low_msg:
                cat_recs.append(low_msg)
            if high_msg:
                cat_recs.append(high_msg)

            categories.append({
                "name":    cat,
                "average": avg,
                "level":   level,
                "recs":    cat_recs,
            })

        compare_axes = {
            "social_vs_learning": {
                "x": coords["Social and Cultural Learning"]["x"],
                "y": coords["Learning Preferences"]["y"],
            },
            "community_vs_motivation": {
                "x": coords["Community and Support Networks"]["x"],
                "y": coords["Motivation and Problem-Solving"]["y"],
            },
        }

        tpl_map = {
            "quadrant": "admin/assessment/quadrant_overview.html",
            "slp":      "admin/assessment/social_vs_learning.html",
            "cm":       "admin/assessment/community_vs_motivation.html",
            "summary":  "admin/assessment/summary.html",
            "settings": "admin/assessment/settings.html",
        }
        if which not in tpl_map:
            raise Http404(f"Unknown view: {which}")

        context = {
            "title":        f"Dashboard – {taker.name}",
            "taker_id":     taker_id,
            "coords":       coords,
            "compare_axes": compare_axes,
            "categories":   categories,
            "current_view": which,
            "nav_views":    list(tpl_map.keys()),
        }
        return TemplateResponse(request, tpl_map[which], context)

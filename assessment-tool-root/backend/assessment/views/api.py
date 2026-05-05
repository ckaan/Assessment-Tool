# backend/assessment/views/api.py
# Name: Caner Kaan Balseven
# Date: 2025-09-25
#
# Responsibilities:
# - DRF ViewSets for takers/responses.
# - CreateAPIView for full assessment submission (taker + 28 responses).
# - Results API assembling validated payload, derived metrics, and base64 graphs.
# - PNG endpoint that streams raw images for <img src="..."> usage.

from __future__ import annotations

import base64
from django.shortcuts import get_object_or_404
from django.http import HttpResponse, Http404
from rest_framework import viewsets, generics, status, filters
from rest_framework.views import APIView
from rest_framework.response import Response
from pydantic import ValidationError

from ..models import AssessmentTaker, AssessmentResponse
from ..serializers import (
    AssessmentTakerSerializer,
    AssessmentResponseSerializer,
    FullAssessmentSerializer,
)
from ..validators import ResponsesPayload
from ..services.calculations import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
)
from ..services.recommendations import pick_statistical_recommendations
from ..services.graph import render_quadrant_overview, render_category_bar


class AssessmentTakerViewSet(viewsets.ModelViewSet):
    """CRUD for AssessmentTaker with ordering by submitted_at (desc)."""
    queryset = AssessmentTaker.objects.all().order_by("-submitted_at")
    serializer_class = AssessmentTakerSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ["submitted_at"]


class AssessmentResponseViewSet(viewsets.ModelViewSet):
    """CRUD for individual AssessmentResponse rows (rarely used directly)."""
    queryset = AssessmentResponse.objects.all()
    serializer_class = AssessmentResponseSerializer


class SubmitAssessmentView(generics.CreateAPIView):
    """
    Create a taker and their 28 responses in one POST.
    The nested serializer enforces payload shape; DB rows are created in .create().
    """
    queryset = AssessmentTaker.objects.all()
    serializer_class = FullAssessmentSerializer


class AssessmentResultsView(APIView):
    """
    Assemble validated responses, derived metrics, and graphs for a given taker.
    """

    def get(self, request, taker_id: int):
        # Fetch taker (404 if missing).
        taker = get_object_or_404(AssessmentTaker, pk=taker_id)

        # Pull raw responses as simple dicts (question_id/response_value).
        raw = list(taker.responses.values("question_id", "response_value"))

        # Validate payload (exactly 28 items etc.) using Pydantic.
        try:
            payload = ResponsesPayload(responses=raw)
        except ValidationError as exc:
            return Response(
                {"error": "Invalid data", "details": exc.errors()},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Derived artifacts.
        averages = calculate_category_averages(taker.responses.all())
        coords = calculate_quadrant_coordinates(taker.responses.all())
        summary = pick_statistical_recommendations(coords)

        # Graphs (base64 PNGs).
        graphs = {
            "overview": render_quadrant_overview(coords),
            "per_category": {cat: render_category_bar(cat, coords) for cat in coords},
        }

        return Response({
            "name":                 taker.name,
            "email":                taker.email,
            "category_averages":    averages,
            "quadrant_coordinates": coords,
            "responses":            payload.model_dump()["responses"],
            "recommendations":      summary,
            "graphs":               graphs,
        })


def quadrant_png_view(request, taker_id: int, which: str):
    """
    GET /api/results/<taker_id>/graphs/<which>.png
    Render a specific graph as raw PNG bytes.
    """
    taker = get_object_or_404(AssessmentTaker, pk=taker_id)
    coords = calculate_quadrant_coordinates(taker.responses.all())

    if which == "overview":
        img_b64 = render_quadrant_overview(coords)
    else:
        mapping = {
            "community":  "Community and Support Networks",
            "social":     "Social and Cultural Learning",
            "preferences":"Learning Preferences",
            "motivation": "Motivation and Problem-Solving",
        }
        category = mapping.get(which)
        if not category or category not in coords:
            raise Http404("Unknown graph type")
        img_b64 = render_category_bar(category, coords)

    img_bytes = base64.b64decode(img_b64)
    return HttpResponse(img_bytes, content_type="image/png")

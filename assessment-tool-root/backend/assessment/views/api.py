# assessment/views/api.py
import io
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
    FullAssessmentSerializer
)
from ..validators import ResponsesPayload
from ..services.calculations import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
    quadrant_from_coords
)
from ..services.recommendations import pick_statistical_recommendations
from ..services.graph import render_quadrant_overview, render_category_bar


class AssessmentTakerViewSet(viewsets.ModelViewSet):
    queryset = AssessmentTaker.objects.all().order_by('-submitted_at')
    serializer_class = AssessmentTakerSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['submitted_at']


class AssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = AssessmentResponse.objects.all()
    serializer_class = AssessmentResponseSerializer


class SubmitAssessmentView(generics.CreateAPIView):
    queryset = AssessmentTaker.objects.all()
    serializer_class = FullAssessmentSerializer


class AssessmentResultsView(APIView):
    def get(self, request, taker_id):
        taker = get_object_or_404(AssessmentTaker, pk=taker_id)
        raw = list(taker.responses.values('question_id', 'response_value'))
        try:
            payload = ResponsesPayload(responses=raw)
        except ValidationError as exc:
            return Response(
                {"error": "Invalid data", "details": exc.errors()},
                status=status.HTTP_400_BAD_REQUEST
            )

        averages = calculate_category_averages(taker.responses.all())
        coords   = calculate_quadrant_coordinates(taker.responses.all())
        summary  = pick_statistical_recommendations(coords)
        graphs   = {
            "overview": render_quadrant_overview(coords),
            "per_category": {
                cat: render_category_bar(cat, coords)
                for cat in coords
            }
        }

        return Response({
            "name":                  taker.name,
            "email":                 taker.email,
            "category_averages":     averages,
            "quadrant_coordinates":  coords,
            "responses":             payload.dict()["responses"],
            "recommendations":       summary,
            "graphs":                graphs,
        })


def quadrant_png_view(request, taker_id, which):
    """
    GET /api/results/<taker_id>/graphs/<which>.png
    Renders the requested graph as a raw PNG.
    """
    taker = get_object_or_404(AssessmentTaker, pk=taker_id)
    coords = calculate_quadrant_coordinates(taker.responses.all())

    if which == 'overview':
        img_b64 = render_quadrant_overview(coords)
    else:
        mapping = {
            'community':  'Community and Support Networks',
            'social':     'Social and Cultural Learning',
            'preferences':'Learning Preferences',
            'motivation': 'Motivation and Problem-Solving'
        }
        category = mapping.get(which)
        if not category or category not in coords:
            raise Http404("Unknown graph type")
        img_b64 = render_category_bar(category, coords)

    img_bytes = base64.b64decode(img_b64)
    return HttpResponse(img_bytes, content_type='image/png')

from rest_framework import viewsets, generics, status, filters
from rest_framework.views import APIView
from rest_framework.response import Response

from pydantic import ValidationError

from .models import AssessmentTaker, AssessmentResponse
from .serializers import (
    AssessmentTakerSerializer,
    AssessmentResponseSerializer,
    FullAssessmentSerializer
)
from .utils import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
    quadrant_from_coords
)
from .validators import ResponsesPayload
from .recommendations import RECOMMENDATIONS

from django.views.generic import TemplateView


class DashboardView(TemplateView):
    template_name = "dashboard/index.html"


class AssessmentTakerViewSet(viewsets.ModelViewSet):
    """
    list / retrieve / create / update / destroy takers,
    with default ordering by newest first.
    """
    queryset = AssessmentTaker.objects.all()
    serializer_class = AssessmentTakerSerializer
    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['submitted_at']
    ordering = ['-submitted_at']


class AssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = AssessmentResponse.objects.all()
    serializer_class = AssessmentResponseSerializer


class SubmitAssessmentView(generics.CreateAPIView):
    queryset = AssessmentTaker.objects.all()
    serializer_class = FullAssessmentSerializer


class AssessmentResultsView(APIView):
    def get(self, request, taker_id):
        # 1) Fetch taker or return 404
        try:
            taker = AssessmentTaker.objects.get(pk=taker_id)
        except AssessmentTaker.DoesNotExist:
            return Response(
                {"error": "Taker not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        # 2) Pull raw responses from DB
        raw_qs = list(
            taker.responses.values('question_id', 'response_value')
        )

        # 3) Validate using Pydantic
        try:
            payload = ResponsesPayload(responses=raw_qs)
        except ValidationError as exc:
            return Response(
                {"error": "Invalid data", "details": exc.errors()},
                status=status.HTTP_400_BAD_REQUEST
            )

        # 4) Compute averages and quadrant coordinates
        averages    = calculate_category_averages(taker.responses.all())
        coordinates = calculate_quadrant_coordinates(taker.responses.all())
        # Convert validated responses to dicts for subscripting
        responses   = payload.dict()["responses"]

        # 5) Build recommendations per category
        recs = {}
        for category, coord in coordinates.items():
            # Determine quadrant index (1-4) for this category
            q_num = quadrant_from_coords(coord['x'], coord['y'])
            # Start with static recommendations
            recs[category] = RECOMMENDATIONS.get(category, {}).get(q_num, []).copy()

            # Add dynamic notes for low/high responses
            lows  = [r['question_id'] for r in responses if r['response_value'] <= 2]
            highs = [r['question_id'] for r in responses if r['response_value'] >= 4]

            if lows:
                recs[category].append(
                    f"You rated question(s) {', '.join(lows)} low (≤2); consider targeted support."
                )
            if highs:
                recs[category].append(
                    f"You rated question(s) {', '.join(highs)} high (≥4); leverage these strengths."
                )

        # 6) Return full payload including recommendations
        return Response({
            "name":                 taker.name,
            "email":                taker.email,
            "category_averages":    averages,
            "quadrant_coordinates": coordinates,
            "responses":            responses,
            "recommendations":      recs,
        })


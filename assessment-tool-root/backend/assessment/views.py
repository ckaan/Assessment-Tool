from rest_framework import viewsets, generics, status, filters
from rest_framework.views import APIView
from rest_framework.response import Response

from .models import AssessmentTaker, AssessmentResponse
from .serializers import (
    AssessmentTakerSerializer,
    AssessmentResponseSerializer,
    FullAssessmentSerializer
)
from .utils import calculate_category_averages, calculate_quadrant_coordinates

class AssessmentTakerViewSet(viewsets.ModelViewSet):
    """
    list / retrieve / create / update / destroy takers,
    now with default ordering by newest first.
    """
    queryset = AssessmentTaker.objects.all()
    serializer_class = AssessmentTakerSerializer

    # ← enable ?ordering=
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
    """
    GET /api/takers/<taker_id>/results/
    returns the name, email, category averages and quadrant coords
    """
    def get(self, request, taker_id):
        try:
            taker = AssessmentTaker.objects.get(pk=taker_id)
        except AssessmentTaker.DoesNotExist:
            return Response({"error": "Taker not found"}, status=status.HTTP_404_NOT_FOUND)

        averages    = calculate_category_averages(taker.responses.all())
        coordinates = calculate_quadrant_coordinates(taker.responses.all())
        data = {
            "name":               taker.name,
            "email":              taker.email,
            "category_averages":  averages,
            "quadrant_coordinates": coordinates,
        }
        return Response(data, status=status.HTTP_200_OK)


from rest_framework import viewsets, generics, status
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
    queryset = AssessmentTaker.objects.all()
    serializer_class = AssessmentTakerSerializer

class AssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = AssessmentResponse.objects.all()
    serializer_class = AssessmentResponseSerializer

class SubmitAssessmentView(generics.CreateAPIView):
    queryset = AssessmentTaker.objects.all()
    serializer_class = FullAssessmentSerializer

class AssessmentResultsView(APIView):
    def get(self, request, taker_id):
        try:
            taker = AssessmentTaker.objects.get(pk=taker_id)
            averages = calculate_category_averages(taker.responses.all())
            coordinates = calculate_quadrant_coordinates(taker.responses.all())
            data = {
                "name": taker.name,
                "email": taker.email,
                "category_averages": averages,
                "quadrant_coordinates": coordinates
            }
            return Response(data)
        except AssessmentTaker.DoesNotExist:
            return Response({"error": "Taker not found"}, status=status.HTTP_404_NOT_FOUND)


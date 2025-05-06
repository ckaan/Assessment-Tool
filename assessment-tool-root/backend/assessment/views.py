from rest_framework import viewsets, generics
from .models import AssessmentTaker, AssessmentResponse
from .serializers import (
    AssessmentTakerSerializer,
    AssessmentResponseSerializer,
    FullAssessmentSerializer
)

class AssessmentTakerViewSet(viewsets.ModelViewSet):
    queryset = AssessmentTaker.objects.all()
    serializer_class = AssessmentTakerSerializer

class AssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = AssessmentResponse.objects.all()
    serializer_class = AssessmentResponseSerializer

class SubmitAssessmentView(generics.CreateAPIView):
    queryset = AssessmentTaker.objects.all()
    serializer_class = FullAssessmentSerializer


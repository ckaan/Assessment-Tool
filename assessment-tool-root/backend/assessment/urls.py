from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AssessmentTakerViewSet,
    AssessmentResponseViewSet,
    SubmitAssessmentView,
    AssessmentResultsView,
)

router = DefaultRouter()
router.register(r'takers', AssessmentTakerViewSet)
router.register(r'responses', AssessmentResponseViewSet)

urlpatterns = [
    # POST /api/submit/      → your CreateAPIView
    path('submit/', SubmitAssessmentView.as_view(), name='submit-assessment'),

    # GET /api/results/<id>/ → your custom APIView
    path('results/<int:taker_id>/', AssessmentResultsView.as_view(), name='assessment-results'),

    # everything else from the router:
    #   /api/takers/, /api/takers/<pk>/, 
    #   /api/responses/, /api/responses/<pk>/
    path('', include(router.urls)),
]


from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AssessmentTakerViewSet,
    AssessmentResponseViewSet,
    SubmitAssessmentView,
    AssessmentResultsView
)

router = DefaultRouter()
router.register(r'takers', AssessmentTakerViewSet)
router.register(r'responses', AssessmentResponseViewSet)

urlpatterns = [
    path('submit/', SubmitAssessmentView.as_view(), name='submit-assessment'),
    path('', include(router.urls)),  # ✅ include the router here!
    path('results/<int:taker_id>/', AssessmentResultsView.as_view(), name='assessment-results')
]


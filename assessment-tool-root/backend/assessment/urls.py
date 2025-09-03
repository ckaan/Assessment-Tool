# assessment/urls.py

from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views.api import (
    AssessmentTakerViewSet,
    AssessmentResponseViewSet,
    SubmitAssessmentView,
    AssessmentResultsView,
    quadrant_png_view,
)

# Use DRF router for viewsets
router = DefaultRouter()
router.register(r'takers', AssessmentTakerViewSet, basename='taker')
router.register(r'responses', AssessmentResponseViewSet, basename='response')

urlpatterns = [
    # → GET /api/ will now return a browsable-API root with links to /api/takers/ and /api/responses/
    path('', include(router.urls)),

    # your one-off endpoints
    path('submit/', SubmitAssessmentView.as_view(), name='submit-assessment'),
    path(
        'results/<int:taker_id>/',
        AssessmentResultsView.as_view(),
        name='assessment-results'
    ),
    path(
        'results/<int:taker_id>/graphs/<str:which>.png',
        quadrant_png_view,
        name='assessment-graph'
    ),
]

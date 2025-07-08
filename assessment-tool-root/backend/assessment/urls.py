from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    AssessmentTakerViewSet,
    AssessmentResponseViewSet,
    SubmitAssessmentView,
    AssessmentResultsView,
    quadrant_png_view,
)

router = DefaultRouter()
router.register(r'takers', AssessmentTakerViewSet)
router.register(r'responses', AssessmentResponseViewSet)

urlpatterns = [
    # → POST /api/submit/
    path('submit/', SubmitAssessmentView.as_view(), name='submit-assessment'),

    # → GET  /api/results/<taker_id>/
    path('results/<int:taker_id>/', AssessmentResultsView.as_view(), name='assessment-results'),

    # → GET  /api/results/<taker_id>/graphs/<which>.png
    #    where <which> is one of: overview, community, social, preferences, motivation
    path(
      'results/<int:taker_id>/graphs/<str:which>.png',
      quadrant_png_view,
      name='assessment-graph-png'
    ),

    # everything else from the router:
    #   /api/takers/, /api/takers/<pk>/,
    #   /api/responses/, /api/responses/<pk>/
    path('', include(router.urls)),
]


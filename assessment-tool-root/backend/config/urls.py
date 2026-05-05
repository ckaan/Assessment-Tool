from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView
from rest_framework.routers import DefaultRouter

from assessment.views.api import (
    AssessmentTakerViewSet,
    AssessmentResponseViewSet,
    SubmitAssessmentView,
    AssessmentResultsView,
    quadrant_png_view,
)

class DashboardView(TemplateView):
    template_name = "index.html"

router = DefaultRouter()
router.register(r"takers", AssessmentTakerViewSet, basename="taker")
router.register(r"responses", AssessmentResponseViewSet, basename="response")

urlpatterns = [
    # React SPA
    path("", DashboardView.as_view(), name="dashboard"),

    # REST API
    path("api/", include(router.urls)),
    path("api/submit/", SubmitAssessmentView.as_view(), name="submit_assessment"),
    path("api/results/<int:taker_id>/", AssessmentResultsView.as_view(), name="assessment_results"),
    path("api/results/<int:taker_id>/graphs/<str:which>.png", quadrant_png_view, name="assessment_graph_png"),

    # ✅ Mongo endpoints live under /api/mongo/
    path("api/mongo/", include("assessment.mongo.urls")),

    # Django admin
    path("admin/", admin.site.urls),
]

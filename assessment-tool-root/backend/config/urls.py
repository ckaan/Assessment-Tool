# config/urls.py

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

# ————————————————————————————————————————————————————————
# 1) React SPA entrypoint (ui/dashboard/build/index.html)
# ————————————————————————————————————————————————————————
class DashboardView(TemplateView):
    template_name = "index.html"


# ————————————————————————————————————————————————————————
# 2) DRF router for /api/takers/ and /api/responses/
# ————————————————————————————————————————————————————————
router = DefaultRouter()
router.register(r"takers", AssessmentTakerViewSet, basename="taker")
router.register(r"responses", AssessmentResponseViewSet, basename="response")


urlpatterns = [
    # React dashboard (mounts under “/”)
    path("", DashboardView.as_view(), name="dashboard"),

    # REST API
    path("api/", include(router.urls)),  # GET/POST /api/takers/, /api/responses/
    path(
        "api/submit/",
        SubmitAssessmentView.as_view(),
        name="submit_assessment",
    ),  # POST full assessment payload
    path(
        "api/results/<int:taker_id>/",
        AssessmentResultsView.as_view(),
        name="assessment_results",
    ),  # GET JSON results
    path(
        "api/results/<int:taker_id>/graphs/<str:which>.png",
        quadrant_png_view,
        name="assessment_graph_png",
    ),  # GET individual .png graphs

    # Django admin
    path("admin/", admin.site.urls),
]

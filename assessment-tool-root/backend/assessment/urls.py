
# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/urls.py
#
# Responsibilities:
# - Define REST API routes for the assessment app using DRF's router for ViewSets.
# - Expose one-off endpoints (submission, results, and PNG graph endpoints).
# - Keep URL patterns shallow and predictable for the admin dashboard frontend.
#
# Notes:
# - There are no explicit loops/if-statements in this file.
#   However, DRF's Router performs internal dispatch based on HTTP method and path.
# - Path converters:
#   * <int:taker_id> ensures numeric IDs.
#   * <str:which> picks a particular graph (e.g., "quadrant" or "categories").
# - All endpoints here are intended for authenticated admin use unless
#   explicitly opened in the views.

from django.urls import path, include
from rest_framework.routers import DefaultRouter

# ViewSets expose list/retrieve/create/update/destroy automatically.
from .views.api import (
    AssessmentTakerViewSet,
    AssessmentResponseViewSet,
    SubmitAssessmentView,
    AssessmentResultsView,
    quadrant_png_view,
)

# --- Router setup -----------------------------------------------------------
# DRF's DefaultRouter inspects the registered ViewSets and creates a small
# RESTful URL tree automatically (e.g., /takers/, /takers/{id}/).
router = DefaultRouter()

# Register "takers" endpoint. Basename is used for reverse() names when the
# queryset or model isn't directly inferrable.
router.register(r"takers", AssessmentTakerViewSet, basename="taker")

# Register "responses" endpoint for CRUD on submitted responses.
router.register(r"responses", AssessmentResponseViewSet, basename="response")

# --- URL patterns -----------------------------------------------------------
urlpatterns = [
    # Router-driven endpoints:
    # GET / → DRF browsable API root with links to "takers" and "responses".
    # GET /takers/ , POST /takers/ , GET /takers/{id}/ , etc.
    path("", include(router.urls)),

    # One-off endpoints (function- or class-based views):
    # POST /submit/ → accepts a validated 28-question payload and persists it.
    path("submit/", SubmitAssessmentView.as_view(), name="submit-assessment"),

    # GET /results/<taker_id>/ → returns computed results (averages, coordinates).
    path(
        "results/<int:taker_id>/",
        AssessmentResultsView.as_view(),
        name="assessment-results",
    ),

    # GET /results/<taker_id>/graphs/<which>.png → returns a PNG (base64/streamed)
    # of the requested graph ("quadrant", "category", etc.) for the taker.
    path(
        "results/<int:taker_id>/graphs/<str:which>.png",
        quadrant_png_view,
        name="assessment-graph",
    ),
]



# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/apps.py
#
# Responsibilities:
# - Declare Django app configuration (label, auto field).
# - (Optional) App-ready hooks such as index creation or signal registration.
#
# Notes:
# - No loops/if-statements here by default.
# - If you later add an override of `ready()`, document any side effects
#   (e.g., ensuring DB indexes, connecting signals). Keep it idempotent.

from django.apps import AppConfig


class AssessmentConfig(AppConfig):
    """Django app configuration for the 'assessment' application.

    Attributes:
        default_auto_field: Primary key type for models created without an
            explicit primary key field.
        name: Python path to the app package.
    """

    default_auto_field = "django.db.models.BigAutoField"
    name = "assessment"

    def ready(self):
        from . import signals
    # def ready(self):
    #     """Optional: run app startup code.
    #
    #     Example responsibilities:
    #     - Ensure programmatic indexes (idempotent) if using non-relational backends.
    #     - Connect Django signals (post_save, pre_delete).
    #     - Register custom checks/health probes.
    #     """
    #     from .apps_bootstrap import ensure_indexes  # hypothetical utility
    #     ensure_indexes()


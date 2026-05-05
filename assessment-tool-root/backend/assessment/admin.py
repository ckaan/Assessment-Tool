
# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/admin.py
#
# Responsibilities:
# - Ensure Django Admin registrations are imported so they execute at app load.
# - Keep admin wiring minimal here; the actual ModelAdmin classes live in
#   `assessment/views/admin.py` to keep admin UI code closer to view logic.
#
# Notes:
# - Importing the module (or symbol) is enough because Django admin
#   registrations typically happen as module-level side effects (e.g., admin.site.register()).
# - No loops/conditionals here; simply importing triggers registration.

"""Admin bootstrap: importing this ensures admin registrations run on startup."""

# Import the Admin registration from your views/admin.py module.
# The imported name is unused in this file, but the import itself triggers
# any module-level admin.site.register(...) calls within views/admin.py.

from .views.admin import AssessmentTakerAdmin  


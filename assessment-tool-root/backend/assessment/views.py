
# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/views.py
#
# Responsibilities:
# - Render the bare template that hosts the React admin app.
# - No data fetching; the SPA bootstraps itself on the client.
#
# Notes:
# - Keep this view minimal and cache-friendly if served behind nginx.

from django.views.generic import TemplateView


class DashboardView(TemplateView):
    """
    Renders the blank <div id="root"></div> into which our React app mounts.
    """
    template_name = "dashboard/index.html"


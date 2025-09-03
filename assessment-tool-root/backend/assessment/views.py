# assessment/views.py

from django.views.generic import TemplateView

class DashboardView(TemplateView):
    """
    Renders the blank div into which our React app will mount.
    """
    template_name = "dashboard/index.html"

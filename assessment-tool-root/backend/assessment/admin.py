
import json
import os
from django.conf import settings
from django.contrib import admin
from django.urls import path
from django.templatetags.static import static
from django.template.response import TemplateResponse
from .models import AssessmentTaker
from .utils import calculate_quadrant_coordinates, calculate_category_averages

@admin.register(AssessmentTaker)
class AssessmentTakerAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'submitted_at')
    change_form_template = "admin/assessment/change_form.html"

    def get_urls(self):
        urls = super().get_urls()
        custom_urls = [
            path(
                '<int:taker_id>/graph/',
                self.admin_site.admin_view(self.quadrant_view),
                name='assessment_quadrant_graph'
            ),
        ]
        return custom_urls + urls

    def quadrant_view(self, request, taker_id):
        taker    = AssessmentTaker.objects.get(pk=taker_id)
        coords   = calculate_quadrant_coordinates(taker.responses.all())
        averages = calculate_category_averages(taker.responses.all())
        responses = list(taker.responses.values('question_id', 'response_value'))

        manifest_path = os.path.join(settings.BASE_DIR, 'static', 'dashboard', 'asset-manifest.json')
        with open(manifest_path) as f:
            manifest = json.load(f)
        js_url  = static(f"dashboard{manifest['files']['main.js']}")
        css_url = static(f"dashboard{manifest['files']['main.css']}")

        payload = {
            'coords': coords,
            'averages': averages,
            'responses': responses,
        }
        return TemplateResponse(
            request,
            "admin/assessment/quadrant_graph.html",
            {'title': f'Dashboard – {taker.name}', 'payload': payload, 'js_url': js_url, 'css_url': css_url}
        )






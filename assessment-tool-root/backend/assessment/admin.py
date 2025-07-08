import json
import os
from django.conf import settings
from django.contrib import admin
from django.urls import path
from django.templatetags.static import static
from django.template.response import TemplateResponse
from django.http import Http404

from .models import AssessmentTaker
from .utils import (
    calculate_quadrant_coordinates,
    calculate_category_averages,
    quadrant_from_coords,
)
from .recommendations import RECOMMENDATIONS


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
        # 1) Fetch taker or 404
        try:
            taker = AssessmentTaker.objects.get(pk=taker_id)
        except AssessmentTaker.DoesNotExist:
            raise Http404("Taker not found")

        # 2) Compute coords, averages, and raw responses
        coords     = calculate_quadrant_coordinates(taker.responses.all())
        averages   = calculate_category_averages(taker.responses.all())
        responses  = list(taker.responses.values('question_id', 'response_value'))

        # 3) Build recommendations per category
        recs = {}
        for cat, pt in coords.items():
            qn = quadrant_from_coords(pt['x'], pt['y'])
            recs[cat] = RECOMMENDATIONS.get(cat, {}).get(qn, []).copy()

            lows  = [r['question_id'] for r in responses if r['response_value'] <= 2]
            highs = [r['question_id'] for r in responses if r['response_value'] >= 4]
            if lows:
                recs[cat].append(
                    f"You rated question(s) {', '.join(lows)} low (≤2); consider targeted support."
                )
            if highs:
                recs[cat].append(
                    f"You rated question(s) {', '.join(highs)} high (≥4); leverage these strengths."
                )

        # 4) Compute compare‐axes points
        compare_axes = {
            'social_vs_learning': {
                'x': coords['Social and Cultural Learning']['x'],
                'y': coords['Learning Preferences']['y'],
            },
            'community_vs_motivation': {
                'x': coords['Community and Support Networks']['x'],
                'y': coords['Motivation and Problem-Solving']['y'],
            },
        }

        # 5) Load Webpack manifest for static assets
        manifest_path = os.path.join(settings.BASE_DIR,
                                     'static', 'dashboard', 'asset-manifest.json')
        with open(manifest_path) as f:
            manifest = json.load(f)
        js_url  = static(f"dashboard{manifest['files']['main.js']}")
        css_url = static(f"dashboard{manifest['files']['main.css']}")

        # 6) Render template with all needed context
        context = {
            'title':           f'Dashboard – {taker.name}',
            'coords':          coords,
            'averages':        averages,
            'responses':       responses,
            'recommendations': recs,
            'compare_axes':    compare_axes,
            'js_url':          js_url,
            'css_url':         css_url,
        }
        return TemplateResponse(
            request,
            'admin/assessment/quadrant_graph.html',
            context
        )






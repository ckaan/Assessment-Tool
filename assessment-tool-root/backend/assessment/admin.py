from django.contrib import admin

# Register your models here.from django.contrib import admin
from django.urls import path
from django.template.response import TemplateResponse
from .models import AssessmentTaker
from .utils import calculate_quadrant_coordinates

@admin.register(AssessmentTaker)
class AssessmentTakerAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'submitted_at')

    def get_urls(self):
        urls = super().get_urls()
        custom = [
            path('<int:taker_id>/graph/', self.admin_site.admin_view(self.quadrant_view), name='assessment_quadrant_graph'),
        ]
        return custom + urls

    def quadrant_view(self, request, taker_id):
        taker = AssessmentTaker.objects.get(id=taker_id)
        coords = calculate_quadrant_coordinates(taker.responses.all())
        return TemplateResponse(request, "admin/assessment/quadrant_graph.html", {
            "title": f"Quadrant Graph - {taker.name}",
            "taker": taker,
            "coords": coords,
        })


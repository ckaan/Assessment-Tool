import io
import base64
from django.http import HttpResponse, Http404

from django.views.generic import TemplateView
from django.http import HttpResponse
from rest_framework import viewsets, generics, status, filters
from rest_framework.views import APIView
from rest_framework.response import Response

from pydantic import ValidationError

from .models import AssessmentTaker, AssessmentResponse
from .serializers import (
    AssessmentTakerSerializer,
    AssessmentResponseSerializer,
    FullAssessmentSerializer
)
from .utils import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
    quadrant_from_coords
)
from .validators import ResponsesPayload
from .recommendations import RECOMMENDATIONS

# Matplotlib for inline graph generation
import matplotlib.pyplot as plt


class DashboardView(TemplateView):
    template_name = "dashboard/index.html"


class AssessmentTakerViewSet(viewsets.ModelViewSet):
    """
    list / retrieve / create / update / destroy takers,
    now with default ordering by newest first.
    """
    queryset = AssessmentTaker.objects.all()
    serializer_class = AssessmentTakerSerializer

    filter_backends = [filters.OrderingFilter]
    ordering_fields = ['submitted_at']
    ordering = ['-submitted_at']


class AssessmentResponseViewSet(viewsets.ModelViewSet):
    queryset = AssessmentResponse.objects.all()
    serializer_class = AssessmentResponseSerializer


class SubmitAssessmentView(generics.CreateAPIView):
    queryset = AssessmentTaker.objects.all()
    serializer_class = FullAssessmentSerializer


class AssessmentResultsView(APIView):
    def get(self, request, taker_id):
        # 1) Fetch taker or 404
        try:
            taker = AssessmentTaker.objects.get(pk=taker_id)
        except AssessmentTaker.DoesNotExist:
            return Response(
                {"error": "Taker not found"},
                status=status.HTTP_404_NOT_FOUND
            )

        # 2) Pull raw responses
        raw_qs = list(taker.responses.values('question_id', 'response_value'))

        # 3) Validate with Pydantic
        try:
            payload = ResponsesPayload(responses=raw_qs)
        except ValidationError as exc:
            return Response(
                {"error": "Invalid data", "details": exc.errors()},
                status=status.HTTP_400_BAD_REQUEST
            )

        # 4) Data is valid → compute averages & coords
        averages    = calculate_category_averages(taker.responses.all())
        coordinates = calculate_quadrant_coordinates(taker.responses.all())
        responses   = payload.dict()["responses"]  # validated dicts

        # 5) Build per-category recommendations
        recs = {}
        for category, coord in coordinates.items():
            q_num = quadrant_from_coords(coord['x'], coord['y'])
            recs[category] = RECOMMENDATIONS.get(category, {}).get(q_num, []).copy()

            lows  = [r['question_id'] for r in responses if r['response_value'] <= 2]
            highs = [r['question_id'] for r in responses if r['response_value'] >= 4]

            if lows:
                recs[category].append(
                    f"You rated question(s) {', '.join(lows)} low (≤2); consider targeted support."
                )
            if highs:
                recs[category].append(
                    f"You rated question(s) {', '.join(highs)} high (≥4); leverage these strengths."
                )

        # 6) Generate graphs and encode as Base64
        graphs = {}

        # 6a) Overall quadrant scatter + connecting line
        categories_order = [
            "Community and Support Networks",
            "Social and Cultural Learning",
            "Learning Preferences",
            "Motivation and Problem-Solving"
        ]
        xs = [coordinates[c]["x"] for c in categories_order]
        ys = [coordinates[c]["y"] for c in categories_order]
        xs.append(xs[0])
        ys.append(ys[0])

        plt.figure(figsize=(6,6))
        plt.plot(xs, ys, marker='o')
        plt.title("Quadrant Overview")
        plt.xlim(1,5)
        plt.ylim(1,5)
        buf = io.BytesIO()
        plt.savefig(buf, format='png')
        plt.close()
        buf.seek(0)
        graphs["overview"] = base64.b64encode(buf.read()).decode('utf-8')

        # 6b) Per-category bar charts
        graphs["per_category"] = {}
        for category, point in coordinates.items():
            plt.figure(figsize=(4,3))
            plt.bar(["X","Y"], [point["x"], point["y"]])
            plt.ylim(1,5)
            plt.title(category)
            buf = io.BytesIO()
            plt.savefig(buf, format='png')
            plt.close()
            buf.seek(0)
            graphs["per_category"][category] = base64.b64encode(buf.read()).decode('utf-8')

        # 7) Return the full payload
        return Response({
            "name":                 taker.name,
            "email":                taker.email,
            "category_averages":    averages,
            "quadrant_coordinates": coordinates,
            "responses":            responses,
            "recommendations":      recs,
            "graphs":               graphs,
        })

def quadrant_png_view(request, taker_id, which):
    # 1) fetch your taker
    try:
        taker = AssessmentTaker.objects.get(pk=taker_id)
    except AssessmentTaker.DoesNotExist:
        raise Http404("Taker not found")

    # 2) compute coords
    coords = calculate_quadrant_coordinates(taker.responses.all())

    # 3) pick which plot to draw
    fig = plt.figure(figsize=(6,6) if which=="overview" else (4,3))
    ax = fig.add_subplot(1,1,1)

    if which == "overview":
        cats = [
            "Community and Support Networks",
            "Social and Cultural Learning",
            "Learning Preferences",
            "Motivation and Problem-Solving"
        ]
        xs = [coords[c]['x'] for c in cats] + [coords[cats[0]]['x']]
        ys = [coords[c]['y'] for c in cats] + [coords[cats[0]]['y']]
        ax.plot(xs, ys, marker='o')
        ax.set_xlim(1,5); ax.set_ylim(1,5)
        ax.set_title("Quadrant Overview")

    else:
        # map your URL token to the full category name
        mapping = {
            "community": "Community and Support Networks",
            "social":    "Social and Cultural Learning",
            "preferences": "Learning Preferences",
            "motivation":  "Motivation and Problem-Solving"
        }
        cat = mapping.get(which)
        if not cat:
            raise Http404("Unknown graph type")
        point = coords[cat]
        ax.bar(["X","Y"], [point["x"], point["y"]])
        ax.set_ylim(1,5)
        ax.set_title(cat)

    # 4) stream out PNG
    buf = io.BytesIO()
    fig.savefig(buf, format="png")
    plt.close(fig)
    buf.seek(0)
    return HttpResponse(buf.read(), content_type="image/png")
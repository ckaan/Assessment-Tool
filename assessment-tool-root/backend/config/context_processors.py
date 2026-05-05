# backend/config/context_processors.py
from django.conf import settings
from django.urls import reverse, NoReverseMatch

SENTINEL_ID = 0
SENTINEL_WHICH = "___SENTINEL___"

def app_version(request):
    return {"APP_VERSION": getattr(settings, "APP_VERSION", "1.0.0")}

def api_endpoints(request):
    names = getattr(settings, "API_ENDPOINTS", {})
    submit_name   = names.get("submit_assessment", "submit-assessment")
    results_name  = names.get("assessment_results", "assessment-results")
    graph_name    = names.get("assessment_graph", "assessment-graph")
    taker_list    = names.get("taker_list", "taker-list")
    response_list = names.get("response_list", "response-list")

    endpoints = {
        "submit":    "/api/submit/",
        "results":   "/api/results/{id}/",
        "graphs":    "/api/results/{id}/graphs/{which}.png",
        "takers":    "/api/takers/",
        "responses": "/api/responses/",
    }

    try:
        endpoints["submit"] = reverse(submit_name)

        r_results = reverse(results_name, kwargs={"taker_id": SENTINEL_ID})
        endpoints["results"] = r_results.replace(f"/{SENTINEL_ID}/", "/{id}/")

        r_graphs = reverse(graph_name, kwargs={"taker_id": SENTINEL_ID, "which": SENTINEL_WHICH})
        r_graphs = r_graphs.replace(f"/{SENTINEL_ID}/", "/{id}/").replace(SENTINEL_WHICH, "{which}")
        endpoints["graphs"] = r_graphs

        endpoints["takers"] = reverse(taker_list)
        endpoints["responses"] = reverse(response_list)
    except NoReverseMatch:
        pass

    return {"API_ENDPOINTS": endpoints}


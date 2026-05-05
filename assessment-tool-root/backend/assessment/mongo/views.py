from __future__ import annotations
import os
from typing import Any, Dict
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from pymongo import MongoClient

from assessment.models import AssessmentTaker
from assessment.services.calculations import (
    calculate_category_averages,
    calculate_quadrant_coordinates,
)
from assessment.services.recommendations import pick_statistical_recommendations

MONGO_URI = os.getenv("MONGO_URI", "mongodb://root:example@mongo:27017/")
MONGO_DB = os.getenv("MONGO_DB", "assesstakers")
MONGO_COLLECTION = os.getenv("MONGO_COLLECTION", "submissions")

def _client_and_collection():
    cli = MongoClient(MONGO_URI)
    return cli, cli[MONGO_DB][MONGO_COLLECTION]

def _build_doc(taker: AssessmentTaker) -> Dict[str, Any]:
    qs = taker.responses.all()
    coords = calculate_quadrant_coordinates(qs)
    avgs = calculate_category_averages(qs)
    recs = pick_statistical_recommendations(coords)
    responses = list(qs.values("question_id", "response_value"))
    return {
        "_id": taker.id,                         # use Django PK as _id
        "name": taker.name,
        "email": taker.email,
        "submitted_at": taker.submitted_at,
        "responses": responses,
        "category_averages": avgs,
        "quadrant_coordinates": coords,
        "recommendations": recs,
    }

class MongoSubmissionsListView(APIView):
    """GET all submission headers from Mongo."""
    def get(self, request):
        _, col = _client_and_collection()
        cur = col.find({}, {"_id": 1, "name": 1, "email": 1, "submitted_at": 1})
        items = []
        for d in cur:
            # Present _id under 'id' for convenience
            d["id"] = d.pop("_id")
            items.append(d)
        return Response({"count": len(items), "items": items}, status=status.HTTP_200_OK)

class MongoSyncView(APIView):
    """POST to (re)sync all Django takers into Mongo."""
    def post(self, request):
        cli, col = _client_and_collection()
        written = 0
        for taker in AssessmentTaker.objects.all().order_by("id"):
            doc = _build_doc(taker)
            col.replace_one({"_id": doc["_id"]}, doc, upsert=True)
            written += 1
        cli.close()
        return Response({"written": written}, status=status.HTTP_200_OK)

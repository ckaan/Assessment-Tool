# backend/assessment/mongo/mongo.py
from __future__ import annotations

import os
from datetime import datetime
from typing import Dict, Any, Optional

from pymongo import MongoClient, UpdateOne
from django.utils.timezone import is_naive, make_naive

from assessment.models import AssessmentTaker

# ---- Env-driven config (URI wins; otherwise build from parts) ----
_MONGO_URI = os.getenv("MONGO_URI")  # e.g. mongodb://admin:example@mongo:27017/?authSource=admin
_MONGO_HOST = os.getenv("MONGO_HOST", "mongo")
_MONGO_PORT = os.getenv("MONGO_PORT", "27017")
_MONGO_USER = os.getenv("MONGO_USER", os.getenv("MONGO_INITDB_ROOT_USERNAME", "admin"))
_MONGO_PASS = os.getenv("MONGO_PASS", os.getenv("MONGO_INITDB_ROOT_PASSWORD", "example"))
_MONGO_AUTH_DB = os.getenv("MONGO_AUTH_DB", "admin")
_MONGO_MECH = os.getenv("MONGO_AUTH_MECH", "SCRAM-SHA-256")  # can change if needed

MONGO_DB = os.getenv("MONGO_DB", "assess_takers")
MONGO_COLLECTION = os.getenv("MONGO_COLLECTION", "submissions")

def _build_uri() -> str:
    """
    If MONGO_URI is provided, use it exactly.
    Otherwise build a safe URI from parts (with authSource & mechanism).
    If you intentionally run without auth, you can set MONGO_USER/MONGO_PASS empty.
    """
    if _MONGO_URI:
        return _MONGO_URI

    user = (_MONGO_USER or "").strip()
    pwd = (_MONGO_PASS or "").strip()

    # No-auth mode (dev): allow blank user/pass
    if not user or not pwd:
        return f"mongodb://{_MONGO_HOST}:{_MONGO_PORT}/"

    from urllib.parse import quote_plus
    return (
        f"mongodb://{quote_plus(user)}:{quote_plus(pwd)}@{_MONGO_HOST}:{_MONGO_PORT}/"
        f"?authSource={_MONGO_AUTH_DB}&authMechanism={_MONGO_MECH}"
    )

# Single place to tweak driver timeouts
_CONNECT_KW = dict(
    connectTimeoutMS=5000,
    serverSelectionTimeoutMS=5000,
    retryWrites=True,
)

def _client() -> MongoClient:
    return MongoClient(_build_uri(), **_CONNECT_KW)

def get_client() -> MongoClient:
    """Public accessor for a configured Mongo client. Caller is responsible for closing it (e.g. via `with`)."""
    return _client()

def _naive_iso(dt) -> Optional[str]:
    if not dt:
        return None
    return (make_naive(dt) if not is_naive(dt) else dt).isoformat()

def taker_to_document(t: AssessmentTaker) -> Dict[str, Any]:
    # Fetch minimal response payload directly from ORM (fast)
    responses = list(t.responses.values("question_id", "response_value"))

    # Compute aggregates (your existing service functions)
    from assessment.services.calculations import (
        calculate_category_averages,
        calculate_quadrant_coordinates,
    )
    averages = calculate_category_averages(t.responses.all())
    coords = calculate_quadrant_coordinates(t.responses.all())

    return {
        "_id": t.id,  # stable PK as _id
        "taker_id": t.id,
        "name": t.name,
        "email": t.email,
        "submitted_at": _naive_iso(t.submitted_at),
        "responses": responses,
        "category_averages": averages,
        "quadrant_coordinates": coords,
        "synced_at": datetime.utcnow().isoformat() + "Z",
    }

def upsert_taker_doc(t: AssessmentTaker) -> None:
    doc = taker_to_document(t)
    with _client() as cli:
        cli[MONGO_DB][MONGO_COLLECTION].update_one(
            {"_id": doc["_id"]},
            {"$set": doc},
            upsert=True,
        )

def sync_all_takers() -> int:
    items = [taker_to_document(t) for t in AssessmentTaker.objects.all().order_by("id")]
    if not items:
        return 0
    with _client() as cli:
        col = cli[MONGO_DB][MONGO_COLLECTION]
        ops = [UpdateOne({"_id": d["_id"]}, {"$set": d}, upsert=True) for d in items]
        res = col.bulk_write(ops, ordered=False)
        return (res.upserted_count or 0) + (res.modified_count or 0)

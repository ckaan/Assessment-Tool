# backend/assessment/mongo/mongo_purge.py
from __future__ import annotations

import argparse
from datetime import timedelta
from django.utils import timezone

from assessment.mongo.mongo import get_client, MONGO_DB, MONGO_COLLECTION


def purge_older_than_months(months: int) -> int:
    """
    Delete documents where submitted_at < now - N months.
    Returns deleted count.
    """
    if months <= 0:
        return 0
    cutoff = timezone.now() - timedelta(days=months * 30)
    with get_client() as cli:
        coll = cli[MONGO_DB][MONGO_COLLECTION]
        res = coll.delete_many({"submitted_at": {"$lt": cutoff}})
    return getattr(res, "deleted_count", 0)


def purge_by_email(email: str) -> int:
    """
    Delete documents matching an email. Returns deleted count.
    """
    with get_client() as cli:
        coll = cli[MONGO_DB][MONGO_COLLECTION]
        res = coll.delete_many({"email": email})
    return getattr(res, "deleted_count", 0)


def purge_all() -> int:
    """
    Drop the submissions collection completely. Returns 1 for success.
    """
    with get_client() as cli:
        cli[MONGO_DB][MONGO_COLLECTION].drop()
    return 1


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Purge submissions in Mongo.")
    grp = parser.add_mutually_exclusive_group(required=True)
    grp.add_argument("--months", type=int, help="Delete submissions older than N months.")
    grp.add_argument("--email", type=str, help="Delete all submissions for a specific email.")
    grp.add_argument("--all", action="store_true", help="Drop the entire submissions collection.")

    args = parser.parse_args()

    if args.months:
        deleted = purge_older_than_months(args.months)
        print(f"Deleted {deleted} documents older than {args.months} months.")
    elif args.email:
        deleted = purge_by_email(args.email)
        print(f"Deleted {deleted} documents for email {args.email}.")
    elif args.all:
        purge_all()
        print("Dropped the submissions collection.")

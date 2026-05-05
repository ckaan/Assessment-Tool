# backend/assessment/management/commands/sync_mongo.py
from django.core.management.base import BaseCommand

from assessment.mongo.mongo import sync_all_takers

class Command(BaseCommand):
    help = "Backfill / resync all AssessmentTaker rows into MongoDB"

    def handle(self, *args, **options):
        written = sync_all_takers()
        self.stdout.write(self.style.SUCCESS(f"Mongo sync complete. Docs written: {written}"))

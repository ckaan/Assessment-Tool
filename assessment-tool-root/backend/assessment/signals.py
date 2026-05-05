from django.db.models.signals import post_save
from django.dispatch import receiver

from assessment.models import AssessmentTaker, AssessmentResponse
from assessment.mongo.mongo import upsert_taker_doc

@receiver(post_save, sender=AssessmentResponse)
@receiver(post_save, sender=AssessmentTaker)
def sync_taker_to_mongo(sender, instance, **kwargs):
    taker = instance if isinstance(instance, AssessmentTaker) else instance.taker
    upsert_taker_doc(taker)

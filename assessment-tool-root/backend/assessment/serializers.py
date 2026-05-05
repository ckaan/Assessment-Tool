
# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/serializers.py
#
# Responsibilities:
# - Serialize takers and responses for API I/O.
# - Validate full assessment submission (exactly 28 distinct questions).
# - Create taker + child responses transactionally within DRF create().
#
# Notes:
# - For large writes, consider bulk_create for responses.
# - Add DB/atomic transactions if partial failures are possible.

from rest_framework import serializers
from .models import AssessmentTaker, AssessmentResponse


class AssessmentResponseSerializer(serializers.ModelSerializer):
    """Minimal view of a single response item."""
    class Meta:
        model = AssessmentResponse
        # Only these two fields → drop the auto-generated `id` and `taker`
        fields = ["question_id", "response_value"]


class AssessmentTakerSerializer(serializers.ModelSerializer):
    """Read-only aggregation of a taker with nested responses."""
    responses = AssessmentResponseSerializer(many=True, read_only=True)

    class Meta:
        model = AssessmentTaker
        fields = ["id", "name", "email", "submitted_at", "responses"]


class FullAssessmentSerializer(serializers.ModelSerializer):
    """
    Serializer used to CREATE a taker and 28 child responses in one request.

    Expects:
      {
        "name": "...",
        "email": "...",
        "responses": [
          {"question_id": "Q1", "response_value": 3},
          ...
          (28 items total)
        ]
      }
    """
    # Use our trimmed-down nested serializer for children.
    id = serializers.IntegerField(read_only=True)
    responses = AssessmentResponseSerializer(many=True)

    class Meta:
        model = AssessmentTaker
        # Include `id` so the created taker’s PK is returned.
        fields = ["id", "name", "email", "responses"]

    def validate_responses(self, value):
        """
        IF the number of responses != 28 → raise.
        IF any duplicate question_ids → raise.
        """
        # IF not exactly 28, reject.
        if len(value) != 28:
            raise serializers.ValidationError("You must submit exactly 28 responses.")

        # Build list of question_ids; the payload format is guaranteed by the nested serializer.
        question_ids = [r["question_id"] for r in value]

        # IF set size < list size → there were duplicates.
        if len(set(question_ids)) != 28:
            raise serializers.ValidationError("Duplicate question_ids are not allowed.")
        return value

    def create(self, validated_data):
        """
        Create parent AssessmentTaker, then create 28 child AssessmentResponse rows.

        LOOP explanation:
          - Iterate over the 28 `responses_data` dicts and create each child row.
          - This is simple and explicit; for large batches you can use bulk_create.

        IF anything fails mid-way (e.g., DB error), consider wrapping in a transaction
        to avoid partial persistence.
        """
        responses_data = validated_data.pop("responses")

        # Create parent first.
        taker = AssessmentTaker.objects.create(**validated_data)

        # LOOP: create each child response pointing to the parent taker.
        for response in responses_data:
            AssessmentResponse.objects.create(taker=taker, **response)

        return taker


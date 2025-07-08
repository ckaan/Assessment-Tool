# serializers.py

from rest_framework import serializers
from .models import AssessmentTaker, AssessmentResponse

class AssessmentResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = AssessmentResponse
        # only these two fields → drop the auto-generated `id` and `taker`
        fields = ['question_id', 'response_value']


class AssessmentTakerSerializer(serializers.ModelSerializer):
    responses = AssessmentResponseSerializer(many=True, read_only=True)

    class Meta:
        model  = AssessmentTaker
        fields = ['id', 'name', 'email', 'submitted_at', 'responses']


class FullAssessmentSerializer(serializers.ModelSerializer):
    # use our trimmed-down nested serializer
    id = serializers.IntegerField(read_only=True)   
    responses = AssessmentResponseSerializer(many=True)

    class Meta:
        model  = AssessmentTaker
        # include `id` here so the created taker’s PK is returned
        fields = ['id', 'name', 'email', 'responses']

    def validate_responses(self, value):
        if len(value) != 28:
            raise serializers.ValidationError("You must submit exactly 28 responses.")
        question_ids = [r['question_id'] for r in value]
        if len(set(question_ids)) != 28:
            raise serializers.ValidationError("Duplicate question_ids are not allowed.")
        return value

    def create(self, validated_data):
        responses_data = validated_data.pop('responses')
        taker = AssessmentTaker.objects.create(**validated_data)
        for response in responses_data:
            AssessmentResponse.objects.create(taker=taker, **response)
        return taker


# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/models.py
#
# Responsibilities:
# - Persist assessment takers and their 28 Likert responses.
# - Provide readable __str__ for admin and logs.
#
# Notes:
# - response_value is expected to be in [1..5]. If you want to enforce at the DB
#   level, consider validators/constraints (e.g., Django MinValueValidator/MaxValueValidator).

from django.db import models


class AssessmentTaker(models.Model):
    """A person who completed the assessment (minimal identifying fields)."""

    name = models.CharField(max_length=100)
    email = models.EmailField()
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        # Helpful in admin lists and logs.
        return f"{self.name} ({self.email})"


class AssessmentResponse(models.Model):
    """
    One Likert response for a specific taker and question.
    question_id is stored as free text to keep compatibility with 'Q1'..'Q28'.
    """

    taker = models.ForeignKey(
        AssessmentTaker,
        on_delete=models.CASCADE,
        related_name="responses",
    )
    # Storing as CharField matches incoming payloads like 'Q12'. Length 28 is more than
    # enough (keeps your original).
    question_id = models.CharField(max_length=28)
    # Expected range: 1–5 Likert scale.
    response_value = models.IntegerField()

    def __str__(self):
        # NOTE: If question_id already includes 'Q', this prints 'QQ12'—the original
        #       snippet used `f"Q{self.question_id}"`. We’ll render it verbatim instead.
        return f"{self.question_id} - {self.response_value} (by {self.taker.name})"


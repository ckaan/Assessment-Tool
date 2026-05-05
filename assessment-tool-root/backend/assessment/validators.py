
# Name: Caner Kaan Balseven
# Date: 2025-09-25
# File Location: backend/assessment/validators.py
#
# Responsibilities:
# - Validate incoming assessment payloads using Pydantic models.
# - Enforce "Q<number>" format and 1..5 Likert range for each response.
# - Ensure exactly 28 responses are provided.
#
# Notes:
# - Uses Pydantic v2 `model_validator` hooks.
# - Fail-fast with clear error messages for bad inputs.

import re
from typing import List
from pydantic import BaseModel, Field, model_validator


class ResponseItem(BaseModel):
    """One answer line item: a question id like 'Q12' and a Likert value 1..5."""
    question_id: str
    response_value: int

    @model_validator(mode='before')
    def check_question_id_format(cls, values):
        """
        IF question_id is missing or not matching ^Q\\d+$ → raise ValueError.
        This ensures consistent downstream parsing (e.g., lstrip('Q') → int).
        """
        qid = values.get('question_id')
        if not re.match(r'^Q\d+$', qid or ''):
            raise ValueError(f"question_id {qid!r} must be in format Q<number>")
        return values

    @model_validator(mode='before')
    def check_response_value(cls, values):
        """
        IF response_value not int OR out of [1..5] → raise ValueError.
        This enforces the Likert scale and prevents float/str leakage.
        """
        rv = values.get('response_value')
        if not isinstance(rv, int) or not (1 <= rv <= 5):
            raise ValueError(f"response_value {rv!r} must be an integer between 1 and 5")
        return values


class ResponsesPayload(BaseModel):
    """
    Container for all 28 responses.
    Pydantic enforces the exact length via Field(min_length=28, max_length=28).
    """
    responses: List[ResponseItem] = Field(..., min_length=28, max_length=28)

    @model_validator(mode='after')
    def check_exact_count(cls, data):
        """
        Already enforced by Field constraints; keep as a hook for any future
        cross-item checks (e.g., uniqueness). No loops/ifs for now.
        """
        return data


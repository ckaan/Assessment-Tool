# backend/your_app/validators.py
# backend/your_app/validators.py

import re
from typing import List
from pydantic import BaseModel, Field, ValidationError, model_validator

class ResponseItem(BaseModel):
    question_id: str
    response_value: int

    @model_validator(mode='before')
    def check_question_id_format(cls, values):
        qid = values.get('question_id')
        if not re.match(r'^Q\d+$', qid or ''):
            raise ValueError(f"question_id {qid!r} must be in format Q<number>")
        return values

    @model_validator(mode='before')
    def check_response_value(cls, values):
        rv = values.get('response_value')
        if not isinstance(rv, int) or not (1 <= rv <= 5):
            raise ValueError(f"response_value {rv!r} must be an integer between 1 and 5")
        return values

class ResponsesPayload(BaseModel):
    responses: List[ResponseItem] = Field(..., min_length=28, max_length=28)

    @model_validator(mode='after')
    def check_exact_count(cls, data):
        # Pydantic already enforces min_length/max_length=28, but you can add extra logic here if needed
        return data

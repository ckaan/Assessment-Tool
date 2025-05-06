from django.db import models

class AssessmentTaker(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} ({self.email})"

class AssessmentResponse(models.Model):
    taker = models.ForeignKey(AssessmentTaker, on_delete=models.CASCADE, related_name="responses")
    question_id = models.CharField(max_length=28)
    response_value = models.IntegerField()  # Expected range: 1–5 Likert scale

    def __str__(self):
        return f"Q{self.question_id} - {self.response_value} (by {self.taker.name})"


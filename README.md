
# The project is developed for CanAssist at The University of Victoria.
# Not all parts shared such as N8N workflow is not being shared so that the app should not work fully but functional. 

# Job Readiness Assessment Tool

A full-stack job readiness assessment. People complete a 28-question Likert survey; the system scores their answers across four categories, places each category on a quadrant chart, generates tailored recommendations, and emails the results. Staff review every submission in a separate dashboard.

The project is built with accessibility in mind: the survey and the dashboard both include read-aloud (text-to-speech) support and an on-screen magnifier, and the interface is designed around WCAG guidance.


## Tech stack

| Layer | Technology |
|---|---|
| Survey form | React 18, TypeScript, Vite, Tailwind CSS |
| Staff dashboard | React 19 , Chart.js |
| API | Django 5, Django REST Framework, Pydantic, Matplotlib |
| Data | SQLite (primary), MongoDB (analytics mirror) |
| Automation | n8n (webhook, API calls, email) |
| Infrastructure | Docker Compose |

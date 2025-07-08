# 1. Base image
FROM python:3.12-slim

# 2. Working directory
WORKDIR /app

# 3. Install dependencies
COPY requirements.txt .
RUN pip install --upgrade pip \
 && pip install --no-cache-dir -r requirements.txt

# 4. Copy application code
COPY . .

# Install charting lib (matplotlib) for on-the-fly graph generation
RUN pip install --no-cache-dir matplotlib

# 5. Expose port
EXPOSE 8000

# 6. Unbuffered output
ENV PYTHONUNBUFFERED=1

# 7. Apply migrations, then start the server
CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py runserver 0.0.0.0:8000"]

# backend/Dockerfile

FROM python:3.12-slim
WORKDIR /app

RUN apt-get update \
 && apt-get install -y curl \
 && rm -rf /var/lib/apt/lists/*

# 1) Copy only requirements first (for better layer caching)  
COPY backend/requirements.txt ./


# 2) Install your dependencies (skip pip upgrade, add timeout/retries)
RUN pip install --no-cache-dir \
        --default-timeout=100 \
        --retries=5 \
        --trusted-host pypi.org \
        --trusted-host files.pythonhosted.org \
        -r requirements.txt

# 3) Copy the rest of your Django app
COPY backend/ ./

# 4) Collect static (pulls in your React build under ui/dashboard/build/static)
RUN python manage.py collectstatic --noinput

EXPOSE 8000
ENV PYTHONUNBUFFERED=1

# 5) Migrate and run
CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py runserver 0.0.0.0:8000"]

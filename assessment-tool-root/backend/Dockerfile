# backend/Dockerfile - Multi-stage build
FROM node:18-alpine AS react-builder
WORKDIR /app

# Copy package files first
COPY ui/dashboard/package.json ui/dashboard/package-lock.json* ./

# Install all dependencies including dev dependencies for build
RUN npm install --legacy-peer-deps

# Copy React source code
COPY ui/dashboard/ ./

# Build the React app
RUN npm run build

# Python/Django stage
FROM python:3.12-slim
WORKDIR /app

# Install OpenSSL and other necessary dependencies
RUN apt-get update \
    && apt-get install -y curl openssl \
    && rm -rf /var/lib/apt/lists/*

# Copy only requirements first (for better layer caching)
COPY backend/requirements.txt ./

# Upgrade pip, setuptools, and wheel
RUN pip install --upgrade pip setuptools wheel

# Install the dependencies
RUN pip install --no-cache-dir \
        --default-timeout=300 \
        --retries=10 \
        --trusted-host pypi.org \
        --trusted-host files.pythonhosted.org \
        -r requirements.txt

# Copy the rest of the Django app
COPY backend/ ./

# Copy React build from the react-builder stage
COPY --from=react-builder /app/build /app/ui/dashboard/build/

# Collect static files (includes React build)
RUN python manage.py collectstatic --noinput

EXPOSE 8000
ENV PYTHONUNBUFFERED=1

# Migrate and run
CMD ["sh", "-c", "python manage.py migrate --noinput && python manage.py runserver 0.0.0.0:8000"]

# backend/config/settings.py
from pathlib import Path
import os

# -----------------------------------------------------------------------------
# Core paths & flags
# -----------------------------------------------------------------------------
BASE_DIR = Path(__file__).resolve().parent.parent

DEBUG = os.environ.get("DJANGO_DEBUG", "true").lower() in {"1", "true", "yes"}
SECRET_KEY = os.environ.get("DJANGO_SECRET_KEY", "django-insecure-REPLACE_WITH_YOUR_OWN_SECRET")
ALLOWED_HOSTS = os.environ.get("DJANGO_ALLOWED_HOSTS", "*").split(",")

# -----------------------------------------------------------------------------
# Installed apps
# -----------------------------------------------------------------------------
INSTALLED_APPS = [
    # Django core
    "django.contrib.admin",
    "django.contrib.auth",
    "django.contrib.contenttypes",
    "django.contrib.sessions",
    "django.contrib.messages",
    "django.contrib.staticfiles",

    # Third-party
    "rest_framework",
    "corsheaders",
    "django_extensions",

    # Local apps
    "assessment",
]

# -----------------------------------------------------------------------------
# Middleware
# -----------------------------------------------------------------------------
MIDDLEWARE = [
    "django.middleware.security.SecurityMiddleware",
    "django.contrib.sessions.middleware.SessionMiddleware",
    "corsheaders.middleware.CorsMiddleware",
    "django.middleware.common.CommonMiddleware",
    "django.middleware.csrf.CsrfViewMiddleware",
    "django.contrib.auth.middleware.AuthenticationMiddleware",
    "django.contrib.messages.middleware.MessageMiddleware",
    "django.middleware.clickjacking.XFrameOptionsMiddleware",
]

ROOT_URLCONF = "config.urls"
WSGI_APPLICATION = "config.wsgi.application"

# -----------------------------------------------------------------------------
# App/version context (surfaced to templates if you need it)
# -----------------------------------------------------------------------------
APP_VERSION = os.environ.get("APP_VERSION", "d4004263")
API_ENDPOINTS = {
    "submit_assessment": "submit-assessment",
    "assessment_results": "assessment-results",
    "assessment_graph": "assessment-graph",
    "taker_list": "taker-list",
    "response_list": "response-list",
}

# -----------------------------------------------------------------------------
# Templates (includes React build so /index.html can be served by Django)
# -----------------------------------------------------------------------------
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.django.DjangoTemplates",
        "DIRS": [
            BASE_DIR / "templates",                       # Django templates
            BASE_DIR / "ui" / "dashboard" / "build",     # React build (index.html)
        ],
        "APP_DIRS": True,
        "OPTIONS": {
            "context_processors": [
                "django.template.context_processors.debug",
                "django.template.context_processors.request",
                "django.contrib.auth.context_processors.auth",
                "django.contrib.messages.context_processors.messages",
                "config.context_processors.app_version",   # ensure file exists
                "config.context_processors.api_endpoints", # ensure file exists
            ],
        },
    },
]

# -----------------------------------------------------------------------------
# Database (default: SQLite for dev/prototype)
# Switch to Postgres by setting DATABASE_URL or editing this block.
# -----------------------------------------------------------------------------
DATABASES = {
    "default": {
        "ENGINE": os.environ.get("DJANGO_DB_ENGINE", "django.db.backends.sqlite3"),
        "NAME": os.environ.get("DJANGO_DB_NAME", str(BASE_DIR / "db.sqlite3")),
        "USER": os.environ.get("DJANGO_DB_USER", ""),
        "PASSWORD": os.environ.get("DJANGO_DB_PASSWORD", ""),
        "HOST": os.environ.get("DJANGO_DB_HOST", ""),
        "PORT": os.environ.get("DJANGO_DB_PORT", ""),
    }
}

# -----------------------------------------------------------------------------
# Auth & i18n
# -----------------------------------------------------------------------------
AUTH_PASSWORD_VALIDATORS = [
    {"NAME": "django.contrib.auth.password_validation.UserAttributeSimilarityValidator"},
    {"NAME": "django.contrib.auth.password_validation.MinimumLengthValidator"},
    {"NAME": "django.contrib.auth.password_validation.CommonPasswordValidator"},
    {"NAME": "django.contrib.auth.password_validation.NumericPasswordValidator"},
]

LANGUAGE_CODE = "en-us"
TIME_ZONE = os.environ.get("TZ", "UTC")
USE_I18N = True
USE_TZ = True

# -----------------------------------------------------------------------------
# CORS (open in dev; lock down in prod)
# -----------------------------------------------------------------------------
CORS_ALLOW_ALL_ORIGINS = os.environ.get("CORS_ALLOW_ALL", "true").lower() in {"1", "true", "yes"}

# -----------------------------------------------------------------------------
# Static files (serves CRA build/static too)
# -----------------------------------------------------------------------------
STATIC_URL = "/static/"
STATICFILES_DIRS = [
    BASE_DIR / "static",
    BASE_DIR / "ui" / "dashboard" / "build" / "static",
]
STATIC_ROOT = BASE_DIR / "staticfiles"

DEFAULT_AUTO_FIELD = "django.db.models.BigAutoField"

# -----------------------------------------------------------------------------
# DRF
# -----------------------------------------------------------------------------
REST_FRAMEWORK = {
    "DEFAULT_RENDERER_CLASSES": [
        "rest_framework.renderers.JSONRenderer",
        "rest_framework.renderers.BrowsableAPIRenderer",
    ],
    "DEFAULT_PARSER_CLASSES": [
        "rest_framework.parsers.JSONParser",
    ],
}

# -----------------------------------------------------------------------------
# MongoDB (sidecar mirror for analytics/prototyping)
# These are read by assessment/mongo.py
# -----------------------------------------------------------------------------
MONGODB_URI = os.environ.get("MONGODB_URI", "mongodb://canassist:change-me@mongo:27017")
MONGODB_DB = os.environ.get("MONGODB_DB", "canassist")
# Collection names (override if you want different names)
MONGODB_COLL_TAKERS = os.environ.get("MONGODB_COLL_TAKERS", "assessment_takers")


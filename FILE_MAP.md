# File Map: Job Readiness Assessment Tool

What every source file in this repo does, and how the pieces connect. Three sub-projects live here:

- **`assessment-tool-root/backend/`**: Django REST API. Stores submissions in SQLite, mirrors them into MongoDB, computes category/quadrant scores and recommendations, renders graphs, and serves the org dashboard's static build.
- **`assessment-tool-root/ui/dashboard/`**: React (Create React App) dashboard for **organization staff** to browse submitted assessments and view quadrant/category charts.
- **`likert-form/`**: Standalone Vite + React + TS app for **assessment takers**, the 28-question Likert form that posts to an n8n webhook, which relays it into the backend and triggers a results email.

Two data paths exist side by side. Taker submissions flow `likert-form -> n8n -> backend /api/submit/ -> SQLite (+ Mongo mirror via a signal)`. Org staff read back through `ui/dashboard -> backend /api/... -> SQLite`; Mongo has its own separate read/sync endpoints under `/api/mongo/`, which the dashboard doesn't actually use.

> A first pass at this map turned up several dead files and one misplaced management command. Those have since been fixed: `assessment/views.py` and `assessment/utils.py` were deleted (both were orphaned, unreferenced, and `utils.py` would raise `ImportError` if it were ever run); `assessment/mongo/sync_mongo.py` was moved to `assessment/management/commands/sync_mongo.py`, the location Django actually requires for `manage.py sync_mongo` to work; the unused duplicate `src/components/ErrorBoundary.jsx` was removed from the dashboard, along with eight other dead files with no live imports (`AccessibleChart.jsx`, `ZoomWrapper.jsx`, `logo.svg`, `QuadrantOverview.jsx`, `CategoryChart.jsx`, `GraphWithDescription.jsx`, `ImpactBadge.jsx`, `describe.js`). The table below reflects the current, cleaned-up state.

---

## `assessment-tool-root/backend/`: Django API

### Project config (`backend/config/`)

| File | What it does |
|---|---|
| `manage.py` | Standard Django management entrypoint (`runserver`, `migrate`, etc.). |
| `settings.py` | Django settings: `INSTALLED_APPS` (`assessment`, DRF, `corsheaders`, `django_extensions`), SQLite `DATABASES`, `TEMPLATES` (includes the React build dir so `index.html` can be served by Django), and `API_ENDPOINTS`, a URL-name lookup table read by `context_processors.py`. Mongo connection settings don't live here; see `assessment/mongo/mongo.py`. |
| `urls.py` | Root URL table: `/` serves the SPA shell, `/api/` holds the DRF router (`takers`, `responses`), plus `/api/submit/`, `/api/results/<id>/`, `/api/results/<id>/graphs/<which>.png`, `/api/mongo/` (includes `assessment.mongo.urls`), and `/admin/`. |
| `context_processors.py` | Two template context processors, `app_version` and `api_endpoints`. The latter resolves each API URL name independently via `reverse()`, so one missing or renamed URL doesn't take the others down with it; that was a real bug, fixed earlier in this project. |
| `wsgi.py` / `asgi.py` | Standard Django WSGI/ASGI entrypoints. `wsgi.py` is the one actually used (`manage.py runserver`, and prod deploys via gunicorn). |
| `__init__.py` | Empty; marks `config` as a package. |

### Core app (`backend/assessment/`)

| File | What it does |
|---|---|
| `models.py` | `AssessmentTaker` (name, email, submitted_at) and `AssessmentResponse` (FK to taker, `question_id` like `"Q12"`, `response_value` 1-5). The schema everything else builds on. |
| `serializers.py` | DRF serializers, notably `FullAssessmentSerializer`, which validates exactly 28 unique `question_id`s and creates a taker plus all 28 responses in one `.create()`. Used by `SubmitAssessmentView`. |
| `validators.py` | Pydantic models (`ResponseItem`, `ResponsesPayload`) that re-validate stored responses (format `Q\d+`, value 1-5, exactly 28 items) before `AssessmentResultsView` computes results. |
| `signals.py` | A `post_save` receiver on `AssessmentTaker`/`AssessmentResponse` that calls `mongo.upsert_taker_doc()`. This is what mirrors every submission into MongoDB automatically, regardless of which code path created it. |
| `apps.py` | `AssessmentConfig`; its `ready()` imports `signals.py` so that receiver actually registers on startup. |
| `admin.py` | One line: imports `views/admin.py` for its side effect, since that's where `@admin.register(AssessmentTaker)` actually lives. |
| `urls.py` | App-level DRF routes, included by `config/urls.py` for the router plus submit/results/graph paths. All view classes come from `views/api.py`. |
| `tests.py` | Empty default Django stub, vestigial; see `tests/` below. |
| `management/commands/sync_mongo.py` | A Django management command (`python manage.py sync_mongo`) that backfills every existing `AssessmentTaker` into MongoDB by calling `sync_all_takers()`. Previously sat in `assessment/mongo/` and wasn't discoverable by Django; now lives where it needs to. |
| `management/__init__.py`, `management/commands/__init__.py` | Empty; required so Django's command loader treats these as packages. |
| `__init__.py` | Empty; marks `assessment` as a package. |

### The views package (`backend/assessment/views/`)

| File | What it does |
|---|---|
| `api.py` | The actual DRF views: `AssessmentTakerViewSet`, `AssessmentResponseViewSet`, `SubmitAssessmentView` (creates taker + responses), `AssessmentResultsView` (validates via `validators.py`, computes scores via `services/calculations.py`, recommendations via `services/recommendations.py`, renders graphs via `services/graph.py`, and returns it all as JSON with base64 PNGs), and `quadrant_png_view` (a raw PNG endpoint). Everything in `assessment/urls.py` points here. |
| `admin.py` | `ReactAppView`, which serves the dashboard's `index.html`, and `AssessmentTakerAdmin`, which extends Django admin with custom SPA routes plus JSON endpoints: `api/data/<id>/` (dashboard data), `api/cleanup/` (retention deletion), `api/n8n/send/` (posts to an n8n email webhook; this is what the dashboard's "Notify via n8n" button calls). |
| `__init__.py` | Empty; marks `views/` as a package. |

### Business logic (`backend/assessment/services/`)

| File | What it does |
|---|---|
| `calculations.py` | `calculate_category_averages()` and `calculate_quadrant_coordinates()`, which turn 28 raw responses into per-category averages and (x, y) quadrant positions. |
| `recommendations.py` | A static `RECOMMENDATIONS` text bank keyed by category and quadrant, plus `pick_statistical_recommendations()`, which ranks categories by distance and z-score from the midpoint and attaches the matching recommendation text. |
| `graph.py` | `render_quadrant_overview()` and `render_category_bar()`, matplotlib figures returned as base64 PNG strings, used by `AssessmentResultsView` and `quadrant_png_view`. |
| `__init__.py` | Empty; marks `services` as a package. |

### MongoDB mirror (`backend/assessment/mongo/`)

| File | What it does |
|---|---|
| `mongo.py` | The single source of truth for Mongo config. Reads `MONGO_HOST`/`MONGO_USER`/`MONGO_PASS`/`MONGO_DB`/`MONGO_COLLECTION` from the environment (see the root `.env`), and exposes `get_client()` plus `upsert_taker_doc()`/`sync_all_takers()`, called by `signals.py` and `sync_mongo.py` respectively. |
| `views.py` | `MongoSubmissionsListView` (GET) and `MongoSyncView` (POST), DRF views that expose Mongo data over HTTP, reusing `mongo.py`'s config. |
| `urls.py` | Routes the two views above under `/api/mongo/`. |
| `mongo_purge.py` | A standalone script (`python mongo_purge.py --months N / --email X / --all`) for deleting old, specific, or all submissions from Mongo. Not a Django management command; run it directly. |
| `__init__.py` | Empty; marks `mongo` as a package. |

### Misc

| File | What it does |
|---|---|
| `templatetags/dict_item.py` | Registers a `dict_item` template filter (`{{ mydict\|dict_item:key }}`), used by the admin templates. |
| `tests/test_models.py`, `test_serializers.py`, `test_services.py`, `test_validators.py`, `test_views.py` | All currently empty. No tests are written yet. |
| `migrations/0001_initial.py` | The one and only migration; creates the `AssessmentTaker`/`AssessmentResponse` tables. |

### Deployment

| File | What it does |
|---|---|
| `Dockerfile` | Multi-stage build. Stage 1 (`node:18-alpine`) builds the React dashboard; stage 2 (`python:3.12-slim`) installs `requirements.txt`, copies the Django app plus the React build, runs `collectstatic`, and on container start runs `migrate` then `runserver 0.0.0.0:8000`. |
| `requirements.txt` | Pins Django, DRF, `pydantic` (validators), `matplotlib` (graphs), `pymongo`/`dnspython` (Mongo), `requests` (n8n webhook calls), `gunicorn`, `whitenoise`. |
| `.dockerignore` | Excludes venvs, `__pycache__`, `*.sqlite3`, `media/`, `staticfiles/` from the Docker build context. |
| `automation/n8n/assessment_flow.json` | A reference copy of the n8n workflow: Webhook, then Submit Assessment, then Get Results, then Send Results Email. The live, credentialed copy runs inside n8n's own Docker volume, independent of this repo; this file is a backup, and re-importing it would not carry over the live copy's attached SMTP credential. |

---

## `assessment-tool-root/ui/dashboard/`: Org staff dashboard (Create React App)

React 19 on CRA, proxies to the Django backend at `localhost:8000` in dev. Chart.js (`react-chartjs-2` plus zoom/datalabels plugins) is the live charting stack; `recharts` and `react-zoom-pan-pinch` are listed as dependencies but nothing in the app actually uses them.

| File | What it does |
|---|---|
| `src/index.js` | Entry point. Registers all Chart.js plugins globally once, then mounts `<ErrorBoundary><App/></ErrorBoundary>`. |
| `src/App.js` | Wraps the app in `HashRouter` (routes as `#/...`, since Django serves this as a static SPA) and renders `router/DashboardRouter.jsx`. |
| `src/App.css` | Global styles for layout, sidebar, charts, and cards. Has a few accidentally duplicated rule blocks; redundant, not broken. |
| `src/index.css` | Minimal CRA-default reset. |
| `src/ErrorBoundary.jsx` | Wraps the whole app and each route, resetting on route change via a `boundaryKey` prop. |
| `src/api/assessments.js` | `fetchTakers()` and `fetchResults(id)` (GET wrappers), plus `exportCsv()` for the Sidebar's client-side CSV export button. |
| `src/router/DashboardRouter.jsx` | The app's orchestrator. Fetches takers and results, derives scores, renders `Sidebar` plus nav plus the route tree (choose/quadrant/compare/summary/settings), and shows the `Magnifier` overlay when zoom is enabled. |
| `src/router/routes.js` | Route path constants and a `pathFor()` helper, matching the Django admin's custom-view URL mount point. |
| `src/components/Sidebar.jsx` | Magnifier toggle, a Pie "Readiness" chart, a flags list, and the Export CSV / Download PDF buttons. |
| `src/components/Magnifier.jsx` | A full-screen lens overlay that live-mirrors the DOM and periodically re-copies `<canvas>` bitmaps, since Chart.js canvases don't trigger DOM mutation events. This is the accessibility magnifier feature. |
| `src/pages/HomePage.jsx` | Landing list of submitted takers; clicking one loads its results. |
| `src/pages/QuadrantPage.jsx` | The main quadrant scatter chart (Chart.js), with crosshairs and an accessible read-aloud summary. |
| `src/pages/CompareAxesPage.jsx` | A line chart comparing category pairs against a midpoint baseline, with a read-aloud summary. |
| `src/pages/SummaryPage.jsx` | Per-category cards with score/impact badges and recommendation text. |
| `src/pages/SettingsPage.jsx` | Staff tools: preview and delete old submissions (data retention), and trigger the n8n "send results email" webhook for a given taker. |
| `src/utils/constants.js` | `ORDER`, the canonical category display order used across pages, plus an unused `categoryRanges` export. |
| `src/utils/impact.js` | `classifyImpact()` and `impactBadgeStyle()`, used live by `SummaryPage`. |
| `src/utils/voiceAssistant.js` | `speak()`/`stop()`, a thin wrapper around the Web Speech API, used by `QuadrantPage` and `CompareAxesPage`. |

---

## `likert-form/`: Assessment-taker submission form (Vite + React + TypeScript)

Standalone app scaffolded for the assess-taker side: 28 Likert questions across 4 categories, name/email capture, TTS read-aloud, a magnifier zoom control, and a submit handler that posts to an n8n webhook, which relays into the Django backend and triggers the results email.

| File | What it does |
|---|---|
| `src/App.tsx` | The whole form. `SECTIONS` holds the 28 questions grouped into 4 categories; state tracks each answer plus name/email; `onSubmit` validates everything, builds the `{name, email, responses: [{question_id:"Q1"..,response_value}]}` payload the backend expects, and posts it to `import.meta.env.VITE_N8N_WEBHOOK_URL`. Also contains the TTS (`useTTS`) and magnifier/zoom UI. |
| `src/main.tsx` | Mounts `<App/>` into `#root`, imports `index.css`. |
| `src/index.css` | Tailwind directives only. |
| `src/vite-env.d.ts` | Vite's client types, plus the `ImportMetaEnv` shape for `VITE_N8N_WEBHOOK_URL`. |
| `index.html` | Vite entry HTML; loads `src/main.tsx`. |
| `package.json` | Vite + React 18 + TypeScript + Tailwind scaffold (`npm run dev/build/preview`). |
| `vite.config.ts` | Vite plus the React plugin, dev server on port 5173. |
| `tsconfig.json` / `tsconfig.node.json` | TypeScript project config (strict, bundler resolution) and the config for `vite.config.ts` itself. |
| `tailwind.config.js` / `postcss.config.js` | Tailwind content globs and PostCSS plugin setup. |
| `.env` | `VITE_N8N_WEBHOOK_URL`, the n8n webhook this form posts to. Gitignored. |
| `.gitignore` | Excludes `node_modules/`, `dist/`, `.env`, and stray `tsc -b` build artifacts. |
| `dist/` | Generated production build output, not source; safe to ignore or regenerate. |

---

## Top level (`Assessment-Tool/`)

| File | What it does |
|---|---|
| `recommendation-report.md` | The approved Phase-1 recommendation document (objectives, architecture options, hosting, privacy, accessibility guidelines). Wording is fixed and approved; only structure and formatting were cleaned up. |
| `figures/foundationdiagram.png` | The Work Readiness conceptual diagram referenced by section 2.3 of the recommendation report; recreated here since the original figure file was missing from the repo. |
| `docker-compose.yml` (in `assessment-tool-root/`) | Orchestrates `backend`, `frontend` (dashboard), `mongo`, `mongo_express`, and `n8n` containers for local dev. |
| `mongo.compose.yml` (in `assessment-tool-root/`) | An alternate, legacy standalone Mongo + mongo-express compose file, not used by the main `docker-compose.yml`. Its hardcoded `canassist`/`change-me` credentials don't match the real running stack. |
| `.env` (in `assessment-tool-root/`) | Real runtime config: Mongo root credentials, n8n basic-auth vars (legacy; not what actually gates n8n's login, see project memory), and mongo-express basic-auth. |

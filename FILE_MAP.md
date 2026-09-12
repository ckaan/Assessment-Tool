# File Map — Job Readiness Assessment Tool

What every source file in this repo does, and how the pieces connect. Three sub-projects live here:

- **`assessment-tool-root/backend/`** — Django REST API. Stores submissions in SQLite, mirrors them into MongoDB, computes category/quadrant scores and recommendations, renders graphs, and serves the org dashboard's static build.
- **`assessment-tool-root/ui/dashboard/`** — React (Create React App) dashboard for **organization staff** to browse submitted assessments, view quadrant/category charts, and manage retention.
- **`likert-form/`** — Standalone Vite + React + TS app for **assessment takers**: the 28-question Likert form that posts to an n8n webhook, which relays it into the backend and triggers a results email.

Two data paths exist side by side: taker submissions flow `likert-form → n8n → backend /api/submit/ → SQLite (+ Mongo mirror via a signal)`, while org staff read back through `ui/dashboard → backend /api/... → SQLite` (Mongo has its own separate read/sync endpoints under `/api/mongo/`, unrelated to what the dashboard actually uses).

> **Known issues found while building this map** — flagging these here since several were news even to me from earlier in this conversation:
> - `assessment/views.py` and `assessment/utils.py` (backend) are dead/orphaned — `views.py`'s `DashboardView` points at a template that doesn't exist and is registered nowhere; `utils.py` duplicates `services/calculations.py` + `services/recommendations.py` and imports a module that doesn't exist (`ImportError` if ever run).
> - `assessment/mongo/sync_mongo.py` is misplaced — its own header comment says it belongs at `assessment/management/commands/sync_mongo.py` (Django's required location for management commands), but it's sitting in `assessment/mongo/` instead, so `python manage.py sync_mongo` does not currently work.
> - `ui/dashboard/src` has a real duplicate: `src/ErrorBoundary.jsx` (used, wired into `index.js` and the router) vs. `src/components/ErrorBoundary.jsx` (different API, unused).
> - `ui/dashboard/src` has several other dead files with broken imports that are harmless only because nothing imports them: `components/AccessibleChart.jsx` (imports a nonexistent CSS file), `components/ZoomWrapper.jsx` (imports `react-zoom-pan-pinch`, which isn't installed). Also dead but import-clean: `logo.svg`, `charts/QuadrantOverview.jsx`, `components/CategoryChart.jsx`, `components/GraphWithDescription.jsx`, `utils/ImpactBadge.jsx`, `utils/describe.js`.
> - `assessment/tests.py` (empty CRA-style stub) coexists with a proper `assessment/tests/` package whose five files are also all empty — no tests are actually written yet anywhere in the backend.

---

## `assessment-tool-root/backend/` — Django API

### Project config (`backend/config/`)

| File | What it does |
|---|---|
| `manage.py` | Standard Django management entrypoint (`runserver`, `migrate`, etc.). |
| `settings.py` | Django settings: `INSTALLED_APPS` (`assessment`, DRF, `corsheaders`, `django_extensions`), SQLite `DATABASES`, `TEMPLATES` (includes the React build dir so `index.html` can be served by Django), `API_ENDPOINTS` (URL-name lookup table read by `context_processors.py`), CORS/static config. Mongo connection settings do **not** live here — see `assessment/mongo/mongo.py`. |
| `urls.py` | Root URL table: `/` → SPA shell, `/api/` → DRF router (`takers`, `responses`), `/api/submit/`, `/api/results/<id>/`, `/api/results/<id>/graphs/<which>.png`, `/api/mongo/` → `assessment.mongo.urls`, `/admin/`. |
| `context_processors.py` | Two template context processors: `app_version` and `api_endpoints` (resolves each API URL name independently via `reverse()`, so one missing/renamed URL doesn't take the others down with it — this was a real bug fixed earlier in this project). |
| `wsgi.py` / `asgi.py` | Standard Django WSGI/ASGI entrypoints; `wsgi.py` is what actually runs (`manage.py runserver`, and prod deploys via gunicorn/WSGI). |
| `__init__.py` | Empty; marks `config` as a package. |

### Core app (`backend/assessment/`)

| File | What it does |
|---|---|
| `models.py` | `AssessmentTaker` (name, email, submitted_at) and `AssessmentResponse` (FK to taker, `question_id` like `"Q12"`, `response_value` 1–5). The schema everything else builds on. |
| `serializers.py` | DRF serializers, notably `FullAssessmentSerializer` — validates exactly 28 unique `question_id`s and creates a taker + all 28 responses in one `.create()`. Used by `SubmitAssessmentView`. |
| `validators.py` | Pydantic models (`ResponseItem`, `ResponsesPayload`) re-validating stored responses (format `Q\d+`, value 1–5, exactly 28 items) before `AssessmentResultsView` computes results. |
| `signals.py` | `post_save` receiver on `AssessmentTaker`/`AssessmentResponse` that calls `mongo.upsert_taker_doc()` — this is what mirrors every submission into MongoDB automatically, no matter which code path created it. |
| `apps.py` | `AssessmentConfig`; its `ready()` imports `signals.py` so the receiver above actually registers on startup. |
| `admin.py` | One line: imports `views/admin.py` for its side effect (that's where `@admin.register(AssessmentTaker)` actually lives). |
| `urls.py` | App-level DRF routes (see `config/urls.py` — this is what it includes for the router + submit/results/graph paths). All view classes come from `views/api.py`. |
| `tests.py` | Empty default Django stub — vestigial, see `tests/` package below. |
| `views.py` | **Dead.** Orphaned `DashboardView` pointing at a nonexistent template; not referenced anywhere. Coexists confusingly with the real `views/` package below. |
| `utils.py` | **Dead.** Broken duplicate of `services/calculations.py` + `services/recommendations.py`; imports a module (`assessment.recommendations`) that doesn't exist. |
| `__init__.py` | Empty; marks `assessment` as a package. |

### The real views package (`backend/assessment/views/`)

| File | What it does |
|---|---|
| `api.py` | The actual DRF views: `AssessmentTakerViewSet`, `AssessmentResponseViewSet`, `SubmitAssessmentView` (creates taker+responses), `AssessmentResultsView` (validates via `validators.py`, computes scores via `services/calculations.py`, recommendations via `services/recommendations.py`, renders graphs via `services/graph.py`, returns it all as JSON with base64 PNGs), and `quadrant_png_view` (raw PNG endpoint). Everything in `assessment/urls.py` points here. |
| `admin.py` | `ReactAppView` (serves the dashboard's `index.html`) and `AssessmentTakerAdmin`, which extends Django admin with custom SPA routes plus JSON endpoints: `api/data/<id>/` (dashboard data), `api/cleanup/` (retention deletion), `api/n8n/send/` (posts to an n8n email webhook — this is what `ui/dashboard`'s Settings page's "Notify via n8n" button calls). |
| `__init__.py` | Empty; marks `views/` as a package. Note: this directory and the dead `assessment/views.py` file coexist — Python resolves `assessment.views` to this package, which is the only reason the dead file causes no import conflict. |

### Business logic (`backend/assessment/services/`)

| File | What it does |
|---|---|
| `calculations.py` | `calculate_category_averages()` and `calculate_quadrant_coordinates()` — turns 28 raw responses into per-category averages and (x, y) quadrant positions. |
| `recommendations.py` | Static `RECOMMENDATIONS` text bank keyed by category + quadrant, and `pick_statistical_recommendations()`, which ranks categories by distance/z-score from the midpoint and attaches the matching recommendation text. |
| `graph.py` | `render_quadrant_overview()` and `render_category_bar()` — matplotlib figures returned as base64 PNG strings, used by `AssessmentResultsView` and `quadrant_png_view`. |
| `__init__.py` | Empty; marks `services` as a package. |

### MongoDB mirror (`backend/assessment/mongo/`)

| File | What it does |
|---|---|
| `mongo.py` | **Single source of truth** for Mongo config — reads `MONGO_HOST`/`MONGO_USER`/`MONGO_PASS`/`MONGO_DB`/`MONGO_COLLECTION` env vars (see root `.env`), exposes `get_client()`, and `upsert_taker_doc()`/`sync_all_takers()` (called by `signals.py` and `sync_mongo.py` respectively). |
| `views.py` | `MongoSubmissionsListView` (GET) and `MongoSyncView` (POST) — DRF views exposing Mongo data over HTTP, reusing `mongo.py`'s config. |
| `urls.py` | Routes the two views above under `/api/mongo/`. |
| `mongo_purge.py` | Standalone script (`python mongo_purge.py --months N / --email X / --all`) for deleting old/specific/all submissions from Mongo. Not a Django management command — run directly. |
| `sync_mongo.py` | **Misplaced.** A Django management-command `Command` class meant to live at `assessment/management/commands/sync_mongo.py`, but sitting in this directory instead — so `manage.py sync_mongo` currently doesn't find it. |
| `__init__.py` | Empty; marks `mongo` as a package. |

### Misc

| File | What it does |
|---|---|
| `templatetags/dict_item.py` | Registers a `dict_item` template filter (`{{ mydict\|dict_item:key }}`) used by the admin templates. |
| `tests/test_models.py`, `test_serializers.py`, `test_services.py`, `test_validators.py`, `test_views.py` | All currently empty — no tests written yet. |
| `migrations/0001_initial.py` | The one and only migration; creates the `AssessmentTaker`/`AssessmentResponse` tables. |

### Deployment

| File | What it does |
|---|---|
| `Dockerfile` | Multi-stage build: stage 1 (`node:18-alpine`) builds the React dashboard; stage 2 (`python:3.12-slim`) installs `requirements.txt`, copies the Django app + React build, runs `collectstatic`, and on container start runs `migrate` then `runserver 0.0.0.0:8000`. |
| `requirements.txt` | Pins Django, DRF, `pydantic` (validators), `matplotlib` (graphs), `pymongo`/`dnspython` (Mongo), `requests` (n8n webhook calls), `gunicorn`, `whitenoise`. |
| `.dockerignore` | Excludes venvs, `__pycache__`, `*.sqlite3`, `media/`, `staticfiles/` from the Docker build context. |
| `automation/n8n/assessment_flow.json` | Reference copy of the n8n workflow (Webhook → Submit Assessment → Get Results → Send Results Email). The **live, credentialed** copy runs inside n8n's own Docker volume, independent of this repo — this file is a backup/record, and re-importing it would not carry over the live one's attached SMTP credential. |

---

## `assessment-tool-root/ui/dashboard/` — Org staff dashboard (Create React App)

React 19 + CRA, proxies to the Django backend at `localhost:8000` in dev. Uses Chart.js (`react-chartjs-2` + zoom/datalabels plugins) as its live charting stack; `recharts` and `react-zoom-pan-pinch` are referenced by dead files only (the latter isn't even installed).

| File | What it does |
|---|---|
| `src/index.js` | Entry point — registers all Chart.js plugins globally once, mounts `<ErrorBoundary><App/></ErrorBoundary>`. |
| `src/App.js` | Wraps the app in `HashRouter` (routes as `#/...`, since Django serves this as a static SPA) and renders `router/DashboardRouter.jsx`. |
| `src/App.css` | Global styles for layout, sidebar, charts, cards (has a few accidentally-duplicated rule blocks — redundant, not broken). |
| `src/index.css` | Minimal CRA-default reset. |
| `src/ErrorBoundary.jsx` | **The one actually used.** Wraps the whole app and each route; resets on route change via a `boundaryKey` prop. |
| `src/components/ErrorBoundary.jsx` | **Dead duplicate** with a different props API — not imported anywhere. |
| `src/api/assessments.js` | `fetchTakers()`, `fetchResults(id)` (GET wrappers), `exportCsv()` (client-side CSV download for the Sidebar's export button). |
| `src/router/DashboardRouter.jsx` | The app's orchestrator — fetches takers/results, derives scores, renders `Sidebar` + nav + the route tree (choose/quadrant/compare/summary/settings), and the `Magnifier` overlay when zoom is enabled. |
| `src/router/routes.js` | Route path constants and `pathFor()` helper, matching the Django admin's custom-view URL mount point. |
| `src/components/Sidebar.jsx` | Magnifier toggle, a Pie "Readiness" chart, flags list, Export CSV / Download PDF buttons. |
| `src/components/Magnifier.jsx` | Full-screen lens overlay that live-mirrors the DOM (and re-copies `<canvas>` bitmaps, since Chart.js canvases don't trigger DOM mutation events) — the actual accessibility magnifier feature. |
| `src/pages/HomePage.jsx` | Landing list of submitted takers; clicking one loads its results. |
| `src/pages/QuadrantPage.jsx` | Main quadrant scatter chart (Chart.js) with crosshairs and an accessible read-aloud summary. |
| `src/pages/CompareAxesPage.jsx` | Line chart comparing category pairs against a midpoint baseline, with a read-aloud summary. |
| `src/pages/SummaryPage.jsx` | Per-category cards with score/impact badges and recommendation text. |
| `src/pages/SettingsPage.jsx` | Staff tools: preview/delete old submissions (data retention) and trigger the n8n "send results email" webhook for a given taker. |
| `src/utils/constants.js` | `ORDER` (canonical category display order, used across pages) and an unused `categoryRanges` export. |
| `src/utils/impact.js` | `classifyImpact()` / `impactBadgeStyle()` — used live by `SummaryPage`. |
| `src/utils/voiceAssistant.js` | `speak()`/`stop()` wrapper around the Web Speech API, used by `QuadrantPage` and `CompareAxesPage`. |
| `src/logo.svg` | Unused CRA boilerplate. |
| `src/charts/QuadrantOverview.jsx` | Dead — an earlier Recharts version of the quadrant chart, superseded by `pages/QuadrantPage.jsx`. |
| `src/components/AccessibleChart.jsx` | Dead — also imports a CSS file that doesn't exist. |
| `src/components/CategoryChart.jsx` | Dead — a per-question bar chart nothing currently renders. |
| `src/components/GraphWithDescription.jsx` | Dead — a chart wrapper with a read-aloud toggle; superseded by the inline versions in `QuadrantPage`/`CompareAxesPage`. |
| `src/components/ZoomWrapper.jsx` | Dead — depends on `react-zoom-pan-pinch`, which isn't installed; would break the build if ever imported. |
| `src/utils/ImpactBadge.jsx` | Dead — `SummaryPage` computes impact badges inline instead of using this component. |
| `src/utils/describe.js` | Dead — alt-text generator meant to pair with `GraphWithDescription.jsx`, itself unused. |

---

## `likert-form/` — Assessment-taker submission form (Vite + React + TypeScript)

Standalone app I scaffolded for the "assess taker" side: 28 Likert questions across 4 categories, name/email capture, TTS read-aloud, a magnifier zoom control, and a submit handler that POSTs to an n8n webhook (which relays into the Django backend and triggers the results email).

| File | What it does |
|---|---|
| `src/App.tsx` | The whole form. `SECTIONS` holds the 28 questions grouped into 4 categories; state tracks each answer plus name/email; `onSubmit` validates everything, builds the `{name, email, responses: [{question_id:"Q1"..,response_value}]}` payload the backend expects, and `fetch()`s it to `import.meta.env.VITE_N8N_WEBHOOK_URL`. Also contains the TTS (`useTTS`) and magnifier/zoom UI. |
| `src/main.tsx` | Mounts `<App/>` into `#root`, imports `index.css`. |
| `src/index.css` | Tailwind directives only. |
| `src/vite-env.d.ts` | Vite's client types plus the `ImportMetaEnv` shape for `VITE_N8N_WEBHOOK_URL`. |
| `index.html` | Vite entry HTML — loads `src/main.tsx`. |
| `package.json` | Vite + React 18 + TypeScript + Tailwind scaffold (`npm run dev/build/preview`). |
| `vite.config.ts` | Vite + React plugin config; dev server on port 5173. |
| `tsconfig.json` / `tsconfig.node.json` | TypeScript project config (strict, bundler resolution) / config for `vite.config.ts` itself. |
| `tailwind.config.js` / `postcss.config.js` | Tailwind content globs and PostCSS plugin setup. |
| `.env` | `VITE_N8N_WEBHOOK_URL` — the n8n webhook this form posts to. Gitignored. |
| `.gitignore` | Excludes `node_modules/`, `dist/`, `.env`, and stray `tsc -b` build artifacts. |
| `dist/` | Generated production build output — not source, safe to ignore/regenerate. |

---

## Top level (`Assessment-Tool/`)

| File | What it does |
|---|---|
| `recommendation-report.md` | The approved Phase-1 recommendation document (objectives, architecture options, hosting, privacy, accessibility guidelines) — content is fixed/approved; only markup was cleaned up. A polished presentation version was published separately as an artifact. |
| `docker-compose.yml` (in `assessment-tool-root/`) | Orchestrates `backend`, `frontend` (dashboard), `mongo`, `mongo_express`, and `n8n` containers for local dev. |
| `mongo.compose.yml` (in `assessment-tool-root/`) | An alternate/legacy standalone Mongo + mongo-express compose file — **not** used by the main `docker-compose.yml`; its hardcoded `canassist`/`change-me` credentials don't match the real running stack. |
| `.env` (in `assessment-tool-root/`) | Real runtime config: Mongo root credentials, n8n basic-auth vars (legacy, not what actually gates n8n's login — see project memory), mongo-express basic-auth. |

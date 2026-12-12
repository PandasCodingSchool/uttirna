# Deployment checklist: environment variables and setup

Companion to `DEPLOYMENT_PLAN_RAILWAY_VERCEL.md`. Files added for this deployment:

- `apps/backend/railway.toml` (API service) and `apps/backend/railway.worker.toml` (Celery worker)
- `apps/frontend/vercel.json` (the SPA project, which owns the public domain)
- `apps/marketing/vercel.json` and the Vercel adapter in `apps/marketing/astro.config.mjs`

## Request routing

The SPA project owns the domain. Its `routes` send `/api/*` to the Railway API and the marketing paths to the marketing project. Everything else is served from the SPA. Before the first deploy, replace the two placeholders in `apps/frontend/vercel.json`:

- `https://REPLACE_API_ORIGIN`: the API's public URL (a custom domain such as `https://api.<domain>`)
- `https://REPLACE_MARKETING_ORIGIN`: the marketing project's `*.vercel.app` URL

The CSP in `vercel.json` still lists `clerk.examplanner.in`. Change it to the Clerk domain you use.

## Cloudflare R2 (storage)

1. Create a bucket (for example `uttirna-prod`). Create it by hand: the API's auto-create step is not reliable on R2.
2. Create an API token with Object Read & Write on that bucket.
3. Keep the bucket private. The API streams images to students, and nothing needs a public bucket URL.

## Railway: API service (root directory `apps/backend`, config `railway.toml`)

| Variable | Value |
|---|---|
| `ENVIRONMENT` | `production` |
| `DATABASE_URL` | Railway Postgres URL, in the form `postgresql+asyncpg://...` |
| `REDIS_CACHE_URL` | Railway Redis URL |
| `CELERY_BROKER_URL` / `CELERY_RESULT_BACKEND` | Railway Redis URL |
| `SECRET_KEY` | long random value (the API refuses to start in production without it) |
| `FRONTEND_URL` | `https://<public domain>` |
| `CORS_ALLOWED_ORIGINS` | usually empty (same origin through the rewrite) |
| `COOKIE_SECURE` | `true` |
| `STORAGE_TYPE` | `s3` |
| `S3_BUCKET_NAME` | the R2 bucket name |
| `AWS_ENDPOINT_URL` | `https://<account id>.r2.cloudflarestorage.com` |
| `AWS_REGION` | `auto` |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | the R2 token's access key and secret |
| `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SECRET` | from Clerk (production instance) |
| `CLERK_AUTHORIZED_PARTIES` | `https://<public domain>` |
| `SUPERADMIN_EMAIL`, `SUPERADMIN_PASSWORD` | for the first Super Admin |
| `MAIL_USERNAME`, `MAIL_PASSWORD`, `MAIL_FROM`, `MAIL_SERVER` | SMTP account |
| `SENTRY_DSN` | optional |
| Gemini / GCP settings | `LLM_PROVIDER`, `GCP_PROJECT_ID`, `GCP_LOCATION`, `GEMINI_MODEL_NAME`, credentials |

Leave `DB_MIGRATION` unset. The pre-deploy command runs `python -m app.scripts.init_schema (creates schema on a fresh DB, else alembic upgrade head)`.

## Railway: worker service (same root directory, config `railway.worker.toml`)

Give it the same variables as the API, including the R2 variables. It needs no public domain.

## Vercel: SPA project (root directory `apps/frontend`)

| Variable | Value |
|---|---|
| `VITE_CLERK_PUBLISHABLE_KEY` | production publishable key |
| `VITE_SENTRY_DSN`, `VITE_SENTRY_ENVIRONMENT` | optional |
| `VITE_SUPERADMIN_URL` | only if the Super Admin app is deployed |

## Vercel: marketing project (root directory `apps/marketing`)

| Variable | Value |
|---|---|
| `API_URL` | the API's public URL |

Turn on "Include source files outside of the Root Directory" in the project settings. The marketing build imports shared code from `apps/frontend/src`.

## First-time data setup

1. Open a shell on the API service and run `python create_superadmin.py`.
2. Load the exam content (restore a dump, or run the upload pipeline from the admin app).
3. If you restore uploaded files from the old server, copy them into the R2 bucket under the same keys.

## Known differences from the VPS setup

- The nginx rate limit on the solution endpoints (30 a minute per IP) does not exist on Vercel. Add a limit in the API or put Cloudflare in front.
- The old nginx stamped `X-Client-App: web` on API requests. Vercel routes cannot add request headers. The API treats a missing header as the web app, so this works as long as `SUPERADMIN_APP_ENFORCED` stays off.
- The Super Admin app is not part of these files.

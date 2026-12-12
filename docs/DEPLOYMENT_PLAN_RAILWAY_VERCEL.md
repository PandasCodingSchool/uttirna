# Deployment plan: Railway and Vercel

Status: deployment files written (see `DEPLOYMENT_ENV_CHECKLIST.md`). Storage is Cloudflare R2. Not yet deployed.

## Current setup

- Production is one VPS running Docker Compose behind a host nginx. The services are the API, the SPA, the Astro marketing site and the Super Admin app. CI builds images and pushes them to GHCR.
- The SPA calls a relative `/api/...`. Nginx sends marketing paths to Astro and everything else to the SPA, so the browser sees one origin. The refresh cookie and the CSP rely on this.
- CI runs `alembic upgrade head || true`, so a failed migration goes unnoticed.
- Celery with Redis handles PDF processing, translations and enrichment.
- Uploads go to local disk unless `STORAGE_TYPE=s3`.
- Auth uses Clerk plus a refresh cookie.

## Target layout

| Piece | Where | Notes |
|---|---|---|
| Frontend SPA (`apps/frontend`) | Vercel | Static Vite build with `vercel.json` |
| Marketing (`apps/marketing`) | Vercel (second project) | Switch the Astro `node` adapter to `@astrojs/vercel`, or keep the static output |
| API (`apps/backend`) | Railway | Long-running FastAPI service from the existing Dockerfile |
| Postgres | Railway | Managed plugin |
| Redis | Railway | Cache and Celery broker |
| Celery worker | Railway (second service) | Same image, start command `python worker.py` |
| Uploads | Cloudflare R2 | S3-compatible; set `STORAGE_TYPE=s3` with `AWS_ENDPOINT_URL`; Railway disks don't suit multi-instance use |
| Super Admin app | Vercel (third project, own subdomain) | Keeps its own origin; scope still to be confirmed |

Put the API on a custom domain such as `api.<domain>`. The Vercel app rewrites `/api/*` to it, so the browser still sees one origin and cookies and CORS keep working.

## Work to do

### 1. Backend on Railway
- Add `railway.toml` with the Dockerfile path, the health check `/api/v1/health` and a start command.
- Run `alembic upgrade head` as a pre-deploy step, without `|| true`.
- The image installs docling, transformers, onnxruntime and opencv, so builds are slow and the image is large. If the PDF-pipeline libraries are only needed by the worker, split a lean API image from the worker image.
- Environment variables:
  - `DATABASE_URL` (asyncpg form), `REDIS_CACHE_URL`, `CELERY_BROKER_URL`
  - `SECRET_KEY` (the API refuses to start in production without a real one)
  - `FRONTEND_URL`, `CORS_ALLOWED_ORIGINS`, `COOKIE_SECURE=true`
  - `CLERK_SECRET_KEY`, `CLERK_WEBHOOK_SECRET`, `CLERK_AUTHORIZED_PARTIES`
  - `STORAGE_TYPE=s3` with the R2 bucket, `AWS_ENDPOINT_URL`, `AWS_REGION=auto` and the R2 keys
  - `MAIL_*` settings, `SENTRY_DSN`, the Gemini/GCP credentials

### 2. SPA on Vercel
- `vercel.json`: rewrite `/api/(.*)` to the API domain, fall back to `index.html` for client routes, and set cache headers for `/assets`.
- Move the CSP and security headers from `apps/frontend/nginx.conf` into `vercel.json` headers.
- Set `VITE_CLERK_PUBLISHABLE_KEY` and the Sentry values as Vercel env vars. The frontend Dockerfile currently hard-codes a `pk_test_` key, which must not ship to production.

### 3. Marketing on Vercel
- Vercel needs one entry point for the domain. As built, the SPA project owns the domain and routes the marketing paths (the same list as `deploy/nginx/examplanner.in.conf`) to the marketing project. The reverse direction does not work: the Astro functions would catch every path before a rewrite could.
- Set its `API_URL` env var to the Railway API.

### 4. Things that stop working once nginx is gone
- The per-IP rate limit on the answers and explanations endpoints (30 requests a minute) lived in nginx. Move it into the API, or put Cloudflare in front of everything.
- The real client IP arrives through `X-Forwarded-For` behind Vercel and Railway. Check the audit and rate-limit code.
- The Super Admin lock-down depended on `X-Client-App` being forgeable only through a private port. Keep `SUPERADMIN_APP_ENFORCED` off until its Vercel project and API access are designed.

### 5. CI/CD
- Vercel and Railway deploy from the GitHub branch, so the GHCR-and-SSH workflow (`.github/workflows/docker-publish.yml`) goes unused. Keep it until the move is done.
- Add a CI check for typecheck, build and migrations.

### 6. Mobile
- Set `EXPO_PUBLIC_API_URL` to the API domain.

### 7. Data
- A fresh Postgres needs the migrations, the Super Admin seed (`create_superadmin.py`) and the exam content. Decide whether to restore a dump from the current server.

## Order of work

1. Railway: Postgres and Redis, then the API with a health check.
2. Run migrations and create the Super Admin.
3. Move storage to S3 and add the worker.
4. Deploy the SPA to Vercel on a preview URL with `/api` rewritten to Railway, and run the full flow there.
5. Deploy marketing and set up the domain routing.
6. Cut over DNS, then decommission the VPS.

## Open questions

- **Domain:** the code still says `examplanner.in` while the product is now Uttirna. Which domain should production use?
- **Super Admin app:** deploy it to Vercel too, or leave it out of this deployment?
- **Existing data:** start with an empty production database, or restore from the current server?
- **Pipeline workers:** is the PDF and translation worker needed on Railway at launch?

## Files to write once the questions are answered

- `railway.toml` (API, and a variant for the worker)
- `apps/frontend/vercel.json`
- `apps/marketing/vercel.json` and the Astro adapter change
- An env-var checklist for each service

FROM python:3.12-slim
WORKDIR /app
ENV PYTHONPATH=/app

# Install uv
RUN pip install --no-cache-dir uv

# Install dependencies first (cached layer; only rebuilt when pyproject.toml changes)
COPY pyproject.toml .
RUN uv pip install --system --no-cache -r pyproject.toml

# Copy application source (code changes no longer bust the dependency layer)
COPY . .

# Creates the schema on a fresh database (otherwise applies migrations), ensures the Super Admin exists, then starts the API.
# PORT is injected by Railway; defaults to 8000 elsewhere.
CMD ["sh", "-c", "python -m app.scripts.init_schema && python -m app.scripts.init_superadmin && exec uvicorn app.fastapi_server:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'"]

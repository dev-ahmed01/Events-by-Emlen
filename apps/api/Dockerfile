# Events by Emlen — thin live server (reads Postgres directly, no CMS).
FROM python:3.12-slim

WORKDIR /app
ENV PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1

COPY apps/api/requirements.txt ./apps/api/requirements.txt
RUN pip install -r apps/api/requirements.txt

# The server reads the module contract at /app/function/modules.manifest.json.
COPY function ./function
COPY apps/api ./apps/api

EXPOSE 8000
WORKDIR /app/apps/api
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

# Events by Emlen — thin live server (reads Postgres directly, no CMS).
FROM python:3.12-slim

WORKDIR /app
ENV PYTHONUNBUFFERED=1 PIP_NO_CACHE_DIR=1

COPY apps/api/requirements.txt ./apps/api/requirements.txt
RUN pip install -r apps/api/requirements.txt

# The server reads the module contract (function/), the approved design masters
# (do-not-touch/source/pages/) and serves static assets (public/).
COPY function ./function
COPY do-not-touch/source/pages ./do-not-touch/source/pages
COPY public ./public
COPY apps/api ./apps/api

EXPOSE 8000
WORKDIR /app/apps/api
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]

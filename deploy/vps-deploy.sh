#!/usr/bin/env bash
#
# Events by Emlen — one-command VPS deploy (run ON the Hostinger VPS, as root).
#
# It builds and runs the thin live server as a Docker container, pointed at a
# PostgreSQL you manage in 1Panel, applying the schema/seed first. Re-running is
# safe: the schema uses IF NOT EXISTS and the seed uses ON CONFLICT DO NOTHING.
#
# Usage (from a checkout of the repo on the VPS):
#   cd /opt/events-by-emlen
#   DATABASE_URL='postgresql://events:PASS@HOST:5432/events' \
#   DOCKER_NETWORK='1panel-network' \
#   bash deploy/vps-deploy.sh
#
# Where:
#   DATABASE_URL    connection string to the 1Panel-managed Postgres. HOST is
#                   the Postgres *container name* when it shares DOCKER_NETWORK
#                   with this app (recommended), e.g. 1Panel-postgresql-XXXX.
#   DOCKER_NETWORK  the Docker network the 1Panel Postgres container is on
#                   (1Panel → Containers → the postgres container → Network).
#                   Omit if you published Postgres on the host and use a host IP.
#   APP_PORT        host port to publish the app on (default 8808, localhost).
#   SEED            set to 0 to skip loading seed.sql (default 1).
#
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO_DIR"

: "${DATABASE_URL:?Set DATABASE_URL=postgresql://user:pass@host:5432/events}"
DOCKER_NETWORK="${DOCKER_NETWORK:-}"
APP_PORT="${APP_PORT:-8808}"
SEED="${SEED:-1}"
IMAGE="events-by-emlen-api:hostinger"
NAME="events-by-emlen-api"
PG_IMAGE="postgres:16-alpine"

net_args=(); [ -n "$DOCKER_NETWORK" ] && net_args=(--network "$DOCKER_NETWORK")

echo "==> 1/4  Applying database schema$([ "$SEED" = 1 ] && echo ' + seed')"
docker run --rm "${net_args[@]}" -v "$REPO_DIR/apps/api:/sql:ro" "$PG_IMAGE" \
  psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f /sql/schema.sql
if [ "$SEED" = 1 ]; then
  docker run --rm "${net_args[@]}" -v "$REPO_DIR/apps/api:/sql:ro" "$PG_IMAGE" \
    psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f /sql/seed.sql
fi

echo "==> 2/4  Building the thin-server image"
docker build -f apps/api/Dockerfile -t "$IMAGE" .

echo "==> 3/4  (Re)starting the container"
docker rm -f "$NAME" >/dev/null 2>&1 || true
docker run -d --name "$NAME" --restart unless-stopped "${net_args[@]}" \
  -e DATABASE_URL="$DATABASE_URL" \
  -e EMLEN_ROBOTS="noindex,nofollow" \
  -e PUBLIC_SITE_URL="${PUBLIC_SITE_URL:-https://eventsbyemlen.com}" \
  -p "127.0.0.1:${APP_PORT}:8000" \
  "$IMAGE"

echo "==> 4/4  Health check"
sleep 4
if curl -fsS "http://127.0.0.1:${APP_PORT}/api/health" ; then
  echo
  echo "OK — app is live on 127.0.0.1:${APP_PORT}."
else
  echo "Health check failed — inspect: docker logs $NAME" >&2
  exit 1
fi

cat <<NEXT

Next, publish it in 1Panel:
  1Panel → Websites → create a reverse-proxy site for eventsbyemlen.com,
  proxying to  http://127.0.0.1:${APP_PORT}
  then issue a Let's Encrypt certificate for HTTPS.

Edit content later in 1Panel → Databases → the 'events' database. Changes show
on the next page load — no rebuild.
NEXT

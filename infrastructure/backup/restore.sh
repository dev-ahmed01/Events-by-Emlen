#!/usr/bin/env bash
# Restore a gzip pg_dump into the running stack DB.
# Usage: ./restore.sh /opt/events-by-emlen/backups/events-by-emlen-YYYYMMDD-HHMMSS.sql.gz
set -euo pipefail
STACK="events-by-emlen"
DB_CONTAINER="$(docker ps --filter "name=${STACK}-db" --format '{{.Names}}' | head -1)"
gunzip -c "$1" | docker exec -i "$DB_CONTAINER" psql -U "${DB_USER:-emlen_events}" "${DB_NAME:-emlen_events}"
echo "Restore complete from $1"

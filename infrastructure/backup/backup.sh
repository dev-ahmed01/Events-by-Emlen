#!/usr/bin/env bash
# Nightly Postgres backup for the events-by-emlen stack.
# Install via cron:  0 3 * * *  /opt/events-by-emlen/infrastructure/backup/backup.sh
set -euo pipefail

STACK="events-by-emlen"
DB_CONTAINER="$(docker ps --filter "name=${STACK}-db" --format '{{.Names}}' | head -1)"
OUT_DIR="/opt/${STACK}/backups"
KEEP_DAYS=14

mkdir -p "$OUT_DIR"
STAMP="$(date +%Y%m%d-%H%M%S)"
FILE="${OUT_DIR}/${STACK}-${STAMP}.sql.gz"

docker exec "$DB_CONTAINER" pg_dump -U "${DB_USER:-emlen_events}" "${DB_NAME:-emlen_events}" | gzip > "$FILE"
echo "Backup written: $FILE"

# Prune old backups
find "$OUT_DIR" -name "${STACK}-*.sql.gz" -mtime +${KEEP_DAYS} -delete

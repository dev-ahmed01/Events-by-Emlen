#!/usr/bin/env bash
#
# Register the thin server's content database in a running pgAdmin4 so content
# can be edited from the browser. Run ON the VPS, from the deploy/ directory of
# a checkout (it reads the DB password from deploy/.env — never passed on the
# command line). No secrets or personal data are stored in this file.
#
# Usage:
#   PGADMIN_EMAIL='you@example.com' bash deploy/wire-pgadmin.sh
#
# Optional overrides: PGADMIN_CONTAINER, DBHOST (the DB container name as seen
# on pgAdmin's Docker network), PGADMIN_NETWORK.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENVFILE="$HERE/.env"
[ -f "$ENVFILE" ] || { echo "missing $ENVFILE" >&2; exit 1; }

PG="${PGADMIN_CONTAINER:-1Panel-pgadmin4-j41O}"
EMAIL="${PGADMIN_EMAIL:?set PGADMIN_EMAIL to your pgAdmin login}"
NET="${PGADMIN_NETWORK:-1panel-network}"
DBHOST="${DBHOST:-ebe-thin-db-1}"

DBUSER="$(sed -nE 's/^DB_USER=(.*)$/\1/p' "$ENVFILE")"; DBUSER="${DBUSER:-ebe}"
DBNAME="$(sed -nE 's/^DB_NAME=(.*)$/\1/p' "$ENVFILE")"; DBNAME="${DBNAME:-ebe_content}"
PW="$(sed -nE 's/^DB_PASSWORD=(.*)$/\1/p' "$ENVFILE")"
[ -n "$PW" ] || { echo "DB_PASSWORD not found in $ENVFILE" >&2; exit 1; }

# pgAdmin per-user storage dir: email with '@' replaced by '_' (dots kept).
MANGLED="$(printf '%s' "$EMAIL" | tr '@' '_')"
USERDIR="/var/lib/pgadmin/storage/$MANGLED"

# Make sure the DB container is reachable on pgAdmin's network (idempotent).
docker network connect "$NET" "$DBHOST" 2>/dev/null || true

# Write a pgpass inside the container (password arrives via stdin, not argv).
printf '%s:5432:%s:%s:%s\n' "$DBHOST" "$DBNAME" "$DBUSER" "$PW" \
  | docker exec -i "$PG" sh -c "mkdir -p '$USERDIR' && cat > '$USERDIR/pgpass' && chmod 600 '$USERDIR/pgpass' && chown pgadmin '$USERDIR/pgpass'"

# Write the server definition (PassFile is resolved under the user's storage dir).
docker exec -i "$PG" sh -c "cat > /tmp/ebe-servers.json" <<JSON
{
  "Servers": {
    "1": {
      "Name": "Events by Emlen (content)",
      "Group": "Servers",
      "Host": "$DBHOST",
      "Port": 5432,
      "MaintenanceDB": "$DBNAME",
      "Username": "$DBUSER",
      "PassFile": "/pgpass",
      "SSLMode": "prefer",
      "Comment": "Live content DB for eventsbyemlen.com (thin server)."
    }
  }
}
JSON

docker exec "$PG" /venv/bin/python /pgadmin4/setup.py load-servers /tmp/ebe-servers.json --user "$EMAIL"
docker exec "$PG" rm -f /tmp/ebe-servers.json 2>/dev/null || true
echo "Registered 'Events by Emlen (content)' in pgAdmin for $EMAIL (db=$DBNAME user=$DBUSER host=$DBHOST)."

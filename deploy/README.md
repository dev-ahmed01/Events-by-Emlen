# Deploy — Events by Emlen (Hostinger VPS + 1Panel)

The site is a thin server with a **direct live connection** to Postgres. You
edit content rows in 1Panel's database UI; the site reflects edits on the next
page load. No CMS, no build/publish step.

## 1. Create the database in 1Panel

1. In 1Panel: **Databases → PostgreSQL → Create** (or install the PostgreSQL
   app from the 1Panel App Store if not present).
2. Create a database (e.g. `events`) and a user with a strong password.
3. Open its SQL console and run [`apps/api/schema.sql`](../apps/api/schema.sql)
   to create the content tables. Optionally run `apps/api/seed.sql` for starter
   rows.

## 2. Deploy the thin server

1. Copy [`env.hostinger.example`](../env.hostinger.example) to `.env` and set
   `DATABASE_URL` to the 1Panel database from step 1
   (`postgresql://events:PASS@host.docker.internal:5432/events`, or the 1Panel
   Postgres container's network address).
2. Bring up the `api` service:
   ```sh
   docker compose -f compose.hostinger.yaml --env-file .env up -d --build api
   ```
   (If you prefer compose to own Postgres instead of 1Panel, keep the `db`
   service — option B in the compose file — and 1Panel can still browse it.)
3. Point the reverse proxy (Caddy/nginx in 1Panel) for `eventsbyemlen.com` at
   the api container on port 8000 (published locally as 8808).

## 3. Edit content

In 1Panel, open the database and edit any row — e.g. `home_pages.hero_heading`,
or add a row to `services`. Reload the page; the change is live. JSON fields
(`solutions`, `benefits`, `stats`, …) hold arrays/objects; edit them as JSON.

## Health

`GET /api/health` → `{"status":"ok","db":true}` when the direct connection is up.
`GET /api/modules` returns the module contract (tables, fields, sections).

# Deploy — Events by Emlen (Hostinger VPS + 1Panel)

The site is a **thin server with a direct live connection to Postgres**. You
edit content rows in 1Panel's database UI; the site reflects edits on the next
page load. No CMS, no build/publish step.

Target VPS: `srv2319655.hstgr.cloud` (`168.231.113.232`), Ubuntu + 1Panel.

> The deploy runs **on the VPS** (it needs Docker + the 1Panel database). Run
> the steps below from 1Panel's **web terminal** (Toolbox → Terminal) or over
> SSH. The repo is public, so the VPS pulls it itself.

## 1. Create the database in 1Panel

1. **App Store → PostgreSQL → Install** (if not already installed). Note the
   container name (e.g. `1Panel-postgresql-xxxx`) and its Docker network
   (Containers → that container → Network, usually `1panel-network`).
2. **Databases → PostgreSQL → Create**: database `events`, a user (e.g.
   `events`) with a strong password.

## 2. Deploy the thin server

```sh
# on the VPS, as root
git clone https://github.com/dev-ahmed01/Events-by-Emlen.git /opt/events-by-emlen
cd /opt/events-by-emlen
git checkout rearch-we-layout     # until this is merged to main

DATABASE_URL='postgresql://events:PASS@1Panel-postgresql-xxxx:5432/events' \
DOCKER_NETWORK='1panel-network' \
bash deploy/vps-deploy.sh
```

The script applies `apps/api/schema.sql` + `seed.sql`, builds the image, runs
the `events-by-emlen-api` container (published on `127.0.0.1:8808`), and health
-checks it. Re-running is safe.

## 3. Publish the domain

In 1Panel: **Websites → Create → Reverse proxy** for `eventsbyemlen.com`,
proxying to `http://127.0.0.1:8808`, then issue a **Let's Encrypt** certificate.

## 4. Edit content

1Panel → **Databases → `events`** → edit any row, e.g.
`home_pages.hero_heading`, `site_settings.contact_email`, or add a row to
`services`. Reload the page; the change is live. A **NULL** field keeps the
design default. JSON fields (`solutions`, `faqs`, `stats`, …) hold
arrays/objects — edit as JSON.

## Health

`GET /api/health` → `{"status":"ok","db":true}` when the direct connection is up.
`GET /api/modules` returns the module contract (tables, fields, sections).

## Updating after a content/design change

```sh
cd /opt/events-by-emlen && git pull && bash deploy/vps-deploy.sh
```

## Notes

- A deploy SSH key `events-by-emlen-cloud-deploy` was added to the VM's root
  user for automation. Remove it in 1Panel (or via the Hostinger panel) if you
  don't want it: it's not required once the site is up.
- To let compose own Postgres instead of 1Panel, see `compose.hostinger.yaml`
  (option B); 1Panel can still browse that container's database.

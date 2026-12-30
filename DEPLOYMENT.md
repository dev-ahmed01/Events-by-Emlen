# Deployment — Hostinger VPS

> **Isolation first.** This stack uses its own Docker Compose project (`events-by-emlen`),
> its own network, volume and database. It must **not** modify or replace other Emlen apps,
> their networks, volumes, databases, certificates, or the shared reverse proxy.

## 0. Before you touch the server — inspect it
```bash
docker ps --format '{{.Names}}\t{{.Image}}\t{{.Ports}}'   # what's already running
ss -tlnp | grep -E ':(80|443)'                            # who owns the HTTP(S) ports (the ingress)
docker network ls && docker volume ls                     # existing networks/volumes (do not reuse)
free -h && df -h && nproc                                  # RAM / disk / CPU headroom
dig +short eventsbyemlen.com @1.1.1.1                      # verify real DNS (not just the registrar screenshot)
```
Record the current state (save `docker ps` output) so you can roll back.

## 1. Place the project
```bash
sudo mkdir -p /opt/events-by-emlen && cd /opt/events-by-emlen
git clone https://github.com/dev-ahmed01/Events-by-Emlen .
cp .env.production.example .env.production   # fill in strong DB_PASSWORD + secrets
```

## 2. Build & start the isolated stack
```bash
docker compose -f infrastructure/compose.production.yml --env-file .env.production up -d --build
docker compose -f infrastructure/compose.production.yml ps
```
On start the app container runs `prisma migrate deploy` automatically, then serves on
`127.0.0.1:3080` (host loopback only). The Postgres port is **not** published.

## 3. Seed content (once)
```bash
docker compose -f infrastructure/compose.production.yml exec app node_modules/.bin/tsx prisma/seed.ts
```

## 4. Route the domain through the EXISTING ingress
Do **not** start a second proxy on 80/443. Add a route to the running ingress and point it at
`http://127.0.0.1:3080`. See [infrastructure/reverse-proxy/README.md](infrastructure/reverse-proxy/README.md)
for Nginx / Caddy / Traefik snippets. Choose **one canonical host** (apex `eventsbyemlen.com`)
and redirect `www` to it. Enable HTTPS (Let's Encrypt) and force HTTP→HTTPS.

**Always validate before reloading** (`nginx -t`, `caddy validate`, Traefik logs) so you don't
break neighbouring sites' certs or routes.

## 5. Verify externally (from your machine, not the VPS)
```bash
curl -I https://eventsbyemlen.com                 # 200
curl -I http://eventsbyemlen.com                  # 301/308 -> https
curl -I https://www.eventsbyemlen.com             # redirects to apex
# plus: open the site and check every page, nav/mega-menu, hero CTA, marquee,
# service-card expansion, Approach animation, Brief Builder PDF, enquiry submission.
```
**Confirm a test enquiry lands in the database**, not just a success message:
```bash
docker compose -f infrastructure/compose.production.yml exec db \
  psql -U emlen_events -d emlen_events -c 'SELECT reference, company, "createdAt" FROM "Enquiry" ORDER BY "createdAt" DESC LIMIT 5;'
```

## Auto-start after reboot
Services use `restart: unless-stopped`, so the stack returns automatically after a VPS reboot.

## Backups
Schedule nightly dumps (keeps 14 days):
```bash
# crontab -e
0 3 * * * /opt/events-by-emlen/infrastructure/backup/backup.sh
```
Restore: `infrastructure/backup/restore.sh <dump.sql.gz>`.

## Rollback
```bash
cd /opt/events-by-emlen
git checkout <previous-good-sha>
docker compose -f infrastructure/compose.production.yml --env-file .env.production up -d --build
```
The DB volume (`events-by-emlen_db`) persists across rebuilds. Migrations are additive; if a
migration must be undone, restore the most recent pre-deploy backup. Never run destructive
cleanup (`docker system prune`, volume removal) that could affect other projects.

## Notifications (optional)
Set `SMTP_*` and `ENQUIRY_NOTIFY_TO` in `.env.production`. If mail fails after a successful
save, the failure is recorded on the enquiry (`notifyError`) rather than losing the lead.
Do not report notifications as working until a real test email is received.

## Reviewing enquiries (launch)
Until a CMS UI is added, authorised staff read submissions directly via the private DB
(example query above). There is **no public endpoint** that exposes submitted personal data.

---

## Deployment record — 2026-12-30 (LIVE)

Events by Emlen is deployed and serving at **https://eventsbyemlen.com** (and `www`), with a
valid Let's Encrypt certificate (expires 2027-03-30).

**Host.** Hostinger VPS `2319655`, `168.231.113.232`, Ubuntu 26.04 + 1Panel. The box also runs
the **Workspace by Emlen** production stack (compose project `we-hostinger` under `/opt/apps/WE/`),
whose **Caddy gateway container `we-hostinger-gateway-1` owns ports 80/443**. Events was attached
to that existing ingress — no second proxy.

**Events stack (fully isolated).** Compose project `events-by-emlen` at
`/opt/apps/events-by-emlen/repo`:
- `app` (Next.js standalone) on `127.0.0.1:3080`, also joined to the gateway network
  `we-hostinger_private` under alias **`events-app`** (via `INGRESS_NETWORK` in the compose).
- `db` (postgres:16-alpine), volume `events-by-emlen_db`, **no published port**.
- `migrate` one-shot (built from the Dockerfile `build` stage, where the Prisma CLI has all its
  deps) runs `prisma migrate deploy`; `app` waits on `service_completed_successfully`.
- DB migrated (`0001_init`) and seeded (7 services, 7 FAQs, 4 clients, 1 settings row).
- Secrets in `/opt/apps/events-by-emlen/repo/.env.production` (chmod 600, not in git).

**Deploy / redeploy command (on the VPS):**
```
cd /opt/apps/events-by-emlen/repo && git pull --ff-only
docker compose --env-file .env.production -f infrastructure/compose.production.yml up -d --build
```

**Ingress wiring.** A site block for `eventsbyemlen.com, www.eventsbyemlen.com`
→ `reverse_proxy events-app:3000` was added to the gateway Caddyfile
(`/opt/apps/WE/current/deploy/Caddyfile.hostinger`, backed up as `*.bak-events-*`). WE's own two
routes were not modified.

### IMPORTANT durability caveats (follow-ups for the operator)
1. **The running gateway config was stale vs its file.** `we-hostinger-gateway-1` had been running
   ~5h with an inode-pinned Caddyfile, so `caddy reload` could not see on-disk edits. The Events
   route was therefore activated **live via the Caddy admin API** (additive `POST` to
   `srv0/routes`; running config backed up to `/opt/apps/events-by-emlen/caddy-running-config.*.json`).
   This is a pre-existing WE condition, not introduced here.
2. **Cross-release durability.** The Events block lives only in the *current* WE release's
   Caddyfile. A future WE deploy that creates a **new release dir** will ship a fresh Caddyfile
   **without** the Events block, dropping the route on the next gateway recreate. For permanent
   routing, add the Events site block to the **Workspace by Emlen repo's** Caddyfile source (both
   repos are owned by the same team), or give the gateway an `import` of an external `conf.d`
   directory that holds the Events block outside WE's release tree. Until then, re-add the block
   (and re-run the admin-API POST, or recreate the gateway) after any WE redeploy.

### Still pending (external materials — do not invent)
Real contact email/phone/address, logo and brand assets, founder/team photos & testimonials,
licensed hero/service photography, SMTP credentials, and legal review of the Privacy/Terms drafts.

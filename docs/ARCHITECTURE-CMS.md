# Events by Emlen — architecture (WE-style, DB-driven)

This replicates the Workspace by Emlen (WE) folder architecture for Events by
Emlen, with one deliberate difference: **no CMS.** Content lives in a Postgres
database (managed by 1Panel on the Hostinger VPS); you edit rows directly in
1Panel's database UI, and a thin server holds a **direct live connection** to
that database and renders every page from it on request. Edit a row → the site
shows it on the next load. No admin app, no build/publish step.

> Status: **in-progress re-architecture.** The current production site is the
> Next.js app (still in `src/`, `prisma/`, `next.config.mjs`) and remains live
> until this stack is finished and the VPS is cut over. Do not deploy yet.

| Location | Responsibility |
| --- | --- |
| `function/` | Module contract. Each page module is a pair — `<module>_function.py` (its editable fields + database table + section driver) and `<module>_template.py` (its sections). `_system/export_manifest.py` compiles them into `modules.manifest.json`. |
| `do-not-touch/source/` | The single editable design source — `static/` (design system + shared components), `dynamic/` (per-section design), `pages/` (page masters), `database/pages.json` (the route registry). |
| `do-not-touch/engine/` | The render engine (`site_builder/`, `renderer/`): composes a page's HTML from its sections + the design. |
| `do-not-touch/contracts/` | Content and spec schemas, `master.spec.json`. |
| `tools/` | `gen_schema.py` (emits the Postgres DDL from the manifest), `build.py` (static preview), audits. |
| `public/` | Static assets (images, fonts) served alongside the rendered pages. |
| `apps/api/` | The **thin live server** — FastAPI + a direct psycopg connection to Postgres. Reads the content tables on every request and renders pages. `schema.sql` + `seed.sql` create and seed the database. No write/admin endpoints. |
| `deploy/`, `ops/` | Hostinger / 1Panel deployment: `compose.hostinger.yaml`, `env.hostinger.example`, reverse-proxy config. |

## How editable content works (no CMS)

1. Each `function/<module>_function.py` declares `DATABASE_TABLE` (table +
   typed columns) and `ADMIN_FORM` (field labels/types — used as the field
   contract, not an admin UI).
2. `tools/gen_schema.py` turns the manifest into `apps/api/schema.sql` — run it
   in **1Panel's PostgreSQL console** to create the content tables.
3. You edit rows in 1Panel's database UI. JSON fields (`solutions`, `benefits`,
   `stats`, …) hold arrays/objects.
4. `apps/api` keeps a live connection pool to the same database and reads the
   relevant row(s) for each route, rendering the page from the module's
   sections. No rebuild; edits appear immediately.

The schema never drifts from the contracts: change a module, run
`python3 function/_system/export_manifest.py && python3 tools/gen_schema.py`.

## Events modules & routes

| Module | Kind | Table | Route |
| --- | --- | --- | --- |
| `home` | singleton | `home_pages` | `/` |
| `about` | singleton | `about_pages` | `/about/` |
| `enquiry` | singleton | `enquiry_pages` | `/contact/` |
| `site_settings` | singleton | `site_settings` | shared nav + footer |
| `service` | multi | `services` | `/services/{slug}/` |
| `legal` | multi | `legal_pages` | `/legal/{slug}/` |
| `event` | multi | `upcoming_events` | `/upcoming-events/{slug}/` |

Lead submissions are written to `enquiries` and read in 1Panel.

## Run locally

```sh
python3 function/_system/export_manifest.py   # compile module contracts
python3 tools/gen_schema.py                    # -> apps/api/schema.sql
# point DATABASE_URL at a Postgres, apply schema.sql + seed.sql, then:
cd apps/api && uvicorn app.main:app --reload
```

Deployment and the 1Panel database steps: [`deploy/README.md`](../deploy/README.md).

## Migration phases

1. **Architecture + module contracts** — folder tree, `function/` modules, manifest. ✅
2. **Database + direct live connection** — `schema.sql` from the manifest, thin
   FastAPI server reading Postgres live, compose + 1Panel wiring, verified
   end-to-end (edit row → page updates, no rebuild). ✅
3. **Design port** — re-home the current design into `do-not-touch/source/`; the
   renderer layers it onto the live content (data flow unchanged).
4. **Content port** — seed every page's real content into the database.
5. **Cutover** — 1Panel-managed Postgres + api container live on the VPS behind
   the reverse proxy; retire the Next.js app.

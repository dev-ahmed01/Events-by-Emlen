# Events by Emlen

Marketing website for **Events by Emlen** — an outsourced corporate events partner (UK).
Built as a standalone Next.js + TypeScript + Tailwind CSS application with a PostgreSQL
content and enquiry store. Part of the Emlen family of business services; this project is
isolated from Workspace by Emlen and other Emlen apps.

- **Positioning:** _Your events team, without the overhead._
- **Stack:** Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Prisma + PostgreSQL
- **Design system:** `EmlenEventsDesignSystem` — Bricolage Grotesque + Poppins, Emlen red `#ED2024`, warm neutrals, 24px cards.

## Quick start (local)

```bash
npm install
cp .env.example .env            # then set DATABASE_URL to a local Postgres
npx prisma migrate deploy       # create tables (needs a running Postgres)
npm run prisma:seed             # seed services, clients, FAQs, site settings
npm run dev                     # http://localhost:3000
```

The site runs **without** a database too (useful for design work): the content layer falls
back to typed defaults in `src/content/*`. In that mode the **Brief Builder** still works
end to end (generates + downloads a PDF), while the **enquiry form** returns an honest
"can't save right now" error because persistence is required for a real lead.

## Scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | `prisma generate` + production build |
| `npm start` | Serve the production build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run prisma:deploy` | Apply migrations (`migrate deploy`) |
| `npm run prisma:seed` | Seed content |

## Pages

`/` · `/about/` · `/contact/` · `/services/` · `/services/[slug]/` (7 services) ·
`/upcoming-events/` · `/privacy-policy/` · `/terms-and-conditions/` · `sitemap.xml` · `robots.txt`

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — structure, elements/sections/templates/modules, content model.
- [DEPLOYMENT.md](DEPLOYMENT.md) — Docker, Hostinger VPS deployment, migrations, backups, rollback.

## Pending content (not invented)

The following must be supplied/confirmed by the business before launch — see
`src/content/site.ts` and the legal drafts:

- Business contact email, phone and registered office address.
- Approved client logo image assets (wordmark fallbacks shown meanwhile).
- Founder/team photos, bios and any testimonials.
- Licensed hero + service photography (`public/images/…`).
- SMTP credentials for enquiry notifications.
- Legal review of the Privacy Policy and Terms drafts (items marked `[REVIEW]`).

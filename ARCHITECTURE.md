# Architecture

Events by Emlen is a single Next.js application that keeps clear architectural boundaries
(elements → sections → templates → pages, plus server modules for data). This gives the
modular, template-driven structure the brief requires without running unnecessary separate
servers.

## Layered structure

```
src/
├── app/                      # Routes (App Router) + public API handlers
│   ├── page.tsx              # Home
│   ├── about|contact|services|upcoming-events|privacy-policy|terms-and-conditions/
│   ├── services/[slug]/      # One dynamic route for all 7 services (SSG)
│   ├── sitemap.ts, robots.ts, not-found.tsx
│   └── api/public/           # enquiries, event-briefs, event-briefs/pdf
│
├── elements/                 # Small reusable UI (Button, forms, icons, Logo, ServiceCard, Reveal, SectionHeading)
├── sections/                 # Composed blocks (Hero, Navbar, Footer, ClientMarquee, Solutions,
│                             #   Approach, LeadMagnet + BriefBuilder, Benefits, Enquiry + EnquiryForm, FAQ)
├── templates/                # Page layouts composed of sections (Home, Services, ServiceDetail,
│                             #   About, Contact, Legal, UpcomingEvents)
├── content/                  # Typed content values (source of truth for seed + runtime defaults)
├── modules/                  # Server business logic + schemas (enquiries, event-briefs, events)
├── lib/                      # db, seo, pdf, mail, rateLimit, utils
└── app/globals.css           # EmlenEventsDesignSystem tokens + keyframes
```

### Boundaries
- **Elements** never import sections/templates. **Sections** compose elements. **Templates**
  compose sections and pass validated content. **Pages** pick a template and own metadata.
- **Business logic is separate from presentation**: zod schemas + service functions live in
  `modules/`; API routes are thin and only expose approved public operations.
- **Content is separate from components**: marketing copy lives in `content/`. Components read it.
- Only `api/public/*` is reachable; internal helpers, env and admin utilities are not exposed.

## Content + data model (Prisma / PostgreSQL)

Tables: `SiteSetting`, `PageContent`, `Service`, `ClientLogo`, `Faq`, `UpcomingEvent`,
`Enquiry`, `EventBrief`, `AdminUser`. Flexible page content is stored as validated JSON
(`sections`, `seo`) rather than a column per paragraph. See `prisma/schema.prisma` and
`prisma/migrations/0001_init`.

The **content layer** reads the DB where available and falls back to the typed defaults in
`src/content/*`, so pages render before the DB is seeded and the design can be worked on
without infrastructure.

## Key interactions
- **Mega-menu** (`sections/Navbar`): hover + focus + click, Escape, no hover gap, keyboard-safe.
- **Expanding service cards** (`sections/Solutions`): horizontal expand on desktop (hover/focus/click),
  accessible card grid on mobile — all info available without hover.
- **Our Approach** (`sections/Approach`): one `.play` timeline triggered on view, settles in a
  final state, with a fully-readable static fallback (reduced-motion / no-JS).
- **Benefits flip cards**, **FAQ accordion**: click + keyboard, correct ARIA.
- **Brief Builder**: 3-step validated form → deterministic server-side brief → PDF via `pdf-lib`.
- **Enquiry form**: zod validation (client + server), honeypot, rate limit, loading/success/error,
  duplicate-submit guard; success only after real persistence.

## Public API
| Method | Route | Purpose |
|---|---|---|
| POST | `/api/public/enquiries/` | Validate + persist an enquiry; optional SMTP notify |
| POST | `/api/public/event-briefs/` | Generate (and best-effort persist) a brief |
| POST | `/api/public/event-briefs/pdf/` | Stream a one-page brief PDF (payload in body, no PII in URL) |

All inputs are validated with zod DTOs; queries use Prisma (parameterised).

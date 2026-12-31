-- Events by Emlen — content database (generated from function/modules.manifest.json)
-- Regenerate with: python3 tools/gen_schema.py
-- Run this in 1Panel's PostgreSQL console to create the editable content tables.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";  -- for gen_random_uuid()

-- about: singleton (one editable row) — 9 editable fields
CREATE TABLE IF NOT EXISTS about_pages (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  singleton   BOOLEAN NOT NULL DEFAULT true UNIQUE,
  hero_heading   VARCHAR(300),
  hero_intro     TEXT,
  stats          JSONB DEFAULT '[]'::jsonb,
  highlights     JSONB DEFAULT '[]'::jsonb,
  services_heading VARCHAR(300),
  services       JSONB DEFAULT '[]'::jsonb,
  client_logos   JSONB DEFAULT '[]'::jsonb,
  founder_note   TEXT,
  enquiry_heading VARCHAR(300),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- enquiry: singleton (one editable row) — 3 editable fields
CREATE TABLE IF NOT EXISTS enquiry_pages (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  singleton   BOOLEAN NOT NULL DEFAULT true UNIQUE,
  heading        VARCHAR(300),
  intro          TEXT,
  stats          JSONB DEFAULT '[]'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- event: multi-row (one per slug) — 12 editable fields
CREATE TABLE IF NOT EXISTS upcoming_events (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug           VARCHAR(200) UNIQUE NOT NULL,
  name           VARCHAR(300),
  summary        TEXT,
  start_at       TIMESTAMPTZ,
  time_zone      VARCHAR(120),
  location       VARCHAR(300),
  venue          VARCHAR(300),
  format         VARCHAR(40),
  image          VARCHAR(500),
  register_url   VARCHAR(500),
  status         VARCHAR(40),
  published      BOOLEAN DEFAULT false,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- home: singleton (one editable row) — 15 editable fields
CREATE TABLE IF NOT EXISTS home_pages (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  singleton   BOOLEAN NOT NULL DEFAULT true UNIQUE,
  hero_heading   VARCHAR(300),
  hero_intro     TEXT,
  hero_pills     JSONB DEFAULT '[]'::jsonb,
  client_logos   JSONB DEFAULT '[]'::jsonb,
  solutions_heading VARCHAR(300),
  solutions      JSONB DEFAULT '[]'::jsonb,
  presence_heading VARCHAR(300),
  countries      JSONB DEFAULT '[]'::jsonb,
  approach_heading VARCHAR(300),
  approach_steps JSONB DEFAULT '[]'::jsonb,
  benefits_heading VARCHAR(300),
  benefits       JSONB DEFAULT '[]'::jsonb,
  enquiry_heading VARCHAR(300),
  stats          JSONB DEFAULT '[]'::jsonb,
  faqs           JSONB DEFAULT '[]'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- legal: multi-row (one per slug) — 6 editable fields
CREATE TABLE IF NOT EXISTS legal_pages (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug           VARCHAR(200) UNIQUE NOT NULL,
  title          VARCHAR(300),
  body           TEXT,
  noindex        BOOLEAN DEFAULT false,
  seo_title      VARCHAR(300),
  seo_desc       TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- service: multi-row (one per slug) — 14 editable fields
CREATE TABLE IF NOT EXISTS services (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  slug           VARCHAR(200) UNIQUE NOT NULL,
  name           VARCHAR(300),
  menu_label     VARCHAR(200),
  short_desc     TEXT,
  full_desc      TEXT,
  featured_image VARCHAR(500),
  card_image     VARCHAR(500),
  benefits       JSONB DEFAULT '[]'::jsonb,
  included       JSONB DEFAULT '[]'::jsonb,
  process        JSONB DEFAULT '[]'::jsonb,
  faqs           JSONB DEFAULT '[]'::jsonb,
  seo_title      VARCHAR(300),
  seo_desc       TEXT,
  sort_order     INTEGER,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- site_settings: singleton (one editable row) — 8 editable fields
CREATE TABLE IF NOT EXISTS site_settings (
  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  singleton   BOOLEAN NOT NULL DEFAULT true UNIQUE,
  brand_name     VARCHAR(300),
  contact_email  VARCHAR(300),
  contact_phone  VARCHAR(120),
  address        TEXT,
  footer_tagline VARCHAR(300),
  social_links   JSONB DEFAULT '[]'::jsonb,
  copyright_text VARCHAR(500),
  nav_settings   JSONB DEFAULT '[]'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- enquiries: lead submissions (written by the site, read in 1Panel)
CREATE TABLE IF NOT EXISTS enquiries (
  id            TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,
  reference     TEXT UNIQUE NOT NULL,
  name          VARCHAR(300) NOT NULL,
  company       VARCHAR(300),
  work_email    VARCHAR(300) NOT NULL,
  phone         VARCHAR(120),
  event_type    VARCHAR(200),
  message       TEXT,
  source_page   VARCHAR(300),
  service_slug  VARCHAR(200),
  status        VARCHAR(40) NOT NULL DEFAULT 'NEW',
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

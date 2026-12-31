#!/usr/bin/env python3
"""Generate the Postgres DDL for Events by Emlen from the CMS module manifest.

    python3 tools/gen_schema.py        -> writes apps/api/schema.sql

The schema is the single source of editable content. It is written so it can be
run directly in 1Panel's PostgreSQL console on the Hostinger VPS: create the
tables once, then edit rows in 1Panel's database UI. The thin server connects
to the same database (DATABASE_URL) and reads it live on every request.

Every table's columns come straight from each function/<module>_function.py
DATABASE_TABLE declaration, so the schema never drifts from the contracts.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "function" / "modules.manifest.json"
OUT = ROOT / "apps" / "api" / "schema.sql"

# Column type contract -> Postgres type.
PG_TYPES = {
    "text": "TEXT",
    "json": "JSONB",
    "integer": "INTEGER",
    "boolean": "BOOLEAN",
    "timestamptz": "TIMESTAMPTZ",
}


def pg_type(t: str) -> str:
    t = t.strip()
    if t.startswith("varchar"):
        return t.upper()
    return PG_TYPES.get(t, "TEXT")


def column_default(col):
    t = col["type"]
    if t == "json":
        return " DEFAULT '[]'::jsonb"
    if t == "boolean":
        return " DEFAULT false"
    return ""


def table_ddl(module) -> str:
    table = module["table"]
    singleton = module["singleton"]
    lines = [f"CREATE TABLE IF NOT EXISTS {table} (",
             "  id          TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,"]
    # A multi-page module is addressed by slug; make it unique and indexed.
    cols = module["columns"]
    has_slug = any(c["name"] == "slug" for c in cols)
    for c in cols:
        name = c["name"]
        if name == "id":
            continue
        decl = f"  {name:<14} {pg_type(c['type'])}{column_default(c)}"
        if name == "slug":
            decl += " UNIQUE NOT NULL"
        lines.append(decl + ",")
    lines.append("  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),")
    lines.append("  updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()")
    if singleton:
        # One editable row per singleton: a fixed key keeps it to a single row.
        lines.insert(2, "  singleton   BOOLEAN NOT NULL DEFAULT true UNIQUE,")
    lines.append(");")
    ddl = "\n".join(lines)
    note = "singleton (one editable row)" if singleton else "multi-row (one per slug)"
    header = f"-- {module['name']}: {note} — {len(cols)} editable fields\n"
    return header + ddl + "\n"


def leads_ddl() -> str:
    """Enquiries/leads are written by the public form, read in 1Panel."""
    return (
        "-- enquiries: lead submissions (written by the site, read in 1Panel)\n"
        "CREATE TABLE IF NOT EXISTS enquiries (\n"
        "  id            TEXT PRIMARY KEY DEFAULT gen_random_uuid()::text,\n"
        "  reference     TEXT UNIQUE NOT NULL,\n"
        "  name          VARCHAR(300) NOT NULL,\n"
        "  company       VARCHAR(300),\n"
        "  work_email    VARCHAR(300) NOT NULL,\n"
        "  phone         VARCHAR(120),\n"
        "  event_type    VARCHAR(200),\n"
        "  message       TEXT,\n"
        "  source_page   VARCHAR(300),\n"
        "  service_slug  VARCHAR(200),\n"
        "  status        VARCHAR(40) NOT NULL DEFAULT 'NEW',\n"
        "  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()\n"
        ");\n"
    )


def main():
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    parts = [
        "-- Events by Emlen — content database (generated from function/modules.manifest.json)",
        "-- Regenerate with: python3 tools/gen_schema.py",
        "-- Run this in 1Panel's PostgreSQL console to create the editable content tables.",
        "",
        'CREATE EXTENSION IF NOT EXISTS "pgcrypto";  -- for gen_random_uuid()',
        "",
    ]
    for module in manifest["modules"]:
        parts.append(table_ddl(module))
    parts.append(leads_ddl())
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("\n".join(parts), encoding="utf-8")
    print(f"wrote {OUT} ({len(manifest['modules'])} content tables + enquiries)")


if __name__ == "__main__":
    main()

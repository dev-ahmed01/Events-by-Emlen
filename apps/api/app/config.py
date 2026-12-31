"""Runtime configuration for the Events by Emlen thin server.

The only required setting is DATABASE_URL — the direct connection to the
Postgres database managed by 1Panel on the Hostinger VPS. The server holds a
live connection pool to it and reads content on every request.
"""
import os

DATABASE_URL = os.environ.get(
    "DATABASE_URL",
    # Local default points at the throwaway dev Postgres.
    "postgresql://postgres:test@127.0.0.1:55432/events",
)
SITE_URL = os.environ.get("EMLEN_SITE_URL", "https://eventsbyemlen.com")
BRAND = os.environ.get("EMLEN_BRAND", "Events by Emlen")
# The live site stays noindex until launch is authorised.
ROBOTS = os.environ.get("EMLEN_ROBOTS", "noindex, nofollow")
APP_ENV = os.environ.get("APP_ENVIRONMENT", "development")

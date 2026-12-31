"""Event is a multi-page module: one row per upcoming event. Each is added
and scheduled in the admin."""
from event_template import SECTIONS

MODULE = "event"
SINGLETON = False

ADMIN_FORM = [
    {"name": "slug", "label": "Slug", "type": "text"},
    {"name": "name", "label": "Event name", "type": "text"},
    {"name": "summary", "label": "Summary", "type": "textarea"},
    {"name": "start_at", "label": "Start date/time", "type": "datetime"},
    {"name": "time_zone", "label": "Time zone", "type": "text"},
    {"name": "location", "label": "Location", "type": "text"},
    {"name": "venue", "label": "Venue", "type": "text"},
    {"name": "format", "label": "Format", "type": "select",
     "options": ["IN_PERSON", "VIRTUAL", "HYBRID"]},
    {"name": "image", "label": "Image", "type": "image"},
    {"name": "register_url", "label": "Registration URL", "type": "text"},
    {"name": "status", "label": "Status", "type": "select",
     "options": ["CONFIRMED", "CANCELLED", "POSTPONED"]},
    {"name": "published", "label": "Published", "type": "boolean"},
]

DATABASE_TABLE = {"name": "upcoming_events", "columns": [
    {"name": "slug", "type": "varchar(200)"},
    {"name": "name", "type": "varchar(300)"},
    {"name": "summary", "type": "text"},
    {"name": "start_at", "type": "timestamptz"},
    {"name": "time_zone", "type": "varchar(120)"},
    {"name": "location", "type": "varchar(300)"},
    {"name": "venue", "type": "varchar(300)"},
    {"name": "format", "type": "varchar(40)"},
    {"name": "image", "type": "varchar(500)"},
    {"name": "register_url", "type": "varchar(500)"},
    {"name": "status", "type": "varchar(40)"},
    {"name": "published", "type": "boolean"},
]}


def template():
    return SECTIONS


PUBLIC_TEMPLATE = "/upcoming-events/{slug}/"
PUBLIC_BINDINGS = {
    "name": {"selector": ".event-hero h1"},
    "summary": {"selector": ".event-hero p.lede"},
    "image": {"selector": ".event-hero img", "attr": "src"},
    "register_url": {"selector": ".event-register a", "attr": "href"},
}

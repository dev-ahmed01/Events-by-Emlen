"""About is a fixed public page: one row, defined by this function file."""
from about_template import SECTIONS

MODULE = "about"
SINGLETON = True

ADMIN_FORM = [
    {"name": "hero_heading", "label": "Hero heading", "type": "text"},
    {"name": "hero_intro", "label": "Hero introduction", "type": "textarea"},
    {"name": "stats", "label": "Stats", "type": "repeater"},
    {"name": "highlights", "label": "Highlights", "type": "repeater"},
    {"name": "services_heading", "label": "Services heading", "type": "text"},
    {"name": "services", "label": "Services", "type": "repeater"},
    {"name": "client_logos", "label": "Client logos", "type": "repeater"},
    {"name": "founder_note", "label": "Founder note", "type": "textarea"},
    {"name": "enquiry_heading", "label": "Enquiry heading", "type": "text"},
]

DATABASE_TABLE = {"name": "about_pages", "columns": [
    {"name": "hero_heading", "type": "varchar(300)"},
    {"name": "hero_intro", "type": "text"},
    {"name": "stats", "type": "json"},
    {"name": "highlights", "type": "json"},
    {"name": "services_heading", "type": "varchar(300)"},
    {"name": "services", "type": "json"},
    {"name": "client_logos", "type": "json"},
    {"name": "founder_note", "type": "text"},
    {"name": "enquiry_heading", "type": "varchar(300)"},
]}


def template():
    return SECTIONS


PUBLIC_TEMPLATE = "/about/"
PUBLIC_BINDINGS = {
    "hero_heading": {"selector": ".about-hero h1"},
    "hero_intro": {"selector": ".about-hero p.lede"},
    "stats": {"selector": ".about-stat"},
    "highlights": {"selector": ".about-highlight"},
    "services_heading": {"selector": "#about-services h2"},
    "services": {"selector": "#about-services .service-item"},
    "client_logos": {"selector": ".about-clients .logo"},
    "founder_note": {"selector": ".founder-note p"},
    "enquiry_heading": {"selector": "#enquiry h2"},
}

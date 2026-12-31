"""Enquiry/Contact is a fixed public page: one row, defined by this file."""
from enquiry_template import SECTIONS

MODULE = "enquiry"
SINGLETON = True

ADMIN_FORM = [
    {"name": "heading", "label": "Heading", "type": "text"},
    {"name": "intro", "label": "Introduction", "type": "textarea"},
    {"name": "stats", "label": "Stats", "type": "repeater"},
]

DATABASE_TABLE = {"name": "enquiry_pages", "columns": [
    {"name": "heading", "type": "varchar(300)"},
    {"name": "intro", "type": "text"},
    {"name": "stats", "type": "json"},
]}


def template():
    return SECTIONS


PUBLIC_TEMPLATE = "/contact/"
PUBLIC_BINDINGS = {
    "heading": {"selector": ".enquiry-page h1"},
    "intro": {"selector": ".enquiry-page p.lede"},
    "stats": {"selector": ".enquiry-stat"},
}

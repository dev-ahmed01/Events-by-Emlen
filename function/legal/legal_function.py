"""Legal is a multi-page module: one row per legal page (privacy, terms, …).
The .co.uk/.com site retains noindex on these until business review clears them."""
from legal_template import SECTIONS

MODULE = "legal"
SINGLETON = False

ADMIN_FORM = [
    {"name": "slug", "label": "Slug", "type": "text"},
    {"name": "title", "label": "Title", "type": "text"},
    {"name": "body", "label": "Body", "type": "richtext"},
    {"name": "noindex", "label": "No-index", "type": "boolean"},
    {"name": "seo_title", "label": "SEO title", "type": "text"},
    {"name": "seo_desc", "label": "SEO description", "type": "textarea"},
]

DATABASE_TABLE = {"name": "legal_pages", "columns": [
    {"name": "slug", "type": "varchar(200)"},
    {"name": "title", "type": "varchar(300)"},
    {"name": "body", "type": "text"},
    {"name": "noindex", "type": "boolean"},
    {"name": "seo_title", "type": "varchar(300)"},
    {"name": "seo_desc", "type": "text"},
]}


def template():
    return SECTIONS


PUBLIC_TEMPLATE = "/legal/{slug}/"
PUBLIC_BINDINGS = {
    "title": {"selector": ".legal h1"},
    "body": {"selector": ".legal .legal-body"},
}

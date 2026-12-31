"""Site settings — a singleton of global, shared content. Edits here reach
every page's nav and footer chrome."""
from site_settings_template import SECTIONS

MODULE = "site_settings"
SINGLETON = True

ADMIN_FORM = [
    {"name": "brand_name", "label": "Brand name", "type": "text"},
    {"name": "contact_email", "label": "Contact email", "type": "text"},
    {"name": "contact_phone", "label": "Contact phone", "type": "text"},
    {"name": "address", "label": "Address", "type": "textarea"},
    {"name": "footer_tagline", "label": "Footer tagline", "type": "text"},
    {"name": "social_links", "label": "Social links", "type": "repeater"},
    {"name": "copyright_text", "label": "Copyright text", "type": "text"},
    {"name": "nav_settings", "label": "Navigation settings", "type": "repeater"},
]

DATABASE_TABLE = {"name": "site_settings", "columns": [
    {"name": "brand_name", "type": "varchar(300)"},
    {"name": "contact_email", "type": "varchar(300)"},
    {"name": "contact_phone", "type": "varchar(120)"},
    {"name": "address", "type": "text"},
    {"name": "footer_tagline", "type": "varchar(300)"},
    {"name": "social_links", "type": "json"},
    {"name": "copyright_text", "type": "varchar(500)"},
    {"name": "nav_settings", "type": "json"},
]}


def template():
    return SECTIONS


PUBLIC_TEMPLATE = None  # applied as shared chrome across all pages
PUBLIC_BINDINGS = {
    "brand_name": {"selector": ".nav-brand", "shared": True},
    "footer_tagline": {"selector": ".site-footer .tagline", "shared": True},
    "contact_email": {"selector": ".site-footer a.email", "shared": True},
    "contact_phone": {"selector": ".site-footer a.phone", "shared": True},
    "address": {"selector": ".site-footer .address", "shared": True},
    "social_links": {"selector": ".site-footer .social a", "shared": True},
    "copyright_text": {"selector": ".site-footer .copyright", "shared": True},
}

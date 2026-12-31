"""Service is a multi-page module: one row per service (CXO events,
conferences, incentives, …). New services are added in the admin and each
builds from this master template."""
from service_template import SECTIONS

MODULE = "service"
SINGLETON = False

ADMIN_FORM = [
    {"name": "slug", "label": "Slug", "type": "text"},
    {"name": "name", "label": "Service name", "type": "text"},
    {"name": "menu_label", "label": "Menu label", "type": "text"},
    {"name": "short_desc", "label": "Short description", "type": "textarea"},
    {"name": "full_desc", "label": "Full description", "type": "textarea"},
    {"name": "featured_image", "label": "Featured image", "type": "image"},
    {"name": "card_image", "label": "Card image", "type": "image"},
    {"name": "benefits", "label": "Benefits", "type": "repeater"},
    {"name": "included", "label": "What's included", "type": "repeater"},
    {"name": "process", "label": "Process steps", "type": "repeater"},
    {"name": "faqs", "label": "FAQs", "type": "repeater"},
    {"name": "seo_title", "label": "SEO title", "type": "text"},
    {"name": "seo_desc", "label": "SEO description", "type": "textarea"},
    {"name": "sort_order", "label": "Order", "type": "number"},
]

DATABASE_TABLE = {"name": "services", "columns": [
    {"name": "slug", "type": "varchar(200)"},
    {"name": "name", "type": "varchar(300)"},
    {"name": "menu_label", "type": "varchar(200)"},
    {"name": "short_desc", "type": "text"},
    {"name": "full_desc", "type": "text"},
    {"name": "featured_image", "type": "varchar(500)"},
    {"name": "card_image", "type": "varchar(500)"},
    {"name": "benefits", "type": "json"},
    {"name": "included", "type": "json"},
    {"name": "process", "type": "json"},
    {"name": "faqs", "type": "json"},
    {"name": "seo_title", "type": "varchar(300)"},
    {"name": "seo_desc", "type": "text"},
    {"name": "sort_order", "type": "integer"},
]}


def template():
    return SECTIONS


PUBLIC_TEMPLATE = "/services/{slug}/"
PUBLIC_BINDINGS = {
    "name": {"selector": ".service-hero h1"},
    "short_desc": {"selector": ".service-hero p.lede"},
    "featured_image": {"selector": ".service-hero img", "attr": "src"},
    "full_desc": {"selector": ".service-overview"},
    "benefits": {"selector": ".service-highlight"},
    "included": {"selector": ".service-included li"},
    "process": {"selector": ".service-step"},
}

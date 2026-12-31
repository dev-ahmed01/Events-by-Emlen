"""Home is a fixed public page: one row, defined by this function file.

The approved site design is preserved in do-not-touch/source/pages/static/;
this schema defines editable content but does not replace its approved renderer.
Editable fields are applied to the approved layout via PUBLIC_BINDINGS.
"""
from home_template import SECTIONS

MODULE = "home"
SINGLETON = True

ADMIN_FORM = [
    {"name": "hero_heading", "label": "Hero heading", "type": "text"},
    {"name": "hero_intro", "label": "Hero introduction", "type": "textarea"},
    {"name": "hero_pills", "label": "Hero pills", "type": "repeater"},
    {"name": "client_logos", "label": "Client logos", "type": "repeater"},
    {"name": "solutions_heading", "label": "Solutions heading", "type": "text"},
    {"name": "solutions", "label": "Solutions", "type": "repeater"},
    {"name": "presence_heading", "label": "Our presence heading", "type": "text"},
    {"name": "countries", "label": "Countries", "type": "repeater"},
    {"name": "approach_heading", "label": "Approach heading", "type": "text"},
    {"name": "approach_steps", "label": "Approach steps", "type": "repeater"},
    {"name": "benefits_heading", "label": "Benefits heading", "type": "text"},
    {"name": "benefits", "label": "Benefits", "type": "repeater"},
    {"name": "enquiry_heading", "label": "Enquiry heading", "type": "text"},
    {"name": "stats", "label": "Stats", "type": "repeater"},
    {"name": "faqs", "label": "FAQs", "type": "repeater"},
]

DATABASE_TABLE = {"name": "home_pages", "columns": [
    {"name": "hero_heading", "type": "varchar(300)"},
    {"name": "hero_intro", "type": "text"},
    {"name": "hero_pills", "type": "json"},
    {"name": "client_logos", "type": "json"},
    {"name": "solutions_heading", "type": "varchar(300)"},
    {"name": "solutions", "type": "json"},
    {"name": "presence_heading", "type": "varchar(300)"},
    {"name": "countries", "type": "json"},
    {"name": "approach_heading", "type": "varchar(300)"},
    {"name": "approach_steps", "type": "json"},
    {"name": "benefits_heading", "type": "varchar(300)"},
    {"name": "benefits", "type": "json"},
    {"name": "enquiry_heading", "type": "varchar(300)"},
    {"name": "stats", "type": "json"},
    {"name": "faqs", "type": "json"},
]}


def template():
    return SECTIONS


# Approved built site page used as the immutable visual base.
PUBLIC_TEMPLATE = "/"
PUBLIC_BINDINGS = {
    "hero_heading": {"selector": ".hero h1"},
    "hero_intro": {"selector": ".hero p.lede"},
    "hero_pills": {"selector": ".hero .pill"},
    "client_logos": {"selector": ".client-marquee .logo"},
    "solutions_heading": {"selector": "#solutions h2"},
    "solutions": {"selector": ".solution-card"},
    "presence_heading": {"selector": "#presence h2"},
    "countries": {"selector": ".presence-country"},
    "approach_heading": {"selector": "#approach h2"},
    "approach_steps": {"selector": ".approach-step"},
    "benefits_heading": {"selector": "#benefits h2"},
    "benefits": {"selector": ".benefit-card"},
    "enquiry_heading": {"selector": "#enquiry h2"},
    "stats": {"selector": ".enquiry-stat"},
    "faqs": {"selector": ".faq-item"},
}

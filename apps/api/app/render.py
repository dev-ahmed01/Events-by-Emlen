"""Render a page live from its database row + the module's section plan.

This is a minimal semantic renderer that proves the live-DB pipeline end to
end: section composition comes from the module's template(), content comes from
the database row. The approved visual design is layered on in the design-port
phase (do-not-touch/source/); the data flow does not change when it is.
"""
from html import escape

from .config import BRAND, ROBOTS, SITE_URL
from .manifest import get_module
from . import content as content_read


def _nav(settings: dict | None) -> str:
    brand = escape((settings or {}).get("brand_name") or BRAND)
    return (f'<header class="nav-brand"><a href="/">{brand}</a>'
            '<nav><a href="/services/">Services</a> <a href="/about/">About</a> '
            '<a href="/contact/">Contact</a></nav></header>')


def _footer(settings: dict | None) -> str:
    s = settings or {}
    tagline = escape(s.get("footer_tagline") or "Your outsourced partner for business events.")
    copyright_text = escape(s.get("copyright_text") or f"Copyright © {BRAND}")
    return (f'<footer class="site-footer"><p class="tagline">{tagline}</p>'
            f'<p class="copyright">{copyright_text}</p></footer>')


def _value(v) -> str:
    if v is None:
        return ""
    if isinstance(v, list):
        items = "".join(f"<li>{escape(str(i))}</li>" for i in v)
        return f"<ul>{items}</ul>"
    if isinstance(v, dict):
        return "".join(f"<p><strong>{escape(str(k))}:</strong> {escape(str(val))}</p>"
                       for k, val in v.items())
    return f"<p>{escape(str(v))}</p>"


def _section(sec: dict, row: dict) -> str:
    if sec.get("chrome"):
        return ""  # chrome handled separately
    name = sec.get("section", "section")
    body = "".join(_value(row.get(field)) for field in sec.get("content", []))
    return f'<section id="{escape(name)}" class="sec-{escape(name)}">{body}</section>'


def page(module_name: str, row: dict) -> str:
    module = get_module(module_name)
    settings = content_read.singleton("site_settings")
    sections = module["sections"] if module else []
    title = escape(str(row.get("name") or row.get("hero_heading")
                       or row.get("title") or row.get("heading") or BRAND))
    body = "".join(_section(s, row) for s in sections)
    return (
        "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"
        f"<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
        f"<meta name=\"robots\" content=\"{escape(ROBOTS)}\">"
        f"<link rel=\"canonical\" href=\"{escape(SITE_URL)}\">"
        f"<title>{title} — {escape(BRAND)}</title></head><body>"
        f"{_nav(settings)}<main>{body}</main>{_footer(settings)}"
        "</body></html>"
    )


def not_found() -> str:
    return ("<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\">"
            f"<title>Not found — {escape(BRAND)}</title></head><body>"
            "<main><h1>Page not found</h1></main></body></html>")

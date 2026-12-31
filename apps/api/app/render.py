"""Render a page live from the approved design master + its database row.

The approved design is captured as static masters in
do-not-touch/source/pages/ (real markup + compiled CSS, hydration stripped).
For each request the server loads the matching master and injects the module's
editable fields from the database, so the page keeps its design while its
content comes from Postgres. Routes/slugs without a master (e.g. a brand-new
row added in 1Panel) fall back to a minimal semantic render.
"""
from html import escape
from pathlib import Path

from bs4 import BeautifulSoup

from .config import BRAND, ROBOTS, SITE_URL
from .manifest import get_module
from . import content as content_read

PAGES = Path(__file__).resolve().parents[3] / "do-not-touch" / "source" / "pages"

# Where each module's master lives (singletons: fixed; multi: by slug).
_SINGLETON_MASTER = {
    "home": PAGES / "static" / "home" / "index.html",
    "about": PAGES / "static" / "about" / "index.html",
    "enquiry": PAGES / "static" / "enquiry" / "index.html",
}
_MULTI_MASTER_DIR = {
    "service": PAGES / "dynamic" / "service",
    "legal": PAGES / "static" / "legal",
}
# The field whose value is the page's main heading (first <h1>).
_HEADLINE_FIELD = {
    "home": "hero_heading", "about": "hero_heading", "enquiry": "heading",
    "service": "name", "legal": "title", "event": "name",
}


def master_path(module: str, slug: str | None) -> Path | None:
    if slug is None:
        p = _SINGLETON_MASTER.get(module)
    else:
        base = _MULTI_MASTER_DIR.get(module)
        p = base / slug / "index.html" if base else None
    return p if (p and p.exists()) else None


def _inject(html: str, module: str, row: dict) -> str:
    """Layer the database content onto the approved master. Conservative: only
    well-defined fields are injected so the design is never damaged."""
    soup = BeautifulSoup(html, "lxml")

    headline = _HEADLINE_FIELD.get(module)
    if headline and row.get(headline):
        h1 = soup.find("h1")
        if h1:
            h1.clear()
            h1.append(str(row[headline]))

    return str(soup)


def from_master(path: Path, module: str, row: dict) -> str:
    return _inject(path.read_text(encoding="utf-8"), module, row)


# ------------------------------------------------------- minimal fallback render
def _nav(settings):
    brand = escape((settings or {}).get("brand_name") or BRAND)
    return (f'<header class="nav-brand"><a href="/">{brand}</a>'
            '<nav><a href="/services/">Services</a> <a href="/about/">About</a> '
            '<a href="/contact/">Contact</a></nav></header>')


def _footer(settings):
    s = settings or {}
    tagline = escape(s.get("footer_tagline") or "Your outsourced partner for business events.")
    return f'<footer class="site-footer"><p class="tagline">{tagline}</p></footer>'


def _value(v):
    if v is None:
        return ""
    if isinstance(v, list):
        return "<ul>" + "".join(f"<li>{escape(str(i))}</li>" for i in v) + "</ul>"
    if isinstance(v, dict):
        return "".join(f"<p><strong>{escape(str(k))}:</strong> {escape(str(val))}</p>"
                       for k, val in v.items())
    return f"<p>{escape(str(v))}</p>"


def basic_page(module_name: str, row: dict) -> str:
    module = get_module(module_name)
    settings = content_read.singleton("site_settings")
    sections = module["sections"] if module else []
    title = escape(str(row.get("name") or row.get("hero_heading")
                       or row.get("title") or row.get("heading") or BRAND))
    body = ""
    for sec in sections:
        if sec.get("chrome"):
            continue
        name = sec.get("section", "section")
        inner = "".join(_value(row.get(f)) for f in sec.get("content", []))
        body += f'<section id="{escape(name)}" class="sec-{escape(name)}">{inner}</section>'
    return (
        '<!doctype html><html lang="en"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width, initial-scale=1">'
        f'<meta name="robots" content="{escape(ROBOTS)}">'
        f'<link rel="canonical" href="{escape(SITE_URL)}">'
        f"<title>{title} — {escape(BRAND)}</title></head><body>"
        f"{_nav(settings)}<main>{body}</main>{_footer(settings)}</body></html>"
    )


def not_found() -> str:
    return ('<!doctype html><html lang="en"><head><meta charset="utf-8">'
            f"<title>Not found — {escape(BRAND)}</title></head><body>"
            "<main><h1>Page not found</h1></main></body></html>")

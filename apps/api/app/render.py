"""Render a page live from the approved design master + its database row.

The approved design is captured as static masters in
do-not-touch/source/pages/ (real markup + compiled CSS, hydration stripped).
For each request the server loads the matching master and injects the module's
editable fields from the database, so the page keeps its design while its
content comes from Postgres. Routes/slugs without a master (e.g. a brand-new
row added in 1Panel) fall back to a minimal semantic render.
"""
import json
from html import escape
from pathlib import Path

from .config import BRAND, ROBOTS, SITE_URL
from .manifest import get_module
from . import content as content_read

PAGES = Path(__file__).resolve().parents[3] / "do-not-touch" / "source" / "pages"

# Columns that are never page content.
_META_COLS = {"id", "singleton", "slug", "created_at", "updated_at"}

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


# Client-side hook: applies DB content to [data-ebe] elements AFTER React
# hydrates, so the design's interactions keep working and React does not fight
# the override (static sections do not re-render once hydrated).
_LIVE_JS = """
(function(){
  var C=window.__EBE__||{};
  function one(el,v){
    var attr=el.getAttribute('data-ebe-attr');
    if(attr){el.setAttribute(attr,v);return;}
    if(typeof v==='object'){return;}
    if(el.hasAttribute('data-ebe-html')){ if(el.innerHTML!==String(v)) el.innerHTML=v; return; }
    if(el.textContent!==String(v)) el.textContent=v;
  }
  function apply(){
    document.querySelectorAll('[data-ebe]').forEach(function(el){
      var k=el.getAttribute('data-ebe');
      if(C[k]!=null) one(el,C[k]);
    });
  }
  // Apply only AFTER React has hydrated, so the server HTML (design defaults)
  // hydrates cleanly first and an override that differs from the master never
  // races the hydration commit (which would throw React #418). We wait for the
  // browser to go idle after load (requestIdleCallback lands past hydration),
  // then re-apply a couple of times to catch any late re-render.
  function go(){ apply(); setTimeout(apply,600); setTimeout(apply,1600); }
  function run(){
    if('requestIdleCallback' in window) requestIdleCallback(go,{timeout:1500});
    else setTimeout(go,800);
  }
  if(document.readyState==='complete') run();
  else window.addEventListener('load',run);
})();
"""


def static_master(name: str) -> Path | None:
    """A listing/index master that is served as-is (no single DB row)."""
    p = PAGES / "static" / name / "index.html"
    return p if p.exists() else None


def from_static(path: Path) -> str:
    """Serve a listing/index master unchanged, with the global site_settings
    fields in the payload so the shared footer/nav stay editable here too."""
    data = {}
    try:
        site = content_read.singleton("site_settings") or {}
        data.update(_row_fields("site_settings", site))
    except Exception:
        pass
    return _inject(path.read_text(encoding="utf-8"), json.dumps(data, default=str))


def _row_fields(module: str, row: dict) -> dict:
    """Keep only a module's own content columns, dropping meta columns and nulls
    (a null field means 'show the design default')."""
    module_def = get_module(module)
    cols = {c["name"] for c in module_def["columns"]} if module_def else set(row.keys())
    return {k: v for k, v in (row or {}).items()
            if k in cols and k not in _META_COLS and v is not None}


def _payload(module: str, row: dict) -> str:
    """Build the __EBE__ payload: the page module's fields plus the global
    site_settings fields (footer, contact, brand), so shared elements are
    editable on every page. Page fields win on any key clash."""
    data = {}
    try:
        site = content_read.singleton("site_settings") or {}
        data.update(_row_fields("site_settings", site))
    except Exception:
        pass
    data.update(_row_fields(module, row or {}))
    return json.dumps(data, default=str)


def _script(payload: str) -> str:
    return f'<script id="ebe-live">window.__EBE__={payload};{_LIVE_JS}</script>'


def _inject(html: str, payload: str) -> str:
    script = _script(payload)
    marker = "</body>"
    return html.replace(marker, script + marker, 1) if marker in html else html + script


def from_master(path: Path, module: str, row: dict) -> str:
    """Serve the approved master unchanged (so hydration matches) and append a
    small script that layers the DB content on after hydration."""
    return _inject(path.read_text(encoding="utf-8"), _payload(module, row or {}))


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

"""Events by Emlen — thin live server.

Holds a direct connection to the 1Panel-managed Postgres and serves every page
from the approved design master with the database content layered on. No CMS,
no build step: edit a row in 1Panel and the change shows on the next load.
"""
import secrets
import urllib.parse
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse, Response
from fastapi.staticfiles import StaticFiles

from . import content as content_read
from . import db, render
from .config import BRAND
from .manifest import manifest

REPO = Path(__file__).resolve().parents[3]
PUBLIC = REPO / "public"
WEBROOT = REPO / "apps" / "api" / "webroot"


@asynccontextmanager
async def lifespan(_: FastAPI):
    db.open_pool()
    yield
    db.close_pool()


app = FastAPI(title=f"{BRAND} — thin server", lifespan=lifespan)


@app.middleware("http")
async def _rsc_prefetch(request: Request, call_next):
    # Next's <Link> prefetches the React-Flight payload of each route
    # (…?_rsc=…). The thin server has no RSC endpoint, so answer 204: Next then
    # falls back to a normal full-page navigation, which we serve as a master.
    if "_rsc" in request.query_params or request.headers.get("rsc") == "1":
        return Response(status_code=204)
    return await call_next(request)


# --------------------------------------------------------------- static assets
# Compiled CSS/fonts/media captured from the approved build (served from the
# webroot, since Next reserves /_next inside public/).
if (WEBROOT / "_next" / "static").exists():
    app.mount("/_next/static", StaticFiles(directory=WEBROOT / "_next" / "static"), name="next-static")
if (PUBLIC / "images").exists():
    app.mount("/images", StaticFiles(directory=PUBLIC / "images"), name="images")


@app.get("/_next/image", include_in_schema=False)
def next_image(url: str, w: int = 0, q: int = 0):
    """Passthrough for next/image URLs: serve the original file from public/
    (no on-the-fly optimisation; the originals are already web-sized)."""
    rel = urllib.parse.unquote(url).lstrip("/")
    target = (PUBLIC / rel).resolve()
    if not str(target).startswith(str(PUBLIC.resolve())) or not target.is_file():
        return JSONResponse({"detail": "not found"}, status_code=404)
    return FileResponse(target)


# ----------------------------------------------------------- health + contract
@app.get("/api/health", include_in_schema=False)
def health():
    return {"status": "ok", "db": db.ping()}


@app.get("/api/modules", include_in_schema=False)
def modules():
    return manifest()


@app.get("/api/content/{module}", include_in_schema=False)
def content_singleton(module: str):
    return content_read.singleton(module) or JSONResponse({"detail": "no content"}, status_code=404)


@app.get("/api/content/{module}/{slug}", include_in_schema=False)
def content_item(module: str, slug: str):
    return content_read.by_slug(module, slug) or JSONResponse({"detail": "not found"}, status_code=404)


# --------------------------------------------------------------- lead capture
@app.post("/api/public/enquiries", include_in_schema=False)
async def create_enquiry(request: Request):
    data = await request.json()
    ref = "ENQ-" + secrets.token_hex(4).upper()
    db.fetch_one(
        "INSERT INTO enquiries (reference, name, company, work_email, phone, "
        "event_type, message, source_page, service_slug) "
        "VALUES (%s,%s,%s,%s,%s,%s,%s,%s,%s) RETURNING reference",
        (ref, data.get("name", ""), data.get("company"), data.get("workEmail", ""),
         data.get("phone"), data.get("eventType"), data.get("description", ""),
         data.get("sourcePage"), data.get("serviceSlug")),
    )
    return {"ok": True, "reference": ref}


# ----------------------------------------------------------------- live pages
def _singleton(module: str) -> Response:
    row = content_read.singleton(module) or {}
    path = render.master_path(module, None)
    if path:
        return HTMLResponse(render.from_master(path, module, row))
    if not row:
        return HTMLResponse(render.not_found(), status_code=404)
    return HTMLResponse(render.basic_page(module, row))


def _item(module: str, slug: str) -> Response:
    row = content_read.by_slug(module, slug)
    path = render.master_path(module, slug)
    if path:
        return HTMLResponse(render.from_master(path, module, row or {}))
    if not row:
        return HTMLResponse(render.not_found(), status_code=404)
    return HTMLResponse(render.basic_page(module, row))


@app.get("/", response_class=HTMLResponse)
def home():
    return _singleton("home")


@app.get("/about/", response_class=HTMLResponse)
def about():
    return _singleton("about")


@app.get("/contact/", response_class=HTMLResponse)
def contact():
    return _singleton("enquiry")


@app.get("/services/", response_class=HTMLResponse)
def services_index():
    path = render.static_master("services-index")
    if path:
        return HTMLResponse(render.from_static(path))
    return HTMLResponse(render.not_found(), status_code=404)


@app.get("/upcoming-events/", response_class=HTMLResponse)
def upcoming_index():
    path = render.static_master("upcoming")
    if path:
        return HTMLResponse(render.from_static(path))
    return HTMLResponse(render.not_found(), status_code=404)


@app.get("/services/{slug}/", response_class=HTMLResponse)
def service(slug: str):
    return _item("service", slug)


@app.get("/legal/{slug}/", response_class=HTMLResponse)
def legal(slug: str):
    return _item("legal", slug)


@app.get("/upcoming-events/{slug}/", response_class=HTMLResponse)
def event(slug: str):
    return _item("event", slug)

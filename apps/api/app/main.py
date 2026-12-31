"""Events by Emlen — thin live server.

Holds a direct connection to the 1Panel-managed Postgres and renders every
page from the database on request. No CMS, no build step: edit a row in
1Panel's database UI and the change shows on the next page load.
"""
from contextlib import asynccontextmanager

from fastapi import FastAPI, Response
from fastapi.responses import HTMLResponse, JSONResponse

from . import content as content_read
from . import db, render
from .config import BRAND
from .manifest import manifest


@asynccontextmanager
async def lifespan(_: FastAPI):
    db.open_pool()
    yield
    db.close_pool()


app = FastAPI(title=f"{BRAND} — thin server", lifespan=lifespan)


# ---------------------------------------------------------------- health + contract
@app.get("/api/health", include_in_schema=False)
def health():
    return {"status": "ok", "db": db.ping()}


@app.get("/api/modules", include_in_schema=False)
def modules():
    return manifest()


# ------------------------------------------------------------------- content as JSON
@app.get("/api/content/{module}", include_in_schema=False)
def content_singleton(module: str):
    row = content_read.singleton(module)
    return row or JSONResponse({"detail": "no content"}, status_code=404)


@app.get("/api/content/{module}/{slug}", include_in_schema=False)
def content_item(module: str, slug: str):
    row = content_read.by_slug(module, slug)
    return row or JSONResponse({"detail": "not found"}, status_code=404)


# ----------------------------------------------------------------------- live pages
def _render_singleton(module: str) -> Response:
    row = content_read.singleton(module)
    if not row:
        return HTMLResponse(render.not_found(), status_code=404)
    return HTMLResponse(render.page(module, row))


def _render_item(module: str, slug: str) -> Response:
    row = content_read.by_slug(module, slug)
    if not row:
        return HTMLResponse(render.not_found(), status_code=404)
    return HTMLResponse(render.page(module, row))


@app.get("/", response_class=HTMLResponse)
def home():
    return _render_singleton("home")


@app.get("/about/", response_class=HTMLResponse)
def about():
    return _render_singleton("about")


@app.get("/contact/", response_class=HTMLResponse)
def contact():
    return _render_singleton("enquiry")


@app.get("/services/{slug}/", response_class=HTMLResponse)
def service(slug: str):
    return _render_item("service", slug)


@app.get("/legal/{slug}/", response_class=HTMLResponse)
def legal(slug: str):
    return _render_item("legal", slug)


@app.get("/upcoming-events/{slug}/", response_class=HTMLResponse)
def event(slug: str):
    return _render_item("event", slug)

#!/usr/bin/env python3
"""Capture the approved design as static page masters.

Runs against the Next.js app (next start) and saves each route's rendered HTML
into do-not-touch/source/pages/, keeping the compiled CSS and real markup but
stripping React hydration so the thin server's DB content is not overwritten.
Also copies the compiled assets (.next/static) into public/_next/static so the
masters are self-contained when served by apps/api.

    EMLEN_CAPTURE_BASE=http://127.0.0.1:8810 python3 tools/capture_design.py

This is a dev tool. Re-run it whenever the approved design changes.
"""
import os
import shutil
import urllib.request
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
SRC_PAGES = ROOT / "do-not-touch" / "source" / "pages"
PUBLIC = ROOT / "public"
BASE = os.environ.get("EMLEN_CAPTURE_BASE", "http://127.0.0.1:8810")

SERVICES = ["cxo-meetups", "business-networking", "business-launch",
            "international-tours-delegations", "award-shows", "venue-hotel-booking"]
LEGAL = ["privacy-policy", "terms-of-use", "cookie-policy",
         "event-services-policy", "payments-and-cancellations", "accessibility-statement"]

# (master path under source/pages, URL)
ROUTES = [
    ("static/home/index.html", "/"),
    ("static/about/index.html", "/about/"),
    ("static/enquiry/index.html", "/contact/"),
    ("static/services-index/index.html", "/services/"),
    ("static/upcoming/index.html", "/upcoming-events/"),
]
ROUTES += [(f"dynamic/service/{s}/index.html", f"/services/{s}/") for s in SERVICES]
ROUTES += [(f"static/legal/{s}/index.html", f"/legal/{s}/") for s in LEGAL]


def fetch(url: str) -> str:
    with urllib.request.urlopen(BASE + url, timeout=30) as r:
        return r.read().decode("utf-8")


def to_master(html: str) -> str:
    """Strip JS (hydration + flight payload), keep CSS, fonts and JSON-LD."""
    soup = BeautifulSoup(html, "lxml")
    for tag in soup.find_all("script"):
        if tag.get("type") == "application/ld+json":
            continue
        tag.decompose()
    # Preload hints for the stripped chunks are now dead weight.
    for tag in soup.find_all("link", rel=lambda v: v and "preload" in v):
        if (tag.get("as") == "script") or ("/chunks/" in (tag.get("href") or "")):
            tag.decompose()
    return str(soup)


def main():
    built = 0
    for rel, url in ROUTES:
        try:
            html = fetch(url)
        except Exception as e:  # a route may not exist; report and continue
            print(f"  [skip]  {url} -- {e}")
            continue
        dest = SRC_PAGES / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        dest.write_text(to_master(html), encoding="utf-8")
        built += 1
        print(f"  [master] {rel}")

    # Self-contained assets for the thin server.
    static_src = ROOT / ".next" / "static"
    static_dst = PUBLIC / "_next" / "static"
    if static_src.exists():
        if static_dst.exists():
            shutil.rmtree(static_dst)
        shutil.copytree(static_src, static_dst)
        print(f"  [assets] copied .next/static -> public/_next/static")
    else:
        print("  [warn] .next/static not found — run `npm run build` first")

    print(f"Done. {built} masters captured.")


if __name__ == "__main__":
    main()

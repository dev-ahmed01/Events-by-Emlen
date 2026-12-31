#!/usr/bin/env python3
"""Compose the Events by Emlen static site from page masters and shared
components.

    python3 tools/build.py      -> reads do-not-touch/source, writes EMLEN_OUT (default public/)

This is the WE-style pipeline skeleton. It resolves the page registry and the
CMS module manifest, then copies each page master found in the source tree into
the output catalog. The richer composition (asset extraction, shared GSAP,
head rewriting, nav/footer wiring, form unification) is ported in later phases;
each step below is a named, reproducible stage so the build fails loudly rather
than silently when a page master is missing.
"""
import json
import os
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]          # repo root
SRC = Path(os.environ.get("EMLEN_SRC", ROOT / "do-not-touch" / "source"))
OUT = Path(os.environ.get("EMLEN_OUT", ROOT / "public"))
DB = SRC / "database"
MANIFEST = ROOT / "function" / "modules.manifest.json"
SITE_URL = os.environ.get("EMLEN_SITE_URL", "https://eventsbyemlen.com")


def load_registry():
    return json.loads((DB / "pages.json").read_text(encoding="utf-8"))["pages"]


def load_manifest():
    if not MANIFEST.exists():
        raise SystemExit(
            "modules.manifest.json missing — run: python3 function/_system/export_manifest.py"
        )
    return json.loads(MANIFEST.read_text(encoding="utf-8"))


def copy_master(page):
    """Copy a page master's index.html from source into the output catalog.
    Returns (built, reason)."""
    master = SRC / page["source"] / "index.html"
    if not master.exists():
        return False, f"no master at {page['source']}/index.html (design not yet ported)"
    route = page["route"].strip("/") or "pages/home"
    dest_dir = OUT / route
    dest_dir.mkdir(parents=True, exist_ok=True)
    shutil.copy2(master, dest_dir / "index.html")
    return True, str(dest_dir.relative_to(OUT))


def main():
    manifest = load_manifest()
    registry = load_registry()
    print(f"Events by Emlen build — site={SITE_URL}")
    print(f"  source : {SRC}")
    print(f"  output : {OUT}")
    print(f"  modules: {len(manifest['modules'])} in manifest")
    OUT.mkdir(parents=True, exist_ok=True)

    built, pending = 0, []
    for page in registry:
        ok, reason = copy_master(page)
        if ok:
            built += 1
            print(f"  [built]   {page['key']:10} -> /{reason}/")
        else:
            pending.append((page["key"], reason))

    for key, reason in pending:
        print(f"  [pending] {key:10} -- {reason}")

    print(f"Done. {built} page(s) built, {len(pending)} awaiting design port.")
    if built == 0:
        print("No page masters found yet. Port the design into "
              "do-not-touch/source/pages/ (migration phase 5).")


if __name__ == "__main__":
    main()

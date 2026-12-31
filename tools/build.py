#!/usr/bin/env python3
"""Stable build command used locally, in CI and on the host.

    python3 tools/build.py      -> reads do-not-touch/source, writes public/

Mirrors the Workspace by Emlen build entry point. The engine lives in
do-not-touch/engine/; this is only the stable entry point.
"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "do-not-touch" / "engine"))
from site_builder.pipeline import main

if __name__ == "__main__":
    main()

"""Load the CMS module manifest — the contract that maps each route to its
database table, columns and section composition."""
import json
from functools import lru_cache
from pathlib import Path

# function/modules.manifest.json lives at the repo root.
MANIFEST_PATH = Path(__file__).resolve().parents[3] / "function" / "modules.manifest.json"


@lru_cache(maxsize=1)
def manifest() -> dict:
    return json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))


@lru_cache(maxsize=1)
def modules_by_name() -> dict:
    return {m["name"]: m for m in manifest()["modules"]}


def get_module(name: str) -> dict | None:
    return modules_by_name().get(name)

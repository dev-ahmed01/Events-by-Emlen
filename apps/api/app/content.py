"""Read a module's editable content straight from its database table.

Table names come from the trusted CMS manifest (not user input), so they are
safe to interpolate; row values are always passed as query parameters.
"""
from . import db
from .manifest import get_module


class ModuleNotFound(Exception):
    pass


def _table(module_name: str) -> tuple[dict, str]:
    module = get_module(module_name)
    if not module:
        raise ModuleNotFound(module_name)
    return module, module["table"]


def singleton(module_name: str) -> dict | None:
    """The single editable row for a singleton page (home, about, …)."""
    _, table = _table(module_name)
    return db.fetch_one(f"SELECT * FROM {table} LIMIT 1")


def by_slug(module_name: str, slug: str) -> dict | None:
    """One row of a multi-page module (a service, legal page or event)."""
    _, table = _table(module_name)
    return db.fetch_one(f"SELECT * FROM {table} WHERE slug = %s", (slug,))


def listing(module_name: str, published_only: bool = False) -> list[dict]:
    """Every row of a multi-page module, ordered sensibly."""
    module, table = _table(module_name)
    cols = {c["name"] for c in module["columns"]}
    order = "sort_order NULLS LAST, name" if "sort_order" in cols else "created_at"
    where = " WHERE published = true" if published_only and "published" in cols else ""
    return db.fetch_all(f"SELECT * FROM {table}{where} ORDER BY {order}")

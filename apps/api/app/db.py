"""The direct live connection to Postgres.

A small psycopg connection pool is opened at startup and reused for every
request. There is no ORM and no CMS in between: the server reads the content
tables straight from the database that 1Panel manages, so a row edited in
1Panel is reflected on the next page load.
"""
from psycopg_pool import ConnectionPool
from psycopg.rows import dict_row

from .config import DATABASE_URL

_pool: ConnectionPool | None = None


def open_pool() -> ConnectionPool:
    global _pool
    if _pool is None:
        _pool = ConnectionPool(DATABASE_URL, min_size=1, max_size=8, open=True,
                               kwargs={"row_factory": dict_row})
    return _pool


def close_pool() -> None:
    global _pool
    if _pool is not None:
        _pool.close()
        _pool = None


def fetch_one(sql: str, params: tuple = ()) -> dict | None:
    with open_pool().connection() as conn:
        cur = conn.execute(sql, params)
        return cur.fetchone()


def fetch_all(sql: str, params: tuple = ()) -> list[dict]:
    with open_pool().connection() as conn:
        cur = conn.execute(sql, params)
        return cur.fetchall()


def ping() -> bool:
    try:
        return fetch_one("SELECT 1 AS ok") == {"ok": 1}
    except Exception:
        return False

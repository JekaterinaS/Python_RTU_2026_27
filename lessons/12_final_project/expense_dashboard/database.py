"""V3 — datubāze. Importēšana ir atsevišķa, tīmekļa skats tikai lasa."""
from contextlib import closing
from pathlib import Path
import sqlite3

def import_expenses(path, records):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("""CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY, date TEXT NOT NULL, category TEXT NOT NULL,
            description TEXT NOT NULL, amount_cents INTEGER NOT NULL CHECK(amount_cents >= 0))""")
        db.execute("DELETE FROM expenses")
        db.executemany("INSERT INTO expenses(date, category, description, amount_cents) VALUES(?, ?, ?, ?)",
                       [(r["date"], r["category"], r["description"], r["amount_cents"]) for r in records])

def query_summary(path, category=None):
    """Atver esošu DB tikai lasīšanai, lieto parametrus."""
    uri = Path(path).resolve().as_uri() + "?mode=ro"
    sql = "SELECT category, SUM(amount_cents) AS amount_cents, COUNT(*) AS count FROM expenses"
    params = ()
    if category is not None:
        sql += " WHERE category = ?"
        params = (category,)
    sql += " GROUP BY category ORDER BY category"
    with closing(sqlite3.connect(uri, uri=True)) as db:
        db.row_factory = sqlite3.Row
        return [dict(row) for row in db.execute(sql, params)]


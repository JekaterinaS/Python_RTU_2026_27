"""Atsevišķa Lesson 11 datubāze; Lesson 10 datubāzi nemaina."""
from contextlib import closing
import json
from pathlib import Path
import sqlite3

SAMPLE = Path(__file__).resolve().parents[3] / "datasets" / "api_todos_sample.json"

def initialize(path):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("""CREATE TABLE IF NOT EXISTS tasks (
            id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL,
            title TEXT NOT NULL CHECK(length(trim(title)) > 0),
            completed INTEGER NOT NULL CHECK(completed IN (0,1)))""")
        sample = json.loads(SAMPLE.read_text(encoding="utf-8"))
        db.executemany("""INSERT INTO tasks VALUES (?, ?, ?, ?)
            ON CONFLICT(id) DO NOTHING""",
            [(t["id"], t["userId"], t["title"], int(t["completed"])) for t in sample])

def list_tasks(path, completed=None):
    with closing(sqlite3.connect(path)) as db:
        db.row_factory = sqlite3.Row
        if completed is None:
            rows = db.execute("SELECT * FROM tasks ORDER BY id").fetchall()
        else:
            rows = db.execute("SELECT * FROM tasks WHERE completed=? ORDER BY id", (completed,)).fetchall()
    return [dict(id=row["id"], userId=row["user_id"], title=row["title"],
                 completed=bool(row["completed"])) for row in rows]

from live_db import open_demo

ROWS = [
    (1, 1, "Read API docs", 0),
    (2, 1, "Install requests", 1),
    (3, 1, "Save JSON", 1),
    (4, 2, "Check status", 0),
    (5, 2, "Write a function", 1),
]
with open_demo() as db:
    with db:
        db.executemany("INSERT INTO tasks VALUES (?, ?, ?, ?) ON CONFLICT(id) DO NOTHING", ROWS)
    print(db.execute("SELECT * FROM tasks ORDER BY id").fetchall())

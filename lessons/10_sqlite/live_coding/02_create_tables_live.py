from live_db import open_demo

with open_demo() as db:
    db.execute("""CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL,
    title TEXT NOT NULL CHECK(length(trim(title)) > 0),
    completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0, 1))
)""")
    db.commit()
    print(db.execute("PRAGMA table_info(tasks)").fetchall())

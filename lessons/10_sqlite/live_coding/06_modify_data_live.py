from live_db import open_demo

with open_demo() as db:
    print("Pirms:", db.execute("SELECT * FROM tasks WHERE id = ?", (4,)).fetchone())
    with db:
        db.execute("UPDATE tasks SET completed = 1 WHERE id = ?", (4,))
        row_id = db.execute("INSERT INTO tasks(user_id, title) VALUES (?, ?)", (1, "O'Connor")).lastrowid
        print("Dzēšam tikai jauno ierakstu:", row_id)
        db.execute("DELETE FROM tasks WHERE id = ?", (row_id,))
    print("Pēc:", db.execute("SELECT * FROM tasks WHERE id = ?", (4,)).fetchone())

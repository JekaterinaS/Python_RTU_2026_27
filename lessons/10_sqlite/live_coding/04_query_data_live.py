from live_db import open_demo

with open_demo() as db:
    cursor = db.cursor()
    cursor.execute("SELECT id, title FROM tasks ORDER BY id")
    print("Pirmais:", cursor.fetchone())
    print("Atlikušie:", cursor.fetchall())
    for row in db.execute("SELECT id, title FROM tasks WHERE completed = ? ORDER BY id", (0,)):
        print(row)

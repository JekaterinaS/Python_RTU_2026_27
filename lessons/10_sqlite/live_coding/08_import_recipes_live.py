import csv
from live_db import open_demo, RECIPE_CSV

with RECIPE_CSV.open(encoding="utf-8", newline="") as file:
    rows = [(int(r["id"]), r["name"], r["cuisine"], int(r["prep_minutes"]),
             int(r["cook_minutes"]), float(r["rating"])) for r in csv.DictReader(file)]
with open_demo() as db:
    with db:
        db.execute("""CREATE TABLE IF NOT EXISTS recipes(
            id INTEGER PRIMARY KEY, name TEXT NOT NULL, cuisine TEXT NOT NULL,
            prep_minutes INTEGER NOT NULL, cook_minutes INTEGER NOT NULL,
            rating REAL NOT NULL CHECK(rating BETWEEN 0 AND 5)
        )""")
        db.executemany("INSERT INTO recipes VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO NOTHING", rows)
    print("Receptes:", db.execute("SELECT COUNT(*) FROM recipes").fetchone())

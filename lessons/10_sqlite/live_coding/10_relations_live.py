"""Atsevišķa neliela relāciju demonstrācija atmiņā."""
import sqlite3
from contextlib import closing

with closing(sqlite3.connect(":memory:")) as db:
    db.execute("PRAGMA foreign_keys = ON")
    db.executescript("""CREATE TABLE recipes(id INTEGER PRIMARY KEY, name TEXT);
    CREATE TABLE ingredients(id INTEGER PRIMARY KEY, name TEXT);
    CREATE TABLE recipe_ingredients(recipe_id INTEGER REFERENCES recipes(id),
        ingredient_id INTEGER REFERENCES ingredients(id),
        PRIMARY KEY(recipe_id, ingredient_id));""")
    db.executemany("INSERT INTO recipes VALUES (?, ?)", [(1, "Pankūkas"), (2, "Omlete"), (3, "Tēja")])
    db.executemany("INSERT INTO ingredients VALUES (?, ?)", [(1, "Ola"), (2, "Milti")])
    db.executemany("INSERT INTO recipe_ingredients VALUES (?, ?)", [(1, 1), (1, 2), (2, 1)])
    print(db.execute("""SELECT r.name, i.name FROM recipes r
        LEFT JOIN recipe_ingredients ri ON r.id=ri.recipe_id
        LEFT JOIN ingredients i ON i.id=ri.ingredient_id
        ORDER BY r.id, i.id""").fetchall())

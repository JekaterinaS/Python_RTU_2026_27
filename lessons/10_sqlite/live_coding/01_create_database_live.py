"""Izveido apskatāmu failu; --reset dzēš tikai divas mācību tabulas."""
import argparse
import sqlite3
from contextlib import closing
from live_db import APP_ID, DB_PATH, open_demo

parser = argparse.ArgumentParser()
parser.add_argument("--reset", action="store_true")
args = parser.parse_args()
DB_PATH.parent.mkdir(parents=True, exist_ok=True)
if not DB_PATH.exists():
    with DB_PATH.open("xb"):
        pass
    with closing(sqlite3.connect(DB_PATH)) as db:
        db.execute(f"PRAGMA application_id = {APP_ID}")
        db.commit()
with open_demo() as db:
    if args.reset:
        with db:
            db.execute("DROP TABLE IF EXISTS tasks")
            db.execute("DROP TABLE IF EXISTS recipes")
    print("Datubāze:", DB_PATH.resolve())
    print(db.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall())

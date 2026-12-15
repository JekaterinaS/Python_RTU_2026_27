"""Kopīgs drošs faila ceļš tikai secīgajai demonstrācijai."""
import sqlite3
from pathlib import Path
from contextlib import contextmanager, closing

DB_PATH = Path("output/lesson10_live/tasks.db")
APP_ID = 0x4C313030
RECIPE_CSV = Path(__file__).resolve().parents[2] / "09_rest_apis" / "recipes.csv"

@contextmanager
def open_demo():
    if not DB_PATH.is_file() or DB_PATH.is_symlink():
        raise SystemExit("Vispirms palaid 01_create_database_live.py")
    with closing(sqlite3.connect(DB_PATH)) as db:
        if db.execute("PRAGMA application_id").fetchone() != (APP_ID,):
            raise SystemExit("Šis nav 10. nodarbības demonstrācijas fails.")
        db.execute("PRAGMA foreign_keys = ON")
        yield db

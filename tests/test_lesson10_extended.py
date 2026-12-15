"""Paplašinātā ceļa integrācijas testi."""
import csv
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIVE = ROOT / "lessons/10_sqlite/live_coding"

class ExtendedLesson10(unittest.TestCase):
    def test_progressive_scripts_and_reset(self):
        with tempfile.TemporaryDirectory() as work:
            def run(path, *args, ok=True):
                result = subprocess.run([sys.executable, str(path), *args], cwd=work,
                                        capture_output=True, text=True, encoding="utf-8", timeout=60)
                if ok:
                    self.assertEqual(result.returncode, 0, result.stderr)
                return result
            paths = sorted(LIVE.glob("[0-9][0-9]_*.py"))
            self.assertEqual(len(paths), 11)
            for path in paths:
                run(path)
            run(paths[2])
            run(paths[7])
            db_path = Path(work) / "output/lesson10_live/tasks.db"
            with sqlite3.connect(db_path) as db:
                self.assertEqual(db.execute("SELECT COUNT(*), SUM(completed) FROM tasks").fetchone(), (5, 4))
                self.assertEqual(db.execute("SELECT COUNT(*) FROM recipes").fetchone(), (50,))
            db.close()
            run(paths[0], "--reset")
            run(paths[1])
            run(paths[2])
            with sqlite3.connect(db_path) as db:
                self.assertEqual(db.execute("SELECT COUNT(*), SUM(completed) FROM tasks").fetchone(), (5, 3))
                db.execute("PRAGMA application_id = 0")
                db.commit()
            db.close()
            self.assertNotEqual(run(paths[0], "--reset", ok=False).returncode, 0)
            with sqlite3.connect(db_path) as db:
                self.assertEqual(db.execute("SELECT COUNT(*) FROM tasks").fetchone(), (5,))
            db.close()

    def test_recipe_source(self):
        with (ROOT / "lessons/09_rest_apis/recipes.csv").open(encoding="utf-8", newline="") as f:
            rows = list(csv.DictReader(f))
        self.assertEqual(len(rows), 50)
        self.assertEqual(len({r["id"] for r in rows}), 50)

if __name__ == "__main__":
    unittest.main()

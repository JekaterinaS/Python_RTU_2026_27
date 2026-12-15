"""Verify the beginner CSV → SQLite round trip and webpage placement."""
import json
import os
import sqlite3
import tempfile
import unittest
from contextlib import closing
from pathlib import Path
from unittest.mock import patch

import pandas as pd

ROOT = Path(__file__).resolve().parents[1]
NOTEBOOK = ROOT / "lessons/10_sqlite/00_csv_to_sqlite_quickstart.ipynb"
CSV = ROOT / "lessons/09_rest_apis/recipes.csv"
PAGE = ROOT / "docs/lessons/10-sqlite/index.html"

class QuickstartTests(unittest.TestCase):
    def run_notebook(self, work, online=False):
        notebook = json.loads(NOTEBOOK.read_text(encoding="utf-8"))
        namespace = {}
        original_read_csv = pd.read_csv
        def read_csv(source, *args, **kwargs):
            if online:
                self.assertIsInstance(source, str)
                self.assertTrue(source.startswith("https://raw.githubusercontent.com/ValRCS/Python_RTU_2026_27/"))
                self.assertTrue(source.endswith("/lessons/09_rest_apis/recipes.csv"))
                return original_read_csv(CSV, *args, **kwargs)
            self.assertTrue(Path(source).is_file())
            return original_read_csv(source, *args, **kwargs)
        previous = Path.cwd()
        try:
            os.chdir(work)
            with patch.object(pd, "read_csv", side_effect=read_csv):
                for _ in range(2):
                    for i, cell in enumerate(notebook["cells"]):
                        if cell["cell_type"] == "code":
                            exec(compile("".join(cell["source"]), f"{NOTEBOOK.name}:{i}", "exec"), namespace)
            expected = original_read_csv(CSV).sort_values("id").reset_index(drop=True)
            self.assertEqual(namespace["df_loaded"].shape, (50, 10))
            pd.testing.assert_frame_equal(namespace["df_loaded"], expected)
            self.assertTrue(namespace["df"].sort_values("id").reset_index(drop=True).equals(namespace["df_loaded"]))
            self.assertTrue(Path("recipes_demo.db").is_file())
            with closing(sqlite3.connect("recipes_demo.db")) as db:
                self.assertEqual(db.execute("SELECT COUNT(*) FROM recipes").fetchone(), (50,))
                schema = db.execute("PRAGMA table_info(recipes)").fetchall()
                self.assertEqual([r[1] for r in schema], list(expected.columns))
                self.assertEqual([r[2] for r in schema], ["INTEGER","TEXT","TEXT","TEXT","INTEGER","INTEGER","REAL","INTEGER","TEXT","INTEGER"])
                self.assertTrue(all(r[5] == 0 for r in schema))
                pd.testing.assert_frame_equal(pd.read_sql("SELECT * FROM recipes ORDER BY id", db), expected)
        finally:
            os.chdir(previous)

    def test_local_csv_repeatable(self):
        with tempfile.TemporaryDirectory() as work:
            Path(work, "recipes.csv").write_bytes(CSV.read_bytes())
            self.run_notebook(work)

    def test_colab_style_url_fallback(self):
        # Offline test: intercept the HTTP read and use the exact source CSV.
        with tempfile.TemporaryDirectory() as work:
            self.run_notebook(work, online=True)

    def test_page_placement(self):
        page = PAGE.read_text(encoding="utf-8")
        self.assertLess(page.index('<section id="connect">'), page.index('id="csv-sqlite-quickstart"'))
        self.assertLess(page.index('id="csv-sqlite-quickstart"'), page.index('<section id="schema">'))
        self.assertIn('https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/00_csv_to_sqlite_quickstart.ipynb', page)
        self.assertIn('https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/00_csv_to_sqlite_quickstart.ipynb', page)

if __name__ == "__main__":
    unittest.main()

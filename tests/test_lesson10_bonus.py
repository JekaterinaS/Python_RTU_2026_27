"""Regression checks for optional material, including real SQL snippets."""
import csv
import sqlite3
import unittest
from contextlib import closing
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = ROOT / "docs/lessons/10-sqlite/index.html"

class BonusParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.bonus = {}
        self.sql = {}
        self.current = None
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "details" and "advanced-topic" in a.get("class", "").split():
            self.bonus[a["id"]] = a
        if tag == "code" and a.get("data-bonus-sql") == "recipes":
            self.current = a["id"]
            self.sql[self.current] = ""
    def handle_data(self, data):
        if self.current:
            self.sql[self.current] += data
    def handle_endtag(self, tag):
        if tag == "code":
            self.current = None

def parsed():
    parser = BonusParser()
    parser.feed(PAGE.read_text(encoding="utf-8"))
    return parser

class BonusTests(unittest.TestCase):
    def test_closed_sections(self):
        parser = parsed()
        expected = {"sqlite-scale","database-choice","file-internals","typing",
                    "fts","groupby","windows","security","acid-wal","json","indexes","backup","viewers"}
        self.assertEqual(set(parser.bonus), {"bonus-" + x for x in expected})
        self.assertTrue(all("open" not in a for a in parser.bonus.values()))
    def test_viewer_placement(self):
        page = PAGE.read_text(encoding="utf-8")
        self.assertLess(page.index('id="csv-sqlite-quickstart"'), page.index('id="bonus-viewers"'))
        self.assertLess(page.index('id="bonus-viewers"'), page.index('<section id="schema">'))
        for url in ("https://sqliteviewer.app/", "https://sqlitelab.com/workspace/",
                    "https://sqlitebrowser.org/", "https://dbeaver.io/"):
            self.assertIn(url, page)
        self.assertIn('id="viewer-flow-title"', page)
        self.assertIn('id="viewer-ui-title"', page)
        self.assertIn('id="l10-viewer-generated"', page)
    def test_sql_snippets(self):
        parser = parsed()
        self.assertEqual(len(parser.sql), 11)
        with (ROOT / "lessons/09_rest_apis/recipes.csv").open(encoding="utf-8", newline="") as f:
            rows = list(csv.DictReader(f))
        with closing(sqlite3.connect(":memory:")) as db:
            db.execute("CREATE TABLE recipes(id INTEGER PRIMARY KEY,name TEXT,cuisine TEXT,rating REAL)")
            db.executemany("INSERT INTO recipes VALUES (?,?,?,?)",[(int(r["id"]),r["name"],r["cuisine"],float(r["rating"])) for r in rows])
            db.execute("CREATE TABLE tasks(id INTEGER PRIMARY KEY,user_id INTEGER)")
            db.execute("INSERT INTO tasks VALUES (1,1)")
            db.commit()
            for name, sql in parser.sql.items():
                with self.subTest(name=name):
                    if name.endswith("strict") and sqlite3.sqlite_version_info < (3,37,0):
                        continue
                    if name.endswith(("window-sql","rank")) and sqlite3.sqlite_version_info < (3,25,0):
                        continue
                    if name.endswith("-json"):
                        try:
                            db.execute("SELECT json_valid('{}')")
                        except sqlite3.OperationalError as e:
                            if "no such function" in str(e):
                                continue
                            raise
                    db.executescript(sql)
            grouped = db.execute(parser.sql["l10-bonus-agg-sql"]).fetchall()
            self.assertEqual(sum(r[1] for r in grouped),50)
            if sqlite3.sqlite_version_info >= (3,25,0):
                self.assertEqual(len(db.execute(parser.sql["l10-bonus-window-sql"]).fetchall()),50)

if __name__ == "__main__":
    unittest.main()

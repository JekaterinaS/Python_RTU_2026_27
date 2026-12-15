"""Offline integration checks for lesson 10 (standard library only)."""
import json
import os
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parents[1]
LESSON = ROOT / "lessons/10_sqlite"

class PageParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.quizzes = []
        self.links = []
        self.progress = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if "id" in a:
            self.ids.append(a["id"])
        if "data-quiz" in a:
            self.quizzes.append(a["data-quiz"])
        if "data-progress" in a:
            self.progress.append(a["data-progress"])
        if "href" in a:
            self.links.append(a["href"])

class Lesson10Integration(unittest.TestCase):
    def test_examples(self):
        for path in sorted(LESSON.glob("[0-9][0-9]_*.py")):
            with self.subTest(path=path.name), tempfile.TemporaryDirectory() as work:
                kwargs = {"input": "2\nPārbaude\n3\n1\n5\n0\n"} if path.name.startswith("13_") else {}
                run = subprocess.run([sys.executable,str(path)],cwd=work,
                                     capture_output=True,text=True,encoding="utf-8",
                                     timeout=20,**kwargs)
                self.assertEqual(run.returncode,0,run.stderr)
                if kwargs:
                    with sqlite3.connect(Path(work)/"tasks.db") as db:
                        self.assertEqual(db.execute("SELECT title,completed FROM tasks").fetchall(),
                                         [("Pārbaude",1)])
                    db.close()

    def test_notebooks_run_all_twice(self):
        for path in sorted(LESSON.glob("*.ipynb")):
            with self.subTest(path=path.name), tempfile.TemporaryDirectory() as work:
                notebook=json.loads(path.read_text(encoding="utf-8"))
                self.assertEqual(notebook["nbformat"],4)
                namespace={}
                if path.name.startswith("00_"):
                    shutil.copyfile(ROOT/"lessons/09_rest_apis/recipes.csv", Path(work)/"recipes.csv")
                previous=Path.cwd()
                try:
                    os.chdir(work)
                    for _ in range(2):
                        for i,cell in enumerate(notebook["cells"]):
                            if cell["cell_type"]=="code":
                                exec(compile("".join(cell["source"]),f"{path.name}:{i}","exec"),namespace)
                finally:
                    os.chdir(previous)

    def test_page(self):
        path=ROOT/"docs/lessons/10-sqlite/index.html"
        parser=PageParser()
        parser.feed(path.read_text(encoding="utf-8"))
        self.assertEqual(len(parser.ids),len(set(parser.ids)))
        self.assertEqual(len(parser.quizzes),30)
        self.assertEqual(len(set(parser.quizzes)),30)
        self.assertEqual(len(parser.progress),12)
        for link in parser.links:
            if link.startswith("#"):
                self.assertIn(link[1:],parser.ids)
            elif not link.startswith(("http:","https:","mailto:")):
                self.assertTrue((path.parent/unquote(link.split("#")[0])).exists(),link)

    def test_fixture_consistency(self):
        rows=json.loads((ROOT/"datasets/api_todos_sample.json").read_text(encoding="utf-8"))
        self.assertEqual(len(rows),5)
        self.assertEqual(sum(r["completed"] for r in rows),3)
        self.assertEqual((ROOT/"datasets/api_todos_sample.json").read_bytes(),
                         (ROOT/"docs/datasets/api_todos_sample.json").read_bytes())

    def test_solution_and_debugging(self):
        for path in [ROOT/"exercises/10_sqlite/solutions.py",LESSON/"live_coding/debugging.py"]:
            with self.subTest(path=path.name):
                result=subprocess.run([sys.executable,str(path)],capture_output=True,text=True,
                                      encoding="utf-8",timeout=20)
                self.assertEqual(result.returncode,0,result.stderr)

if __name__=="__main__":
    unittest.main()

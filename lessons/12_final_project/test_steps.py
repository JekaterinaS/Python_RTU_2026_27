"""Palaižam stundas kontrolpunktus kā atsevišķus skriptus."""
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

LESSON = Path(__file__).resolve().parent
STEPS = LESSON / "live_coding" / "steps"
ROOT = LESSON.parents[1]


def output(path):
    return subprocess.check_output(
        [sys.executable, "-X", "utf8", str(path)], encoding="utf-8", cwd=path.parent
    )


class StepTests(unittest.TestCase):
    def test_examples(self):
        expected = ["530", "530", "530", "'food': 380", "10 3500", "2 575 4", "food 2.15"]
        files = sorted(STEPS.glob("*.py"))
        self.assertEqual(len(files), len(expected))
        for path, result in zip(files, expected):
            with self.subTest(path=path):
                self.assertIn(result, output(path))

    def test_standalone_downloads(self):
        with tempfile.TemporaryDirectory() as folder:
            for name in ("expenses.csv", "expenses_invalid.csv"):
                shutil.copy(ROOT / "datasets" / name, folder)
            for path, expected in [
                (STEPS / "05_csv.py", "10 3500"),
                (STEPS / "06_validation.py", "2 575 4"),
                (ROOT / "exercises/12_final_project/starter.py", "3500 centi"),
            ]:
                self.assertIn(expected, output(Path(shutil.copy(path, folder))))

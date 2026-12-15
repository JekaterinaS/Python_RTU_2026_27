import tempfile
import unittest
from decimal import Decimal
from pathlib import Path
from report_tools import DATA, discover, summarize, run_report

class AutomationTests(unittest.TestCase):
    def test_summary(self):
        totals, count = summarize(discover(DATA))
        self.assertEqual(count, 9)
        self.assertEqual(totals, {"books": Decimal("30"), "food": Decimal("30"), "transport": Decimal("10")})

    def test_repeat_and_dry_run(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "report.csv"
            run_report(DATA, out, dry_run=True)
            self.assertFalse(out.exists())
            run_report(DATA, out)
            first = out.read_bytes()
            with self.assertRaises(FileExistsError):
                run_report(DATA, out)
            run_report(DATA, out, overwrite=True)
            self.assertEqual(first, out.read_bytes())

    def test_source_protected(self):
        with self.assertRaises(ValueError):
            run_report(DATA, DATA / "jan.csv")

    def test_invalid_input(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "bad.csv"
            path.write_text("category,amount\nfood,NaN\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                summarize([path])

    def test_empty(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(ValueError):
                discover(tmp)

if __name__ == "__main__":
    unittest.main()

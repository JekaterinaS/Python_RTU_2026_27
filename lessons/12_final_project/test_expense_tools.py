import tempfile
import unittest
from pathlib import Path
from expense_tools import ROOT, SAMPLE, load_expenses, parse_cents, summarize, calculate_total, euros
from expense_dashboard.database import import_expenses, query_summary

class ExpensesTest(unittest.TestCase):
    def test_reference(self):
        rows, errors = load_expenses(SAMPLE)
        self.assertEqual(errors, [])
        self.assertEqual(len(rows), 10)
        self.assertEqual(summarize(rows), {"books":1560, "food":1350, "household":290, "transport":300})
        self.assertEqual(calculate_total(r["amount_cents"] for r in rows), 3500)

    def test_invalid_fixture(self):
        rows, errors = load_expenses(ROOT / "datasets" / "expenses_invalid.csv")
        self.assertEqual(len(errors), 4)
        self.assertEqual(calculate_total(r["amount_cents"] for r in rows), 575)

    def test_amount_policy(self):
        self.assertEqual(parse_cents("2.50"), 250)
        for value in ("", "NaN", "Infinity", "-2", "1.001", "abc", None):
            with self.subTest(value=value), self.assertRaises(ValueError):
                parse_cents(value)

    def test_empty(self):
        self.assertEqual(calculate_total([]), 0)
        self.assertEqual(summarize([]), {})
        self.assertEqual(euros(0), "0.00")

    def test_missing_columns(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "bad.csv"
            path.write_text("a,b\n1,2\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                load_expenses(path)

    def test_database_repeat_and_filter(self):
        rows, _ = load_expenses()
        with tempfile.TemporaryDirectory() as folder:
            db = Path(folder) / "test.db"
            import_expenses(db, rows)
            import_expenses(db, rows)
            self.assertEqual(sum(r["count"] for r in query_summary(db)), 10)
            self.assertEqual(query_summary(db, "food"), [{"category":"food","amount_cents":1350,"count":5}])
            self.assertEqual(query_summary(db, "' OR 1=1 --"), [])

if __name__ == "__main__":
    unittest.main()


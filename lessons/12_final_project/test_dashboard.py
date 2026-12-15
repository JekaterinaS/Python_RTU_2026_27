import tempfile
import unittest
from pathlib import Path
from expense_tools import load_expenses
from expense_dashboard.database import import_expenses
from expense_dashboard.app import create_app

class DashboardTest(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        self.addCleanup(self.folder.cleanup)
        db = Path(self.folder.name) / "test.db"
        import_expenses(db, load_expenses()[0])
        self.client = create_app(db).test_client()

    def test_html(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn(b"35.00 EUR", response.data)

    def test_json(self):
        result = self.client.get("/api/summary").get_json()
        self.assertEqual((result["count"], result["total_cents"]), (10, 3500))

    def test_filter(self):
        result = self.client.get("/api/summary?category=books").get_json()
        self.assertEqual((result["count"], result["total_cents"]), (2, 1560))

    def test_empty_and_method(self):
        self.assertEqual(self.client.get("/api/summary?category=unknown").get_json()["rows"], [])
        self.assertEqual(self.client.post("/api/summary").status_code, 405)


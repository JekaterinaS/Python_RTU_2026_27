import tempfile
import unittest
from pathlib import Path
from app import create_app

class DashboardTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.db = Path(self.tmp.name) / "tasks.db"
        self.client = create_app(self.db).test_client()

    def test_home(self):
        response = self.client.get("/")
        self.assertEqual(response.status_code, 200)
        self.assertIn("Uzdevumu pārvaldnieks", response.get_data(as_text=True))

    def test_json_and_filter(self):
        self.assertEqual(len(self.client.get("/api/tasks").get_json()), 5)
        self.assertEqual([x["id"] for x in self.client.get("/api/tasks?completed=0").get_json()], [1, 4])
        self.assertEqual(len(self.client.get("/api/tasks?completed=1").get_json()), 3)

    def test_errors(self):
        self.assertEqual(self.client.get("/api/tasks?completed=abc").status_code, 400)
        self.assertEqual(self.client.get("/api/tasks/99").status_code, 404)
        self.assertEqual(self.client.post("/api/tasks").status_code, 405)

    def test_repeat(self):
        self.assertEqual(len(create_app(self.db).test_client().get("/api/tasks").get_json()), 5)

if __name__ == "__main__":
    unittest.main()

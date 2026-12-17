import importlib.util
import sys
import unittest
from html.parser import HTMLParser
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch


APP_PATH = Path(__file__).resolve().parents[1] / "lessons" / "11_automation_flask" / "10_flask_todo_app.py"
spec = importlib.util.spec_from_file_location("lesson11_todo", APP_PATH)
todo = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = todo
spec.loader.exec_module(todo)


class FormParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.form = {}
        self.input = {}
        self.buttons = {}

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "form":
            self.form = attrs
        elif tag == "input" and attrs.get("name") == "task":
            self.input = attrs
        elif tag == "button":
            self.buttons[attrs.get("name")] = attrs


class TodoFormTests(unittest.TestCase):
    def test_add_and_delete_submissions(self):
        with TemporaryDirectory() as tmp, patch.object(todo, "TASKS", []):
            db = str(Path(tmp) / "tasks.db")
            todo.TASKS[:] = todo.read_tasks_from_db(db)
            client = todo.app.test_client()
            form = FormParser()
            response = client.get("/")
            self.assertEqual(response.status_code, 200)
            form.feed(response.get_data(as_text=True))

            self.assertEqual(form.form["method"], "post")
            self.assertEqual(form.form["action"], "/add_task")
            self.assertIn("required", form.input)
            self.assertNotIn("formnovalidate", form.buttons["add_task"])
            delete = form.buttons["delete_last"]
            self.assertEqual(delete["formaction"], "/delete_last")
            self.assertIn("formnovalidate", delete)

            write_task = todo.write_task_to_db
            with patch.object(todo, "write_task_to_db", side_effect=lambda task: write_task(task, db)):
                response = client.post(form.form["action"], data={"task": "Example"})
            self.assertEqual(response.status_code, 200)
            self.assertEqual(todo.read_tasks_from_db(db), ["Example"])

            delete_task = todo.delete_last_task_from_db
            with patch.object(todo, "delete_last_task_from_db", side_effect=lambda: delete_task(db)):
                response = client.post(delete["formaction"], data={"task": ""})
            self.assertEqual(response.status_code, 200)
            self.assertEqual(todo.TASKS, [])
            self.assertEqual(todo.read_tasks_from_db(db), [])


if __name__ == "__main__":
    unittest.main()

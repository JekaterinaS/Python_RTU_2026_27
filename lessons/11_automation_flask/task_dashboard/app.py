from pathlib import Path
from flask import Flask, abort, render_template, request
from database import initialize, list_tasks

def create_app(db_path=None):
    app = Flask(__name__)
    path = Path(db_path) if db_path is not None else Path(__file__).resolve().parents[3] / "output" / "lesson11" / "tasks.db"
    initialize(path)

    def filter_tasks():
        completed = request.args.get("completed")
        if completed not in (None, "0", "1"):
            abort(400, description="completed jābūt 0 vai 1")
        return list_tasks(path, None if completed is None else int(completed))

    @app.get("/")
    def index():
        tasks = list_tasks(path)
        return render_template("index.html", tasks=filter_tasks(),
                               total=len(tasks), done=sum(t["completed"] for t in tasks))

    @app.get("/api/tasks")
    def api_tasks():
        return filter_tasks()

    @app.get("/api/tasks/<int:task_id>")
    def api_task(task_id):
        for task in list_tasks(path):
            if task["id"] == task_id:
                return task
        abort(404)

    @app.errorhandler(400)
    def bad_request(error):
        return {"error": error.description}, 400

    return app

if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5000)

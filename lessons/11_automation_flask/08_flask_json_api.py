from flask import Flask, abort
app = Flask(__name__)
TASKS = [{"id": 1, "title": "CSV", "completed": False},
         {"id": 2, "title": "JSON", "completed": True}]

@app.get("/api/tasks")
def tasks():
    return TASKS

@app.get("/api/tasks/<int:task_id>")
def task(task_id):
    for item in TASKS:
        if item["id"] == task_id:
            return item
    abort(404)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)

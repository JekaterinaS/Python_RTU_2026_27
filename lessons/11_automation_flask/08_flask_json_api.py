from flask import Flask, abort
app = Flask(__name__)
# datubāzes vietā man ir saraksts ar uzdevumiem, kurus varam atgriezt kā JSON
TASKS = [{"id": 1, "title": "CSV", "completed": False},
         {"id": 2, "title": "JSON", "completed": True}]

# ši principā ir statiska lapa, kas tiek atgriezta, kad lietotājs apmeklē mājas lapu
@app.get("/")
def index():
    return """<h1>Json API lietojiet /api/tasks</h1>
    <h2>Vai arī /api/tasks_table, lai redzētu tabulu</h2>
    <h2>Vai arī /api/tasks/&lt;id&gt;, lai redzētu konkrētu uzdevumu pēc id</h2>"""

@app.get("/api/tasks")
def tasks():
    return TASKS

# taisam route kas attēlos tabulā darbus
@app.get("/api/tasks_table")
def tasks_table():
    # izveidojam html tabulu no TASKS saraksta
    table = "<h1>Uzdevumi</h1>"
    table += "<table border='1'>"
    table += "<tr><th>ID</th><th>Title</th><th>Completed</th></tr>"
    for task in TASKS:
        table += f"<tr><td>{task['id']}</td><td>{task['title']}</td><td>{task['completed']}</td></tr>"
    table += "</table>"
    return table

@app.get("/api/tasks/<int:task_id>")
def task(task_id):
    for item in TASKS:
        if item["id"] == task_id:
            return item
    # ja neatrodam uzdevumu ar dotā id, tad atgriežam 404
    abort(404)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)

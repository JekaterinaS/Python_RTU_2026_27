# let's make a simple TODO app in Flask
# that has route to add new tasks and also show current tasks for now

# we will use a simple list to store tasks, but in real life we would use a database

TASKS = [] # our database of tasks, in real life we would use a database like SQLite or PostgreSQL

from flask import Flask, render_template, request
app = Flask(__name__)

@app.get("/")
def index():
    # show current tasks
    return render_template("tasks.html", tasks=TASKS)

# @app.post("/add_task")
@app.post("/")
def add_task():
    # add a new task
    # tasks is on the form data, we can get it using request.form
    task = request.form.get("task") # task is the name of the input field in the form
    print(f"Adding task: {task}")
    TASKS.append(task)
    # return "Task added"
    # show index page again with current tasks
    return render_template("tasks.html", tasks=TASKS)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)

# now I also need to make my render_template function to show the tasks in a nice way, so I will create a new file called tasks.html in the templates folder

# TODO add database for persistance, so that tasks are not lost when the server restarts. We can use SQLite for this, and SQLAlchemy as an ORM to make it easier to work with the database.
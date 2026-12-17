# let's make a simple TODO app in Flask
# that has route to add new tasks and also show current tasks for now

# we will use a simple list to store tasks, but in real life we would use a database

# let's add very basic persistance first without database just a list of tasks single task per line in a text file
def load_tasks(filename="tasks.txt"):
    try:
        with open(filename, "r") as f:
            return [line.strip() for line in f.readlines()]
    except FileNotFoundError:
        return []

def save_tasks(tasks, filename="tasks.txt"):
    with open(filename, "w") as f: # atceramies ka w pilnība pārraksta failu, bet a append tikai pievieno jaunu rindu
    # ja mēs lietotu append mums dati visu laiku pieaugtu un mēs nevarētu dzēst uzdevumus, bet w pārraksta visu failu ar jauno sarakstu
        for task in tasks:
            f.write(f"{task}\n")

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
    # persist tasks to file
    save_tasks(TASKS)
    # return "Task added"
    # show index page again with current tasks
    return render_template("tasks.html", tasks=TASKS)

# let's add a 404 page render for unknown routes, so that we can show a nice page instead of the default 404 page
@app.errorhandler(404)
def page_not_found(e):
    # it would be nice to pass the address that was not found to the template, so we can show it to the user
    return render_template("404.html", address=request.path), 404


if __name__ == "__main__":
    # load tasks from file
    TASKS = load_tasks()
    app.run(host="127.0.0.1", port=5000)

# now I also need to make my render_template function to show the tasks in a nice way, so I will create a new file called tasks.html in the templates folder

# TODO add database for persistance, so that tasks are not lost when the server restarts. We can use SQLite for this, and SQLAlchemy as an ORM to make it easier to work with the database.
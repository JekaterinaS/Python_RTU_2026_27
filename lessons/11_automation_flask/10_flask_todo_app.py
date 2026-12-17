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

# we can do the same with JSON file, but same problem of writing and reading the whole file, but we can use JSON to store more complex data like task id, title, completed status etc.
# better would be to use a database like SQLite or PostgreSQL, 
# so let's make functions to read and write tasks to SQLite without any ORM for now, we will add SQLachemy later
def read_tasks_from_db(db_file="tasks.db"):
    import sqlite3
    conn = sqlite3.connect(db_file) # pieslēdzamies pie datubāzes, ja tā neeksistē tad tiks izveidota
    c = conn.cursor() # c ir kursors kas ļauj mums izpildīt SQL vaicājumus
    c.execute("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, completed BOOLEAN NOT NULL DEFAULT 0)")
    c.execute("SELECT title FROM tasks")
    tasks = [row[0] for row in c.fetchall()]
    conn.close() # kritiski svarīgi aizvērt savienojumu ar datubāzi, lai netiktu bloķēta datubāze
    return tasks

def write_task_to_db(task, db_file="tasks.db"):
    import sqlite3
    conn = sqlite3.connect(db_file)
    c = conn.cursor()
    c.execute("INSERT INTO tasks (title) VALUES (?)", (task,)) # atšķirība no texta faila , mēs pievienojam jaunu rindu tabulā ar SQL vaicājumu, ? ir placeholder kas aizvietosim ar task mainīgo
    conn.commit() # kritiski svarīgi commitēt izmaiņas, lai tās tiktu saglabātas datubāzē
    conn.close()

# we need delete last item in the database too, so let's add a function to delete last task from database
def delete_last_task_from_db(db_file="tasks.db"):
    import sqlite3
    conn = sqlite3.connect(db_file)
    c = conn.cursor()
    c.execute("DELETE FROM tasks WHERE id = (SELECT MAX(id) FROM tasks)") # izdzēšam rindu ar maksimālo id, kas ir pēdējā pievienotā rinda
    conn.commit()
    conn.close()

# we also need delete_task_from_db(task_id)
def delete_task_from_db(task_id, db_file="tasks.db"):
    import sqlite3
    conn = sqlite3.connect(db_file)
    c = conn.cursor()
    c.execute("DELETE FROM tasks WHERE id = ?", (task_id,)) # izdzēšam rindu ar dotā id
    conn.commit()
    conn.close()

TASKS = [] # our database of tasks, in real life we would use a database like SQLite or PostgreSQL

from flask import Flask, render_template, request
app = Flask(__name__)

@app.get("/")
def index():
    # show current tasks
    return render_template("tasks.html", tasks=TASKS)

# @app.post("/add_task")
@app.post("/add_task")
def add_task():
    # add a new task
    # tasks is on the form data, we can get it using request.form

    task = request.form.get("task") # task is the name of the input field in the form
    print(f"Adding task: {task}")
    TASKS.append(task)
    # persist tasks to file
    # save_tasks(TASKS)
    # persist tasks to database
    write_task_to_db(task)
    # return "Task added"
    # show index page again with current tasks
    return render_template("tasks.html", tasks=TASKS)

# we also need for delete last
@app.post("/delete_last")
def delete_last():

    if TASKS: # ja ir ko dzēst tad dzēšam pēdējo uzdevumu no saraksta un no datubāzes 
        print(f"Deleting last task: {TASKS[-1]}") 
        TASKS.pop() # delete last task from the list
        delete_last_task_from_db() # un noņemam arī no datubāzes
    return render_template("tasks.html", tasks=TASKS)

# let's add a route to delete a task by id, so we can delete any task not just the last one
@app.post("/delete_task/<int:task_id>")
def delete_task(task_id):
    if TASKS:
        # Find the task with the given id and remove it
        for i, task in enumerate(TASKS):
            if task.id == task_id:
                TASKS.pop(i)
                delete_task_from_db(task_id)
                break
    return render_template("tasks.html", tasks=TASKS)



# let's add a 404 page render for unknown routes, so that we can show a nice page instead of the default 404 page
@app.errorhandler(404)
def page_not_found(e):
    # it would be nice to pass the address that was not found to the template, so we can show it to the user
    return render_template("404.html", address=request.path), 404


if __name__ == "__main__":
    # load tasks from file
    # TASKS = load_tasks() # vecā metode no faila
    # load tasks from database
    TASKS = read_tasks_from_db()
    app.run(host="127.0.0.1", port=5000)

# now I also need to make my render_template function to show the tasks in a nice way, so I will create a new file called tasks.html in the templates folder


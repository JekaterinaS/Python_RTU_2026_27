# Flask špikeris
No repo saknes: python -m pip install -r lessons/11_automation_flask/requirements.txt
Palaide: python lessons/11_automation_flask/06_hello_flask.py
Alternatīvs ports: python -m flask --app lessons/11_automation_flask/06_hello_flask.py run --host 127.0.0.1 --port 5001
Dashboard: python lessons/11_automation_flask/task_dashboard/app.py
Atver http://127.0.0.1:5000/ un /api/tasks?completed=0. Ctrl+C aptur serveri.
ModuleNotFoundError: pārbaudi python -m pip show flask; izvēlies to pašu .venv.
404: pārbaudi maršrutu; 400: ievades validācija; 405: metode; 500: skati termināli.
Address already in use: apturi veco serveri vai lieto citu portu.
TemplateNotFound: templates/ blakus app failam. GitHub Pages ir statiska vietne.
Neizmanto publisku debug serveri. HTML dati caur Jinja autoescape; SQL ar parametriem.

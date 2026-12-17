# Flask špikeris

No repozitorija saknes izpildi `python -m pip install -r lessons/11_automation_flask/requirements.txt`. Vienlaikus palaid vienu serveri. Piemēram, `python lessons/11_automation_flask/06_hello_flask.py`. Pārejot pie nākamā faila, apturi serveri ar Ctrl+C.

| Piemērs | Ceļš aiz http://127.0.0.1:5000 | Pārbaude |
|---|---|---|
| 06 | `/` | Divreiz atsvaidzini un atrodi GET terminālī |
| 07 | `/hello/Anna`, `/search?q=Rīga` | Ceļa un vaicājuma parametri |
| 09 | `/` | Trīs sveicieni no Jinja veidnes |
| 08 | `/api/tasks`, `/api/tasks/1` | Divi ieraksti vai viens objekts. Saknes ceļš dod 404 |
| task_dashboard/app.py | `/?completed=0`, `/api/tasks?completed=0` | HTML un JSON ar ID 1 un 4 |

Paneļa komanda ir `python lessons/11_automation_flask/task_dashboard/app.py`. Filtru pārbaudi panelī. 08. skripts to neizmanto.

## Ja kaut kas nedarbojas

- ModuleNotFoundError — pārbaudi `python -m pip show flask` un izvēlēto .venv.
- Address already in use — apturi veco serveri vai izpildi `python -m flask --app lessons/11_automation_flask/06_hello_flask.py run --host 127.0.0.1 --port 5001`. Pārlūkā lieto portu 5001.
- 400 — pārbaudi filtra vērtību. 404 — pārbaudi izvēlēto programmu, ceļu un ieraksta ID. 405 — pārbaudi metodi. 500 — skati termināli.
- TemplateNotFound — pārbaudi mapi `templates/` blakus lietotnes failam. GitHub Pages parāda statisko kursa lapu. Flask serveris darbojas lokāli.
- Neizmanto publisku atkļūdošanas serveri. HTML veidnēs saglabā Jinja automātisko kodēšanu, SQL izmanto parametrus un pārbaudi ievadi.

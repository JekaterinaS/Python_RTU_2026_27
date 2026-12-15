# 11. nodarbība — Automatizācija un Flask ievads
[Interaktīvā lapa](https://valrcs.github.io/Python_RTU_2026_27/lessons/11-automation-flask/) · [Uzdevumi](../../exercises/11_automation_flask/README.md) · [Dzīvā programmēšana](live_coding/README.md)

## Sasniedzamie rezultāti
- Atlasīt un apstrādāt vairākus failus, izveidot CSV/Excel atskaiti.
- Izmantot CLI argumentus, dry-run un logging; izskaidrot plānotu palaišanu.
- Lokāli palaist Flask, izveidot maršrutu, HTML veidni un JSON atbildi.
- Nolasīt SQLite datus, filtrēt un pārbaudīt HTTP statusus.

## Palaide no repozitorija saknes
```bash
python lessons/11_automation_flask/01_batch_files.py
python lessons/11_automation_flask/05_automated_report.py --dry-run
python -m pip install -r lessons/11_automation_flask/requirements-analysis.txt
python lessons/11_automation_flask/03_excel_report.py
python -m pip install -r lessons/11_automation_flask/requirements.txt
python lessons/11_automation_flask/06_hello_flask.py
```
Atver http://127.0.0.1:5000/; Ctrl+C aptur serveri. Tad palaid `python lessons/11_automation_flask/task_dashboard/app.py`. Pārējie skripti [šeit](live_coding/README.md). Excel fails un datubāze atrodas output/lesson11/; avoti netiek mainīti. CSV --overwrite jānorāda apzināti.
## Notebook (lokāli / Colab)
- [00_automation_quickstart.ipynb](00_automation_quickstart.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/11_automation_flask/00_automation_quickstart.ipynb)
- [01_excel_report_automation.ipynb](01_excel_report_automation.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/11_automation_flask/01_excel_report_automation.ipynb)
- [02_flask_requests_responses.ipynb](02_flask_requests_responses.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/11_automation_flask/02_flask_requests_responses.ipynb)
- [03_lesson11_independent_practice.ipynb](03_lesson11_independent_practice.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/11_automation_flask/03_lesson11_independent_practice.ipynb)
- [04_office_automation_bonus.ipynb](04_office_automation_bonus.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/11_automation_flask/04_office_automation_bonus.ipynb)
## Pārbaude
```bash
python -m unittest discover -s lessons/11_automation_flask -p test_automation.py -v
python -m unittest discover -s lessons/11_automation_flask/task_dashboard -p test_app.py -v
python -m pip install nbformat nbclient ipykernel
python lessons/11_automation_flask/verify_notebooks.py
```
Sagaidāms 9 rindas un 70 EUR; dashboard 5 uzdevumi, 3 pabeigti. Flask serveris tikai localhost. [Flask dokumentācija](https://flask.palletsprojects.com/en/stable/quickstart/) · [argparse](https://docs.python.org/3/library/argparse.html) · [openpyxl](https://openpyxl.readthedocs.io/).

# Dzīvā programmēšana
No repozitorija saknes. Vispirms [00 notebook](../00_automation_quickstart.ipynb), tad 01–05 skripti: glob, kopsavilkums, Excel, argumenti, dry-run.
- [01](../01_batch_files.py) · [02](../02_merge_csv.py) · [03](../03_excel_report.py) · [04](../04_argparse_demo.py) · [05](../05_automated_report.py)
- [06](../06_hello_flask.py) · [07](../07_flask_routes.py) · [09](../09_flask_templates.py) · [08](../08_flask_json_api.py) · [dashboard](../task_dashboard/app.py)
- Palaid katru serveri atsevišķi; pirms nākamā Ctrl+C. Izmanto http://127.0.0.1:5000/ ar attiecīgā piemēra ceļu. 06 un 09 atver `/`, 07 izmēģini `/hello/Anna` un `/search?q=Rīga`. 08 atver `/api/tasks`, jo `/` dod 404. Panelī salīdzini `/?completed=0` un `/api/tasks?completed=0`.
- Sagaidāms: 9 rindas, 70 EUR; dashboard 5 uzdevumi, 3 pabeigti; aktīvie ID 1, 4. Parādi 400, 404 un 405.
- Ja Flask nevar instalēt, izmanto lapas simulāciju un [test-client notebook](../02_flask_requests_responses.ipynb).

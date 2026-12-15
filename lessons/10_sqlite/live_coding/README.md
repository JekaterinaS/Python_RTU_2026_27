# Dzīvā programmēšana — SQLite

## Galvenā secība
Vispirms atver [03. notebook](../03_sqlite_complete_tutorial.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/03_sqlite_complete_tutorial.ipynb), tad [04. notebook](../04_api_json_pandas_sqlite.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/04_api_json_pandas_sqlite.ipynb).
Pārlūka laboratorijas palīdz prognozēt rezultātus, īstos vaicājumus izpilda Python.

## Secīgi skripti lokālai demonstrācijai
No repozitorija saknes palaid `python lessons/10_sqlite/live_coding/01_create_database_live.py`, pēc tam 02–11 tādā pašā veidā. Fails: `output/lesson10_live/tasks.db`. 01 ar `--reset` dzēš tikai šīs demonstrācijas tasks un recipes tabulas; pārbauda application_id. Neizmanto citu datubāzi. Atkārtots 03/08 imports neizdzēš labojumus. 06 maina id 4, tāpēc pēc tās 04/05 rezultāti atšķiras. 10 ir patstāvīgs piemērs atmiņā.
- [01_create_database_live.py](01_create_database_live.py)
- [02_create_tables_live.py](02_create_tables_live.py)
- [03_insert_data_live.py](03_insert_data_live.py)
- [04_query_data_live.py](04_query_data_live.py)
- [05_aggregate_data_live.py](05_aggregate_data_live.py)
- [06_modify_data_live.py](06_modify_data_live.py)
- [07_transactions_live.py](07_transactions_live.py)
- [08_import_recipes_live.py](08_import_recipes_live.py)
- [09_pandas_sql_live.py](09_pandas_sql_live.py)
- [10_relations_live.py](10_relations_live.py)
- [11_indexes_live.py](11_indexes_live.py)
- [live_db.py](live_db.py)
09 prasa Pandas; pārējiem nav ārēju pakotņu. 08 izmanto repozitorija 9. nodarbības CSV.
Pēc 03: 5 rindas, 3 pabeigti; pēc 06: 5 rindas, 4 pabeigti; pēc 08: 50 receptes.
Pārbaudi, ka pēc 07 fails paliek un rindu skaits nemainās. 
[Debugging](debugging.py) — biežākās kļūdas.

## Neatkarīgie atsauces skripti
- 1. [01_first_database.py](../01_first_database.py)
- 2. [02_create_tables.py](../02_create_tables.py)
- 3. [03_insert_records.py](../03_insert_records.py)
- 4. [04_select_queries.py](../04_select_queries.py)
- 5. [05_filter_sort.py](../05_filter_sort.py)
- 6. [06_aggregation.py](../06_aggregation.py)
- 7. [07_update_delete.py](../07_update_delete.py)
- 8. [08_parameterized_queries.py](../08_parameterized_queries.py)
- 9. [09_transactions.py](../09_transactions.py)
- 10. [10_import_json.py](../10_import_json.py)
- 11. [11_relations_joins.py](../11_relations_joins.py)
- 12. [12_indexes_bonus.py](../12_indexes_bonus.py)
- 13. [13_task_manager.py](../13_task_manager.py)

Papildu [patstāvīgais notebook](../06_lesson10_independent_practice.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/06_lesson10_independent_practice.ipynb).

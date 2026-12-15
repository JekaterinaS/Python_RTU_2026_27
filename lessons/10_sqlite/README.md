# 10. nodarbība — Datu bāzes un SQL

[Interaktīvā lapa](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/) · [Uzdevumi](../../exercises/10_sqlite/README.md) · [Dzīvā programmēšana](live_coding/README.md)

## Sasniedzamie rezultāti
- Izskaidrot tabulu, rindu, kolonnu, shēmu, primāro atslēgu un SQLite failu.
- Lietot CREATE TABLE, SELECT, WHERE, ORDER BY, LIMIT, COUNT, GROUP BY un CRUD.
- Savienot Python ar SQLite, lietot parametrus un apstiprināt vai atcelt darījumu.
- Importēt pazīstamus JSON datus; iepazīt relācijas, JOIN un indeksus.

## Palaide
Nav jāinstalē pip pakotnes. No repozitorija saknes: `python lessons/10_sqlite/01_first_database.py`. Piemēri 1–12 lieto atmiņu vai pagaidu failus; 13. piemērs veido pastāvīgu tasks.db darba mapē (vai norādi --db).
Testi: `python -m unittest discover -s lessons/10_sqlite -p "test_*.py" -v`.
Dati: [api_todos_sample.json](../../datasets/api_todos_sample.json), [expenses.csv](../../datasets/expenses.csv) (satur kļūdainu vērtību).

## Skripti
- [01_first_database.py](01_first_database.py)
- [02_create_tables.py](02_create_tables.py)
- [03_insert_records.py](03_insert_records.py)
- [04_select_queries.py](04_select_queries.py)
- [05_filter_sort.py](05_filter_sort.py)
- [06_aggregation.py](06_aggregation.py)
- [07_update_delete.py](07_update_delete.py)
- [08_parameterized_queries.py](08_parameterized_queries.py)
- [09_transactions.py](09_transactions.py)
- [10_import_json.py](10_import_json.py)
- [11_relations_joins.py](11_relations_joins.py)
- [12_indexes_bonus.py](12_indexes_bonus.py)
- [13_task_manager.py](13_task_manager.py)
- [database_tools.py](database_tools.py) — kopīgās funkcijas; transakciju pārvalda izsaucējs.
- [test_database_tools.py](test_database_tools.py) — deterministiski testi.

## Galvenais mācību ceļš — lekcija un praktiskais darbs
- [00 — No CSV uz SQLite un atpakaļ](00_csv_to_sqlite_quickstart.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/00_csv_to_sqlite_quickstart.ipynb) — 5–10 minūšu ievads pirms shēmām; [vietne](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#csv-sqlite-quickstart).
- [Galvenā lekcijas pamācība](03_sqlite_complete_tutorial.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/03_sqlite_complete_tutorial.ipynb)
- [API → Pandas → SQLite](04_api_json_pandas_sqlite.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/04_api_json_pandas_sqlite.ipynb)
- [Relācijas, JOIN un indeksi](05_relational_databases.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/05_relational_databases.ipynb)
- [Patstāvīgais darbs ar pašpārbaudi](06_lesson10_independent_practice.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/06_lesson10_independent_practice.ipynb)

Sāc ar 00 (Pandas, bez pašrocīgi definētas shēmas), tad 03 (pamatam tikai standarta bibliotēka) un 04 izmanto 50 receptes no 9. nodarbības. 05 ir papildu relāciju piemērs, 06 — patstāvīgais darbs. Run All ir atkārtojams bez tīkla, ja 00 notebook pieejams lokālais recipes.csv (citādi GitHub momentuzņēmums). 00 saglabā recipes_demo.db darba mapē, pārējie galvenie notebook izmanto pagaidu mapes. Atsevišķās INSERT šūnas nav obligāti atkārtojamas.

00, 04 notebook un 09_pandas_sql_live.py lokāli: `python -m pip install -r lessons/10_sqlite/requirements-analysis.txt`. Colab parasti pakotnes jau pieejamas. 
Paplašināta pārbaude: `python -m pip install -r lessons/10_sqlite/requirements-verification.txt` un `python lessons/10_sqlite/verify_notebooks.py`.

## Īsie atsauces notebook
- [01_sqlite_basics.ipynb](01_sqlite_basics.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/01_sqlite_basics.ipynb)
- [02_sqlite_data_analysis.ipynb](02_sqlite_data_analysis.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/02_sqlite_data_analysis.ipynb)
Run All izmanto iegultus datus un standarta bibliotēku. Colab darba vide ir īslaicīga; saglabā savu datubāzi ārpus tās.

## Atsauces
[Python sqlite3](https://docs.python.org/3/library/sqlite3.html) · [SQLite SQL](https://sqlite.org/lang.html) · [2024/25 notebook](https://github.com/ValRCS/Python_RTU_2024_25/blob/main/topic_16_road_ahead/sql_lite.ipynb).

## SQL darbnīca pārlūkā
[Īsts SQLite (sql.js 1.13.0)](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#sql-playground) ar 5 uzdevumiem, 3 lietotājiem un 50 receptēm. Izpilde izolētā Web Worker; CDN ielādējas tikai pēc pogas nospiešanas. Ja CDN nav pieejams, sešas līdzšinējās laboratorijas un notebook turpina darboties. Neko nesaglabā serverī.

## Padziļināti — pēc izvēles
Interaktīvajā lapā ir 13 aizveramas papildtēmas: [SQLite mērogs](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-sqlite-scale), [SQL un Pandas grupēšana](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-groupby), [logu funkcijas](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-windows), [indeksi](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-indexes) un citas.
- [07_advanced_sql_exploration.ipynb](07_advanced_sql_exploration.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/07_advanced_sql_exploration.ipynb) — NULL, agregāti, logu funkcijas, STRICT, JSON, FTS5, ACID/WAL, backup un 100 000 rindu indeksu eksperiments. Nepieciešams pandas; nav tīkla pieprasījumu. Funkcijas, kas atkarīgas no SQLite būves, pārbauda notebook. Šis nav obligātais materiāls.

## Ārējie datubāzu pārlūki (pēc izvēles)
[Pamācība un vizuālais Query Builder](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-viewers). Pēc 00 notebook atver recipes_demo.db ar [SQLite Viewer Web](https://sqliteviewer.app/) vai [SQLite Lab](https://sqlitelab.com/workspace/); lokāli — [DB Browser for SQLite](https://sqlitebrowser.org/) vai [DBeaver Community](https://dbeaver.io/). DBeaver [SQLite savienojuma ceļvedis](https://dbeaver.com/docs/dbeaver/Database-driver-SQLite/). Pilnais Visual Query Builder ir komerciālajos DBeaver izdevumos; kursa veidotājs ģenerē SELECT un pārsūta to uz esošo SQL darbnīcu. Izmanto publiskus kursa datus un rediģē tikai kopiju.

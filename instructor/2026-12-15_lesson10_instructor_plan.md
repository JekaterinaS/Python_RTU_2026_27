# 10. nodarbība — Datu bāzes un SQL (paplašināts plāns)

2026-12-15, 17:45–21:40. [Studentu lapa](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/) · [Materiāli](../lessons/10_sqlite/README.md) · [Dzīvā programmēšana](../lessons/10_sqlite/live_coding/README.md).
- [00 — CSV → SQLite → Pandas](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/00_csv_to_sqlite_quickstart.ipynb) — demonstrē pirms 4. sadaļas.
- [Galvenā lekcijas pamācība](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/03_sqlite_complete_tutorial.ipynb)
- [API → Pandas → SQLite](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/04_api_json_pandas_sqlite.ipynb)
- [Relācijas, JOIN un indeksi](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/05_relational_databases.ipynb)
- [Patstāvīgais darbs ar pašpārbaudi](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/06_lesson10_independent_practice.ipynb)

Pirms nodarbības: pārbaudi `python -c "import sqlite3; print(sqlite3.sqlite_version)"`, izvēlies pareizo Jupyter kodolu, pārbaudi 00, 03 un 04 Run All, palaid 01–03 skriptus ar tīru demonstrācijas failu. Ja Pandas nav pieejams, izmanto standarta bibliotēku un 02 notebook. Visi pamata dati bez tīkla, ja 00 pieejams lokālais recipes.csv; citādi 00 nolasa GitHub momentuzņēmumu. Nepieprasi API atslēgas.

| Laiks | Darbs |
|---|---|
| 17:45–18:00 | CSV/JSON/API/Pandas atkārtojums; kāpēc datubāze? |
| 18:00–18:10 | 3. sadaļa un 00 notebook: CSV → DataFrame → SQLite → DataFrame (pirms shēmas) |
| 18:10–18:25 | 4. sadaļa; 03 notebook 1–5, shēma, cursor, tuple; lokālie skripti 01–03 pēc tempa |
| 18:25–18:50 | 03 notebook 6–10; SELECT/WHERE/ORDER BY/GROUP BY laboratorijas |
| 18:50–19:00 | Pārtraukums |
| 19:00–19:30 | 04 notebook: 50 receptes, DataFrame → SQL → DataFrame, salīdzinājums |
| 19:30–19:50 | 03 notebook 11–16; parametri, CRUD, transakcijas, kļūdas |
| 19:50–20:00 | Pārtraukums |
| 20:00–20:25 | JOIN un indeksi; 05 notebook 2–5, 9; pēc tempa |
| 20:25–21:10 | A1–A4 patstāvīgi: 06 notebook vai skripti; B/C ātrākajiem |
| 21:10–21:30 | Risinājumi, pašpārbaude, jautājumi |
| 21:30–21:40 | Pastāvīgais CLI, saikne ar Flask un nākamo nodarbību |

**Minimums:** CREATE TABLE, INSERT, SELECT, WHERE, ORDER BY, GROUP BY, parametri, commit un rollback; JOIN un indeksa koncepts jāpaskaidro, pat ja patstāvīgais relāciju uzdevums jāatliek. Ja grupa atpaliek, samazini 04. notebook līdz vienam filtram un vienai apkopošanai. 05 pilnais piemērs ir papildus, nevis priekšnoteikums.
Kontrolpunkti: 00 notebook (50, 10) abiem DataFrame, True, automātiska shēma bez PK; 5 uzdevumi, nepabeigtie 1,4, grupas (0,2),(1,3), pēc id 4 pabeigšanas 4 pabeigti; receptes 50, SQL/Pandas atlasītie ID un grupas sakrīt. 05 FK pārbaude tukša, indekss nemaina rezultātu. 06 tukšs TODO rāda mājienu, nevis izpildītu uzdevumu.
Kļūdas: OperationalError — sintakse vai nepareizs fails/tabula; ProgrammingError — parametru skaits; IntegrityError — PK/FK/CHECK; aizmirsts commit — atver failu vēlreiz. with db pārvalda darījumu, neaizver savienojumu; closing vai close aizver. UPDATE bez WHERE demonstrē tikai mācību failā un atcel. 
[Instruktora vaicājumu un demonstrāciju špikeris](lesson10_sqlite_cheatsheet.md).
11. nodarbības saikne: lasīšanas Flask maršruts var izmantot database_tools.list_tasks; neatver serveri šīs nodarbības obligātajā daļā.

## Papildtēmas ātrākajiem (neietilpst obligātajā grafikā)
[SQLite mērogs un kalkulators](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-sqlite-scale) — 281 TB / 256 TiB ir teorētisks maksimums, nevis praktisks ieteikums; 1 triljons ir SQLite projekta aplēse. [GROUP BY un Pandas](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-groupby) — demonstrē COUNT(*) pret COUNT(rating), NULL grupēšanu, HAVING. Ja atliek laiks, [logu funkcijas](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-windows) un [indeksi](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-indexes). Visi 13 bloki pēc noklusējuma aizvērti; neietekmē progresu. [07 notebook](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/07_advanced_sql_exploration.ipynb) pēc nodarbības. Pārējais obligātais plāns paliek nemainīgs.

**Pēc izvēles pēc 00 notebook (5 min):** [ārējie SQLite pārlūki](https://valrcs.github.io/Python_RTU_2026_27/lessons/10-sqlite/#bonus-viewers). Atver recipes_demo.db ar SQLite Viewer vai DB4S; parādi 50 rindas, 10 kolonnas un automātisko shēmu. Ja atliek laiks, DBeaver Community SQL redaktors vai kursa Query Builder → SQL darbnīca. Tas neaizstāj 4. sadaļas shēmas skaidrojumu un nav obligāts.

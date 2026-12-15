# SQLite — pasniedzēja špikeris

| Demonstrācija | Vaicājums / pārbaude |
|---|---|
| Faila ceļš | print(Path("tasks.db").resolve()) |
| Shēma | PRAGMA table_info(tasks) |
| Rindas | SELECT * FROM tasks ORDER BY id |
| Filtrs | SELECT id,title FROM tasks WHERE completed = 0 ORDER BY id |
| Apkopošana | SELECT completed,COUNT(*) FROM tasks GROUP BY completed ORDER BY completed |
| Parametrs | db.execute("SELECT * FROM tasks WHERE id = ?", (4,)) |
| UPDATE | SELECT vispirms, tad UPDATE tasks SET completed=1 WHERE id=? |
| Atcelšana | db.execute("DELETE FROM tasks"); db.rollback() |
| Noturība | commit, close, atver tieši to pašu failu |
| Relācijas | PRAGMA foreign_keys=ON pirms transakcijas; LEFT JOIN |
| Indekss | EXPLAIN QUERY PLAN pirms/pēc; rezultāts nemainās |
| Pandas | pd.read_sql_query(sql, db, params=(30, 4.5)) |

**Reset:** notebook Run All atjauno datubāzi. Secīgajam skriptu ceļam no repozitorija saknes: `python lessons/10_sqlite/live_coding/01_create_database_live.py --reset`, tad 02 un 03. Nekad nedzēs svešu datubāzi. 
**Pārbaudes:** 03 pēc INSERT 5, nepabeigtie 1,4; pēc UPDATE 4 pabeigti; pēc rollback 5. 04 50 receptes, SQL un Pandas rezultāti vienādi; 05 ārējo atslēgu pārbaude tukša.
**Jautājumi grupai:** Vai id=4 nozīmē ceturto rindu? Kāpēc (4,) ir kortežs? Kāpēc COUNT(*) un COUNT(kolonna) atšķiras pie NULL? Kas notiek, ja aizmirst ORDER BY? Kāpēc replace var pazaudēt shēmu?
**Rezerves ceļš:** ja Colab vai Pandas nav pieejams, 01–13 atsauces skripti un abi īsie notebook darbojas bez papildu pakotnēm.

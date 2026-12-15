# 10. nodarbība — patstāvīgais darbs (20:20–21:05)

[Sākuma kods](starter.py) · [Risinājumi](solutions.py) · [Papildu uzdevumi](bonus.md).

Izmanto SQLite standarta bibliotēku. Sākuma kodā ir 5 fiktīvi uzdevumi; nav nepieciešams internets. Katru reizi starter.py sāk ar jaunu pagaidu faila datubāzi; notebook A1–A3 izmanto atmiņu, A4 — pagaidu failu.

| Nr. | Uzdevums | Laiks | Pārbaude |
|---|---|---|---|
| A1 | Izveido tasks tabulu: id, user_id, title, completed | 8 min | PRAGMA table_info rāda 4 kolonnas |
| A2 | Ievieto piecus ierakstus ar executemany; nolasi | 10 min | 5 rindas |
| A3 | Atlasi nepabeigtos, kārto pēc id; saskaiti statusus | 12 min | ID 1,4; (0,2),(1,3) |
| A4 | Ar parametru pabeidz id 4; commit, atkārtoti atver failu un pārbaudi | 15 min | 4 pabeigti; id 4 = 1 |

Mājieni: CREATE TABLE IF NOT EXISTS; VALUES (?,?,?,?); WHERE completed=0; GROUP BY completed; UPDATE ... WHERE id=?; vienas vērtības kortežs (4,). A4 lieto pagaidu failu vai savu atsevišķo practice.db, nevis iepriekšējo datubāzi.

Ja pietrūkst laika, pabeidz A1–A3 ar pasniedzēja palīdzību. Ātrākajiem — B un C.

## Notebook ceļš
[Patstāvīgais darbs ar pašpārbaudi](../../lessons/10_sqlite/06_lesson10_independent_practice.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/10_sqlite/06_lesson10_independent_practice.ipynb)
B: izmanto 50 receptes no 9. nodarbības; atlasi līdz 30 min un rating vismaz 4.5, grupē pa virtuvēm, eksportē ar Pandas. C: relācijas un indeksi. Esošie A–C uzdevumi paliek spēkā.

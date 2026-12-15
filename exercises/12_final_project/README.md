# 12. nodarbība — patstāvīgais mini-projekts
Izvēlies A, B vai C (vai savu ideju). Nevajag pildīt visus. Pirms koda uzraksti problēmu, ievadi, izvadi un kontrolrezultātu. 55 min līdz pirmajam kontrolpunktam; 30 min uzlabojumiem un konsultācijām.

## A — pamati
1. [starter.py](starter.py): pabeidz group_totals un salīdzini ar kontrolrezultātu. Palaid no saknes: `python exercises/12_final_project/starter.py`.
2. Ievadi tukšu sarakstu un vienu kategoriju ar vairākiem ierakstiem. Pārbaudi sagaidāmo.
3. Izvēle: uzraksti teksta analizatoru, izmantojot datasets/rainis.txt vai savu publisku tekstu. Saglabā biežākos vārdus.

<details><summary>Kontrolrezultāts un paraugs (pēc mēģinājuma)</summary>

expenses.csv: 10 rindas, 3500 centi; books 1560, food 1350, household 290, transport 300.
```python
def group_totals(rows):
    totals = {}
    for category, cents in rows:
        totals[category] = totals.get(category, 0) + cents
    return totals
```
[Pilnais CLI piemērs](../../lessons/12_final_project/01_expense_summary.py) un [funkcijas](../../lessons/12_final_project/expense_tools.py).
</details>

## B — dati un automatizācija
Pārveido CSV par Pandas DataFrame, grupē un eksportē Excel vai CSV; vai izmanto kursa JSON API/HTML paraugu. Salīdzini vismaz vienu rezultātu ar roku. Pārbaudi, kas notiek, ja kolonna vai vērtība trūkst. Neizmanto privātus datus. Dzīvs API pēc izvēles; nodrošini lokālu paraugu.
[Notebook](../../lessons/12_final_project/01_complete_data_pipeline.ipynb) · [V2](../../lessons/12_final_project/02_expense_report.py).

## C — integrācija
Importē datus SQLite un izveido filtrējamu HTML un JSON skatu; vai izveido citu vairāku komponentu risinājumu. Pārbaudi atkārtotu importu (bez dublikātiem), vienu filtru, tukšu rezultātu. Flask tikai localhost.
[V3](../../lessons/12_final_project/03_expense_database.py) · [V4](../../lessons/12_final_project/expense_dashboard/app.py).

## Noslēgumā
Pārbaudi divas ievades un vienu robežgadījumu; dokumentē palaišanu ar [README sagatavi](../../projects/TEMPLATE.md). Parādi programmu un paskaidro koda izvēli; ja izmantoji MI, pārbaudi kodu un norādi palīdzību atbilstoši kursa nosacījumiem. [Projekta katalogs](../../projects/README.md).


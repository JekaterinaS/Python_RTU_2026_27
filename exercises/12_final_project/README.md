# 12. nodarbība — 40 minūšu praktiskais darbs

Izvēlies vienu ceļu. Pirmās 5 minūtes velti mērķim, 20 kodam, 10 pārbaudēm un 5 skaidrojumam. Sāc [Colab darba burtnīcā](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/03_final_project_workbook.ipynb) vai lejupielādē [starter.py](starter.py) un [expenses.csv](../../datasets/expenses.csv) vienā mapē ar GitHub pogu “Download raw file”. Šajā mapē izpildi `python starter.py`. Sākumā redzēsi 10 rindas, 3500 centus un tukšu vārdnīcu.

## A — seko piemēram

1. [starter.py](starter.py): pabeidz group_totals un salīdzini ar kontrolrezultātu. Palaid no saknes: `python exercises/12_final_project/starter.py`.
2. Ievadi tukšu sarakstu un vienu kategoriju ar vairākiem ierakstiem. Pārbaudi sagaidāmo.
3. Pievieno trīs izdomātus pirkumus. Pirms palaišanas aprēķini jauno summu. Atjauno datus un pārbaudi vidējo (350 centi), lielāko pirkumu (1200) un pārtikas pirkumu skaitu (5).
4. Izvēle: uzraksti teksta analizatoru, izmantojot datasets/rainis.txt vai savu publisku tekstu. Saglabā biežākos vārdus.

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

## B — paplašini piemēru

Izvēlies vienu iespēju. Pievieno kategorijas filtru un pārbaudi transportu (2 pirkumi, 300 centi) un nezināmu kategoriju. Vari arī izveidot diagrammu vai mēneša kopsavilkumu no [trim 11. nodarbības failiem](../../datasets/lesson11). Tur ir 9 darījumi par 70 EUR.

Pārveido CSV par Pandas DataFrame, grupē un eksportē Excel vai CSV; vai izmanto kursa JSON API/HTML paraugu. Salīdzini vismaz vienu rezultātu ar roku. Pārbaudi, kas notiek, ja kolonna vai vērtība trūkst. Neizmanto privātus datus. Dzīvs API pēc izvēles; nodrošini lokālu paraugu.
[Notebook](../../lessons/12_final_project/01_complete_data_pipeline.ipynb) · [V2](../../lessons/12_final_project/02_expense_report.py).

## C — izveido savu risinājumu

Izvēlies savu ideju vai [kataloga piemēru](../../projects/README.md). Sāc ar vienu funkciju un divām ievadēm. Ja turpini esošu darbu, izvēlies vienu papildinājumu, piemēram, SQL filtru, jaunu Flask maršrutu vai Expense klasi.

Importē datus SQLite un izveido filtrējamu HTML un JSON skatu; vai izveido citu vairāku komponentu risinājumu. Pārbaudi atkārtotu importu (bez dublikātiem), vienu filtru, tukšu rezultātu. Flask tikai localhost.
[V3](../../lessons/12_final_project/03_expense_database.py) · [V4](../../lessons/12_final_project/expense_dashboard/app.py).

## Noslēgumā
Pārbaudi divas ievades un vienu robežgadījumu. Paskaidro, ko mainīji.

<details><summary>Ja kursā paredzēts noslēguma projekts</summary>

Dokumentē palaišanu ar [README sagatavi](../../projects/TEMPLATE.md). Parādi programmu un paskaidro koda izvēli; ja izmantoji MI, pārbaudi kodu un norādi palīdzību atbilstoši kursa nosacījumiem. [Projekta katalogs](../../projects/README.md).
</details>

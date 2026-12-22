# No trim pirkumiem līdz lietotnei

Sāc ar tukšu izdevumi.py. Pēc katra soļa paredzi rezultātu un tikai tad palaid. Ja atpaliec, atver attiecīgo pilno failu. No kursa saknes, piemēram, `python lessons/12_final_project/live_coding/steps/01_variables.py`. Bez repozitorija saglabā nepieciešamo CSV blakus 05 vai 06. Papildu pakotnes šiem soļiem nav vajadzīgas.

| Solis | Ko rakstīt vai mainīt | Kontrole |
|---|---|---|
| [01](steps/01_variables.py) | Trīs cenas centos. Kas jāpārraksta ceturtajam pirkumam? | 530 |
| [02](steps/02_loop.py) | Saraksts un cikls. Pievieno 100, tad noņem. | 530 → 630 → 530 |
| [03](steps/03_function.py) | Iznes aprēķinu funkcijā. Aizstāj return ar print un pārbaudi, kas notiek ar assert. Atjauno return. | Tukšam sarakstam 0 |
| [04](steps/04_categories.py) | Pievieno kategorijas. Aizstāj pieskaitīšanu ar piešķiršanu. Pievieno `assert totals["food"] == 380`, tad izlabo kodu. | 165 kļūdaini, pareizi 380 |
| [05](steps/05_csv.py) | Saglabā grupēšanu, pievieno [CSV](../../../datasets/expenses.csv) lasīšanu. Šeit pieņemam iepriekš pārbaudītas summas. | 10 un 3500 |
| [06](steps/06_validation.py) | Izmēģini [bojāto CSV](../../../datasets/expenses_invalid.csv). Atsevišķi pārbaudi summu. | 2 derīgi, 575 centi, 4 kļūdas |
| [07](steps/07_object.py) | Pārveido vienu vārdnīcu par objektu un izveido otru instanci. | food 2.15 |

## Pāreja uz pilnajām programmām

Atver [expense_tools.py](../expense_tools.py). Salīdzini parse_cents ar 06 un summarize ar 04. V1 tos importē. Saglabā vienu aprēķina rezultātu kā kontroli V2 un V3, tad palaid V4. [Komandas un instalācija](../README.md).

Papildu demonstrācijas — [sadalīšana](01_problem_decomposition.py), [funkcija](02_refactoring_live.py), [traceback](03_debugging_live.py), [unittest](04_testing_live.py), [mantošana un polimorfisms](05_oop_bonus.py).

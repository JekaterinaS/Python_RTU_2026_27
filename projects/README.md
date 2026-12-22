# Praktisko darbu un projektu idejas

Var sekot piemēram, to papildināt vai veidot savu risinājumu. Grūtības līmenis tabulā raksturo ideju. Formāla iesniegšana atkarīga no grupas nosacījumiem.
**Mērķis:** izveidot nelielu, patstāvīgi palaižamu Python programmu, kas atrisina saprotamu praktisku problēmu. Skaidrs rezultāts, nevis obligāti daudz koda vai ārējās bibliotēkas.

## Izvēlies savu projektu
| Projekts | Līmenis | Minimālais rezultāts | Paplašinājums |
|---|---|---|---|
| Izdevumu analizators | A | CSV kopsumma un kategorijas | Filtrs, Excel |
| Tekstu analizators | A | Rindas, vārdi, biežumi | CSV eksports |
| Uzdevumu saraksts | A–B | Pievieno, apskata, saglabā JSON/SQLite | Pabeigto atlase |
| Excel atskaite | B | Apvieno 3 CSV, grupē, eksportē | Diagramma |
| Latvijas laikapstākļi | B | Atrod siltāko no četrām stundām | Dzīvs API ar timeout |
| Tīmekļa datu apkopotājs | B | Atlasa datus no lokāla HTML parauga | Atļauts tiešsaistes avots |
| Recepšu datubāze | B–C | Importē JSON, grupē SQL | Parametrizēts filtrs |
| Flask datu panelis | C | HTML un JSON no vieniem datiem | Filtrs, HTTP testi |

A — pamati; B — papildu dati vai bibliotēkas; C — vairāku komponentu integrācija. Līmenis nav atzīme; pabeigts A ir labāks par nepabeigtu C. Flask, Pandas, SQLite un GitHub konts nav obligāti visiem. Var izvēlēties savu ideju, ja to iespējams droši demonstrēt.

Datu avoti: [expenses.csv](../datasets/expenses.csv), [rainis.txt](../datasets/rainis.txt), [uzdevumu JSON](../datasets/api_todos_sample.json), [mēnešu CSV](../datasets/lesson11), [laikapstākļu JSON](../datasets/api_weather_sample.json), [grāmatu HTML](../datasets/book_catalog.html), [recepšu JSON](../datasets/api_recipes_sample.json). [12. nodarbība](../lessons/12_final_project/README.md) piedāvā vienu projektu četrās versijās.

<details><summary>Ja kursā paredzēts noslēguma projekts</summary>

## Ieteiktā gaita
- Līdz 5. nodarbībai: izvēlies problēmu, ievadi/izvadi.
- 6.–9. nodarbība: izveido mazāko strādājošo versiju, pēc vēlēšanās papildini ar failiem/API.
- 10.–11. nodarbība: pārbaudi kļūdas, sakārto programmu, sagatavo demonstrāciju.
- 12. nodarbība: pabeidz, pārbaudi, parādi un izskaidro lēmumus. Ja vēl neesi sācis, izvēlies A starteri.

## Demonstrācijas kontrolsaraksts
Kādu problēmu programma risina? Kā to palaist? Kādu ievadi pieņem? Parādi divus rezultātus un vienu kļūdas/robežgadījumu. Paskaidro galvenās koda daļas, ko pārveidoji un ko uzlabotu. Neatklāj paroles, API atslēgas, personas datus vai privātus dokumentus. Norādi izmantotos avotus un MI palīdzību atbilstoši kursa nosacījumiem.

## Ieteikta pašvērtējuma skala
Funkcionalitāte 30%, izpratne 25%, struktūra 15%, testi/kļūdas 15%, dokumentācija 10%, demonstrācija 5%. **Nav oficiāli apstiprināta punktu skala**; vērtēšana jāsaskaņo ar kursa organizatoru.

[README paraugs](TEMPLATE.md) · [Patstāvīgais darbs](../exercises/12_final_project/README.md).
</details>

# 11. nodarbība — 17.12.2026
Mērķis: automatizēt failu apstrādi, palaist lokālu Flask lietotni un sasaistīt to ar SQLite. Neuzspiest Flask mini-projektam.
| Laiks | Darbs |
|---|---|
|17:45–18:00| Atkārtojums un automatizācijas ieguvumi |
|18:00–18:40| glob, CSV, 00/01 notebook, Excel |
|18:40–19:05| argparse, dry-run, logging, plānošana |
|19:05–19:15| Pārtraukums |
|19:15–19:45| Flask instalācija, localhost, routes |
|19:45–20:20| Jinja, JSON API, SQLite dashboard |
|20:20–20:30| Pārtraukums |
|20:30–21:10| A vai B patstāvīgais darbs |
|21:10–21:40| Risinājumi, kļūdas, mini-projekta gatavība |
Kontrolpunkti: 9 rindas/70 EUR; 5 uzdevumi/3 pabeigti; aktīvie 1,4. Demonstrē 400,404,405. Pēc katra servera Ctrl+C. Ja ports aizņemts, CLI --port 5001 (skat. špikeri); ja instalācija neizdodas, test-client notebook citā vidē un simulācijas. Papildu tēmas nav obligātas. 
[Špikeris](lesson11_flask_cheatsheet.md) · [Dzīvā programmēšana](../lessons/11_automation_flask/live_coding/README.md).

## Demonstrāciju secība

[Atver interaktīvo lapu](https://valrcs.github.io/Python_RTU_2026_27/lessons/11-automation-flask/). Atveramās papildtēmas atstāj patstāvīgai izpētei. Visu nodarbību atkārto trīs jautājumus. Kas ierosina darbu? Ko dara Python? Kur nonāk rezultāts?

1. **18.00 · 2.–3. sadaļa.** Vispirms prognozē, vai arhīvs jāiekļauj failu atlasē. Pirmajā attēlā izseko grāmatām (10 + 15 + 5). Parādi 9 rindas lapā “Dati” un 3 rindas lapā “Kopsavilkums”. Excel veido 03. skripts, CSV veido 05. skripts.
2. **18.40 · 4.–5. sadaļa.** Parādi 05 ar `--dry-run`, tad ar jaunu faila nosaukumu un vēlreiz ar to pašu. Kāpēc kļūda pasargā iepriekšējo atskaiti? Pirms pārtraukuma salīdzini abas laika līnijas. Serveri palaiž vienreiz, funkciju izsauc atkārtoti. Pēc pārtraukuma mainām datu kopu.
3. **19.15 · 6.–8. sadaļa.** Velti 5 minūtes arhitektūras attēlam, 10 minūtes servera palaišanai un 15 minūtes maršrutiem. Sāc ar 06, divreiz atver sākumlapu, atrodi abus GET terminālī. Apturi ar Ctrl+C un palaid 07. Salīdzini `/hello/Anna` un `/search?q=Rīga`. Adrešu attēlā pavaicā, vai ID 1 nozīmē to pašu, ko completed=1.
4. **19.45 · 9.–10. sadaļa.** Vispirms 09 (8 minūtes), tad 08 (7 minūtes). Pievieno ceturto vārdu un apskati lapas pirmkodu. 08 atver tieši `/api/tasks`, jo sakne dod 404. Atstāj serveri pirmajā terminālī, palaid klientu otrajā. Salīdzini False, “Aktīvs” un false attēlā.
5. **20.00 · 11. sadaļa.** Panelim 15 minūtes. Atver `/?completed=0` un `/api/tasks?completed=0` divās cilnēs. Izmanto diagrammas četras pogas, maini filtru un salīdzini ID. Kāpēc statistika virs saraksta nemainās? Pēdējās 5 minūtēs simulatorā izvēlies nederīgu filtru, neesošu ID un POST. Kurā gadījumā API pārtrauc darbu pirms SQL?
6. **20.30 · 12. sadaļa.** Saglabā 40 minūtes vienam uzdevumam. A var sākt ar 03. piezīmju grāmatu vai starter.py, B ar 06. skriptu un trim saviem ierakstiem. Noslēgumā lūdz parādīt komandu, divus rezultātus un vienu kļūdu. Ja pietrūkst laika pirms pārtraukuma, parādi gatavus 09 un 08 piemērus.

**Kā salīdzināt rezultātus.** 08. skriptā ir divi uzdevumi bez filtra. 02. piezīmju grāmatā ir divi uzdevumi ar filtru (aktīvs ID 1). Panelī ir pieci uzdevumi ar filtru (aktīvie ID 1 un 4). Simulatorā vienmēr pārbaudi, kura lietotne izvēlēta.

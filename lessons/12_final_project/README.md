# 12. nodarbība — No Python skripta līdz lietotnei
**Datums:** 2026. gada 22. decembris, 17:45–21:40.

[Interaktīvā lapa](https://valrcs.github.io/Python_RTU_2026_27/lessons/12-final-project/) · [Projekti](../../projects/README.md) · [Uzdevumi](../../exercises/12_final_project/README.md) · [Dzīvā programmēšana](live_coding/README.md).

## Ar ko sākt?

Izvēlies vienu ceļu. A — seko [septiņiem soļiem](live_coding/README.md). B — papildini piemēru ar filtru vai diagrammu. C — izveido savu risinājumu. Noslēguma projektu iesniedz tikai tad, ja to paredz grupas prasības. Pēc darba izvēlies [nākamo soli](https://valrcs.github.io/Python_RTU_2026_27/lessons/12-final-project/#road).

## Sasniedzamie rezultāti
- Definēt praktisku problēmu, ievadi, izvadi un pārbaudāmu rezultātu.
- Izvēlēties atbilstošus rīkus no 1.–11. nodarbības; izveidot minimālu strādājošu programmu.
- Sadalīt kodu funkcijās, validēt datus, pārbaudīt normālu un kļūdainu ievadi.
- Dokumentēt palaišanu un demonstrēt rezultātu.
- Izskaidrot turpmākos mācīšanās virzienus; izveidot vienu klases instanci un izsaukt metodi.

## Viens piemērs četrās versijās
No repozitorija saknes (macOS/Linux, ja nepieciešams, lieto python3). V1/V3 neprasa pip. V2 un V4 ir paplašinājumi.
```bash
python lessons/12_final_project/01_expense_summary.py
python -m pip install -r lessons/12_final_project/requirements-analysis.txt
python lessons/12_final_project/02_expense_report.py
python lessons/12_final_project/03_expense_database.py
python -m pip install -r lessons/12_final_project/expense_dashboard/requirements.txt
python lessons/12_final_project/expense_dashboard/app.py
```
V4: atver http://127.0.0.1:5000/; JSON: /api/summary?category=food; apturi Ctrl+C. V3 jāpalaiž pirms V4. Flask tikai localhost, bez debug. Excel un SQLite rezultāti atrodas output/lesson12/; atkārtota palaišana pārraksta tikai mācību rezultātus (SQLite expenses tabulu transakcijā), ne avotus. V4 tikai lasa. Neizmanto šo DB ceļu privātiem datiem.
Kontrolrezultāts: 10 rindas, 35.00 EUR; books 15.60, food 13.50, household 2.90, transport 3.00. Veseli centi novērš float noapaļošanas kļūdas.
```bash
python lessons/12_final_project/01_expense_summary.py datasets/expenses_invalid.csv
```
2 derīgas rindas (5.75 EUR), 4 noraidītas, exit code 2; negatīvas summas neatbalsta šī projekta politika. Nederīgs fails vai shēma: exit code 1.

## Notebook — lokāli un Colab
- [Kursa atkārtojums](00_python_course_review.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/00_python_course_review.ipynb)
- [Datu apstrādes cikls](01_complete_data_pipeline.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/01_complete_data_pipeline.ipynb)
- [Testēšana un atkļūdošana](02_testing_and_debugging.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/02_testing_and_debugging.ipynb)
- [Projekta darba burtnīca](03_final_project_workbook.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/03_final_project_workbook.ipynb)
- [Vides temati medijos](04_real_world_data_analysis.ipynb) · [Colab](https://colab.research.google.com/github/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/04_real_world_data_analysis.ipynb)

04 ir izvēles pilotpētījums ar astoņu reālu publikāciju manuāli anotētiem metadatiem. Tiešsaistes meklēšanai vajag savu Guardian API atslēgu. Pēc noklusējuma tīkla pieprasījumu nav.

01 izmanto iekļautu kursa CSV kopiju, nevis dzīvu API. Pagaidu faili tiek iztīrīti; saglabā savu atskaiti atsevišķi, ja vajag. Pārējiem notebook ārējas pakotnes nav nepieciešamas; lokālajam Jupyter kodolam nepieciešams ipykernel. Colab, ja pakotņu trūkst, izpildi `%pip install pandas openpyxl matplotlib`.

## Pārbaudes
```bash
python -m unittest discover -s lessons/12_final_project -p test_expense_tools.py -v
python -m pip install -r lessons/12_final_project/expense_dashboard/requirements.txt
python -m unittest discover -s lessons/12_final_project -p test_dashboard.py -v
python -m pip install -r lessons/12_final_project/requirements-analysis.txt -r lessons/12_final_project/requirements-verification.txt
python lessons/12_final_project/verify_notebooks.py
python lessons/12_final_project/verify_page.py
node --check docs/assets/js/lesson12.js
node --test tests/test_lesson12.js
```
Pārlūka integrācijas pārbaude CI: Playwright (Chromium). Python piemēriem Node.js nav nepieciešams.

## Tālāk
[2024/25 Road Ahead](https://github.com/ValRCS/Python_RTU_2024_25/tree/main/topic_16_road_ahead) · [Python dokumentācija](https://docs.python.org/3/) · [Syllabus](https://digitalasprasmes.lv/module_nva/python.php).


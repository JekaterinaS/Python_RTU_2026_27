# 12. nodarbības špikeris
- Problēma → ievade/izvade → MVP → pārbaude → uzlabojums.
- V1: `python lessons/12_final_project/01_expense_summary.py`; V3: `python lessons/12_final_project/03_expense_database.py`. V2/V4 instalācija [README](../lessons/12_final_project/README.md).
- 3500 centi, 10 rindas; books 1560/2; food 1350/5; household 290/1; transport 300/2.
- Nederīgais CSV: 575 centi, 2 rindas, 4 kļūdas. Atšķir nederīgu ievadi no izņēmuma un loģikas kļūdas.
- `python -m unittest discover -s lessons/12_final_project -p test_expense_tools.py -v`; Flask: test_dashboard.py.
- Breakpoint → Step Over → Variables; pārbaudi interpreter, cwd, encoding, traceback.
- Demonstrācija: problēma, palaišana, 2 piemēri, robežgadījums, izskaidrojums. Neprasīt Flask vai GitHub kontu.
- Neizvietot Flask izstrādes serveri publiski; nepublicēt privātus datus. Atkārtots imports tikai atsevišķā mācību DB.

## Ja kāds atpaliek

- [Patstāvīgi palaižami soļi](../lessons/12_final_project/live_coding/README.md) — 01–03 dod 530, 04 dod food 380, 05 pāriet uz 3500, 06 uz bojāto paraugu, 07 parāda objektu.
- 20.15 — A seko, B paplašina, C veido savu. 20.40 — sāc pārbaudes. 20.50 — izskaidro rezultātu.
- 21.05 — astoņi turpmākie virzieni, MI testa pārbaude un 30 dienu plāns. Ja grupai paredzēti vērtējami darbi, izmanto [alternatīvo grafiku](2026-12-22_lesson12_instructor_plan.md).

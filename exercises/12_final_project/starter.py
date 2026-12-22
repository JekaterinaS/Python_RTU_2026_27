"""Sākuma kods — papildini TODO, tad atkomentē pārbaudes."""
import csv
from decimal import Decimal
from pathlib import Path

SAMPLE = Path(__file__).with_name("expenses.csv")
if not SAMPLE.is_file():
    SAMPLE = Path(__file__).resolve().parents[2] / "datasets" / "expenses.csv"

def read_rows():
    with SAMPLE.open(encoding="utf-8", newline="") as stream:
        return [(r["category"], int(Decimal(r["amount_eur"]) * 100))
                for r in csv.DictReader(stream)]

def group_totals(rows):
    # TODO: izveido vārdnīcu un saskaiti centus katrai kategorijai.
    return {}

if __name__ == "__main__":
    rows = read_rows()
    print(len(rows), "rindas;", sum(cents for _, cents in rows), "centi")
    print(group_totals(rows))
    # Pēc TODO pabeigšanas atkomentē:
    # assert group_totals([]) == {}
    # assert group_totals([("food", 100), ("food", 200)]) == {"food": 300}
    # assert sum(group_totals(rows).values()) == 3500


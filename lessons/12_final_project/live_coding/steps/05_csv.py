"""Pilns CSV fails. Nomaini tikai datu avotu. Sāc ar pārbaudītu mācību failu."""
import csv
from decimal import Decimal
from pathlib import Path

path = Path(__file__).with_name("expenses.csv")
if not path.exists():
    path = Path(__file__).resolve().parents[4] / "datasets" / "expenses.csv"

records = []
with path.open(encoding="utf-8-sig", newline="") as stream:
    for row in csv.DictReader(stream):
        cents = int(Decimal(row["amount_eur"]) * 100)
        records.append({"category": row["category"], "amount_cents": cents})


def summarize(records):
    totals = {}
    for row in records:
        key = row["category"]
        totals[key] = totals.get(key, 0) + row["amount_cents"]
    return totals


totals = summarize(records)
print(len(records), sum(totals.values()))
print(totals)

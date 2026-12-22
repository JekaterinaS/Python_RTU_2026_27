"""Bojātas rindas. Noraidi kļūdainās rindas. Izskaiti gan derīgos ierakstus, gan kļūdas."""
import csv
from decimal import Decimal, InvalidOperation
from pathlib import Path

path = Path(__file__).with_name("expenses_invalid.csv")
if not path.exists():
    path = Path(__file__).resolve().parents[4] / "datasets" / "expenses_invalid.csv"


def parse_cents(text):
    try:
        amount = Decimal(text or "")
    except InvalidOperation as error:
        raise ValueError("Nav skaitlis") from error
    if not amount.is_finite() or not 0 <= amount <= 10_000_000:
        raise ValueError("Nederīga summa")
    cents = amount * 100
    if amount != Decimal(int(cents)) / 100:
        raise ValueError("Nepilns cents")
    return int(cents)


amounts = []
errors = []
with path.open(encoding="utf-8-sig", newline="") as stream:
    for number, row in enumerate(csv.DictReader(stream), 2):
        try:
            amounts.append(parse_cents(row["amount_eur"]))
        except ValueError as error:
            errors.append((number, str(error)))

print(len(amounts), sum(amounts), len(errors))
print(errors)
assert sum(amounts) == 575

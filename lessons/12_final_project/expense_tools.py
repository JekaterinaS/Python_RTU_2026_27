"""Izdevumu piemērs: tīras funkcijas, validācija un CSV (bez pip)."""
import csv
from decimal import Decimal, InvalidOperation
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SAMPLE = ROOT / "datasets" / "expenses.csv"
OUTPUT = ROOT / "output" / "lesson12"

def parse_cents(value):
    """Šajā mācību piemērā atļauti nenegatīvi, galīgi EUR ar līdz 2 zīmēm."""
    try:
        amount = Decimal(str(value).strip())
        if not amount.is_finite() or amount < 0 or amount > 10_000_000:
            raise ValueError("Summai jābūt galīgai, nenegatīvai un ne lielākai par 10 miljoniem EUR")
        cents = amount * 100
        if cents != cents.to_integral_value() or amount != Decimal(int(cents)) / 100:
            raise ValueError("Nepieciešami veseli centi un saprātīga summa")
        return int(cents)
    except (InvalidOperation, TypeError) as error:
        raise ValueError("Nederīga summa") from error

def load_expenses(path=SAMPLE):
    """Atgriež (derīgās rindas, kļūdu saraksts); avotu nemaina."""
    records, errors = [], []
    with Path(path).open(encoding="utf-8-sig", newline="") as stream:
        reader = csv.DictReader(stream)
        if not {"category", "amount_eur"}.issubset(reader.fieldnames or []):
            raise ValueError("CSV vajag category un amount_eur kolonnas")
        for number, row in enumerate(reader, 2):
            try:
                category = (row["category"] or "").strip()
                if not category:
                    raise ValueError("Tukša kategorija")
                records.append({"date": row.get("date") or "",
                                "category": category,
                                "description": row.get("description") or "",
                                "amount_cents": parse_cents(row["amount_eur"])})
            except ValueError as error:
                errors.append(f"{number}. rinda: {error}")
    return records, errors

def calculate_total(amounts):
    """Summē veselus centus, tukša ievade dod 0."""
    return sum(amounts)

def summarize(records):
    totals = {}
    for record in records:
        category = record["category"]
        totals[category] = totals.get(category, 0) + record["amount_cents"]
    return dict(sorted(totals.items()))

def euros(cents):
    return f"{Decimal(cents) / 100:.2f}"


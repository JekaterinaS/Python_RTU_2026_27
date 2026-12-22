import csv
from decimal import Decimal, InvalidOperation
from pathlib import Path


def parse_cents(value: str) -> int:
    """Pārvērš eiro summu veselos centos, lai izvairītos no float kļūdām."""
    cleaned = value.strip().replace(",", ".")
    try:
        amount = Decimal(cleaned)
    except InvalidOperation as exc:
        raise ValueError(f"Nederīga summa: {value!r}") from exc
    if amount < 0:
        raise ValueError(f"Summa nevar būt negatīva: {value!r}")
    return int((amount * 100).to_integral_value())


def load_expenses(csv_path: Path):
    """Nolasa izdevumus no CSV faila un atdala kļūdainās rindas."""
    records = []
    errors = []

    with csv_path.open(encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        for line_num, row in enumerate(reader, start=2):
            try:
                cents = parse_cents(row["amount_eur"])
                records.append(
                    {
                        "date": row["date"].strip(),
                        "item": row["item"].strip(),
                        "category": row["category"].strip() or "citi",
                        "amount_cents": cents,
                    }
                )
            except ValueError as err:
                errors.append(f"Rinda {line_num}: {err}")

    return records, errors


def summarize_by_category(records: list[dict]) -> dict[str, int]:
    """Saskaita izdevumus pa kategorijām."""
    totals: dict[str, int] = {}
    for row in records:
        category = row["category"]
        totals[category] = totals.get(category, 0) + row["amount_cents"]
    return totals


def format_eur(cents: int) -> str:
    return f"{cents / 100:.2f} EUR"


def main():
    csv_path = Path(__file__).with_name("expenses.csv")
    if not csv_path.exists():
        print(f"Fails nav atrasts: {csv_path}")
        return

    records, errors = load_expenses(csv_path)
    category_totals = summarize_by_category(records)
    grand_total = sum(category_totals.values())

    print("=== NEDĒĻAS IZDEVUMU PĀRSKATS ===")
    print(f"Apstrādāti derīgi ieraksti: {len(records)}")
    print("-" * 34)
    for category, cents in sorted(category_totals.items()):
        print(f"{category:<15} {format_eur(cents):>12}")
    print("-" * 34)
    print(f"{'KOPĀ':<15} {format_eur(grand_total):>12}")

    if errors:
        print("\nBrīdinājumi (izlaistās rindas):")
        for err in errors:
            print(f" - {err}")


if __name__ == "__main__":
    main()

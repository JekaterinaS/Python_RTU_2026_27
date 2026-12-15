"""V1 — termināļa atskaite; palaid no jebkuras mapes."""
import argparse
from expense_tools import SAMPLE, load_expenses, calculate_total, summarize, euros

def main():
    parser = argparse.ArgumentParser(description="Izdevumu kopsavilkums")
    parser.add_argument("csv", nargs="?", default=SAMPLE)
    args = parser.parse_args()
    try:
        records, errors = load_expenses(args.csv)
    except (OSError, ValueError) as error:
        parser.exit(1, f"Kļūda: {error}\n")
    for category, cents in summarize(records).items():
        print(f"{category}: {euros(cents)} EUR")
    print(f"Rindas: {len(records)}; kopā: {euros(calculate_total(r['amount_cents'] for r in records))} EUR")
    for error in errors:
        print(error)
    return 0 if not errors else 2

if __name__ == "__main__":
    raise SystemExit(main())


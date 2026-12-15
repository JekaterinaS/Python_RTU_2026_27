"""V3 — atkārtoti importējams mācību CSV uz atsevišķu SQLite DB."""
from expense_tools import OUTPUT, load_expenses, euros
from expense_dashboard.database import import_expenses, query_summary

def main():
    rows, errors = load_expenses()
    if errors:
        raise ValueError(errors)
    target = OUTPUT / "expenses.db"
    import_expenses(target, rows)
    for row in query_summary(target):
        print(row["category"], euros(row["amount_cents"]))
    print(target)

if __name__ == "__main__":
    main()


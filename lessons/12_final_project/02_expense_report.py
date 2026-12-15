"""V2 — Pandas grupēšana un Excel atskaite."""
import pandas as pd
from expense_tools import OUTPUT, load_expenses

def main():
    rows, errors = load_expenses()
    if errors:
        raise ValueError(errors)
    frame = pd.DataFrame(rows, columns=["date", "category", "description", "amount_cents"])
    summary = frame.groupby("category", as_index=False)["amount_cents"].sum()
    summary["amount_eur"] = summary["amount_cents"] / 100
    OUTPUT.mkdir(parents=True, exist_ok=True)
    target = OUTPUT / "expenses_report.xlsx"
    with pd.ExcelWriter(target, engine="openpyxl") as writer:
        frame.to_excel(writer, sheet_name="Dati", index=False)
        summary.to_excel(writer, sheet_name="Kopsavilkums", index=False)
    print(summary.to_string(index=False))
    print(target)

if __name__ == "__main__":
    main()


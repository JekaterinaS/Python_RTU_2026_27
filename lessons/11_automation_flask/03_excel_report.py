from pathlib import Path
import pandas as pd
from report_tools import DATA, discover, summarize

paths = discover(DATA)
summarize(paths)  # pārbaudām ievadi pirms datu pārveidošanas
df = pd.concat([pd.read_csv(p).assign(source=p.name) for p in paths], ignore_index=True)
summary = df.groupby("category", as_index=False)["amount"].sum()
output = Path("output/lesson11/report.xlsx")
output.parent.mkdir(parents=True, exist_ok=True)
if output.exists():
    raise FileExistsError(f"Atskaite jau pastāv: {output}")
with pd.ExcelWriter(output, engine="openpyxl") as writer:
    df.to_excel(writer, sheet_name="Dati", index=False)
    summary.to_excel(writer, sheet_name="Kopsavilkums", index=False)
print(summary)
print(output.resolve())

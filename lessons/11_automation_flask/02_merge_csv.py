from report_tools import DATA, discover, summarize
totals, count = summarize(discover(DATA))
print("Rindas:", count)
for category, total in totals.items():
    print(category, total)
print("Kopā:", sum(totals.values()))

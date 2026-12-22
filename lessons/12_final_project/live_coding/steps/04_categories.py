"""Kategorijas. Katram pirkumam saglabā arī tā kategoriju."""
records = [
    {"category": "food", "amount_cents": 215},
    {"category": "transport", "amount_cents": 150},
    {"category": "food", "amount_cents": 165},
]


def summarize(records):
    totals = {}
    for row in records:
        key = row["category"]
        totals[key] = totals.get(key, 0) + row["amount_cents"]
    return totals


totals = summarize(records)
print(totals)
print(sum(totals.values()))

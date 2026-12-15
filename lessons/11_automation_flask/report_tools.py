"""Atkārtoti lietojamas, drošas CSV atskaišu funkcijas."""
import csv
from collections import defaultdict
from decimal import Decimal, InvalidOperation
from pathlib import Path

DATA = Path(__file__).resolve().parents[2] / "datasets" / "lesson11"

def discover(folder):
    folder = Path(folder)
    if not folder.is_dir():
        raise ValueError(f"Nav ievades mapes: {folder}")
    paths = sorted(p for p in folder.glob("*.csv") if p.is_file())
    if not paths:
        raise ValueError("Nav CSV failu")
    return paths

def summarize(paths):
    totals = defaultdict(Decimal)
    count = 0
    for path in paths:
        with Path(path).open(encoding="utf-8-sig", newline="") as stream:
            reader = csv.DictReader(stream)
            if set(reader.fieldnames or []) != {"category", "amount"}:
                raise ValueError(f"Nederīga shēma: {path}")
            for number, row in enumerate(reader, 2):
                try:
                    category = (row["category"] or "").strip()
                    amount = Decimal(row["amount"] or "")
                    if not category or not amount.is_finite() or amount < 0:
                        raise ValueError("Nederīgi dati")
                except (InvalidOperation, ValueError, TypeError) as exc:
                    raise ValueError(f"{path}:{number}: nederīga rinda") from exc
                totals[category] += amount
                count += 1
    return dict(sorted(totals.items())), count

def write_report(totals, destination, *, overwrite=False):
    destination = Path(destination)
    destination.parent.mkdir(parents=True, exist_ok=True)
    with destination.open("w" if overwrite else "x", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream)
        writer.writerow(["category", "total"])
        writer.writerows((key, f"{value:.2f}") for key, value in totals.items())

def run_report(folder, destination, *, dry_run=False, overwrite=False):
    paths = discover(folder)
    destination = Path(destination).resolve()
    if destination in {p.resolve() for p in paths} or destination.is_relative_to(Path(folder).resolve()):
        raise ValueError("Atskaite jāglabā ārpus ievades mapes")
    totals, count = summarize(paths)
    if not dry_run:
        write_report(totals, destination, overwrite=overwrite)
    return totals, count


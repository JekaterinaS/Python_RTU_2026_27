from pathlib import Path
import csv

data = Path(__file__).resolve().parents[2] / "datasets" / "lesson11"
paths = sorted(data.glob("*.csv"))
print(paths)
# TODO: nolasi failus ar csv.DictReader, apkopo summas un saglabā output/ mapē.
# Kontrolsumma: 70 EUR.

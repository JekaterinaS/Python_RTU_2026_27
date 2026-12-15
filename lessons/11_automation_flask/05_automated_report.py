import argparse
import logging
from pathlib import Path
from report_tools import DATA, run_report

def main():
    parser = argparse.ArgumentParser(description="Izdevumu CSV atskaite")
    parser.add_argument("--input", type=Path, default=DATA)
    parser.add_argument("--output", type=Path, default=Path("output/lesson11/report.csv"))
    parser.add_argument("--dry-run", action="store_true")
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args()
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    try:
        totals, count = run_report(args.input, args.output, dry_run=args.dry_run, overwrite=args.overwrite)
    except (OSError, ValueError) as exc:
        logging.error("%s", exc)
        return 1
    logging.info("Rindas: %s; kopā: %.2f EUR; dry-run: %s", count, sum(totals.values()), args.dry_run)
    return 0

if __name__ == "__main__":
    raise SystemExit(main())

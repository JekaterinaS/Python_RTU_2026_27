"""V4 — localhost Flask: HTML un JSON no vienas datubāzes."""
from pathlib import Path
from flask import Flask, render_template, request
try:
    from .database import query_summary
except ImportError:
    from database import query_summary

DEFAULT_DB = Path(__file__).resolve().parents[3] / "output" / "lesson12" / "expenses.db"

def create_app(db_path=DEFAULT_DB):
    app = Flask(__name__)
    path = Path(db_path)

    def report():
        category = request.args.get("category") or None
        rows = query_summary(path, category)
        return {"rows": rows, "total_cents": sum(r["amount_cents"] for r in rows),
                "count": sum(r["count"] for r in rows), "category": category}

    @app.get("/")
    def index():
        return render_template("index.html", report=report(), categories=query_summary(path))

    @app.get("/api/summary")
    def api_summary():
        return report()

    return app

if __name__ == "__main__":
    if not DEFAULT_DB.is_file():
        raise SystemExit("Vispirms palaid 03_expense_database.py")
    create_app().run(host="127.0.0.1", port=5000)


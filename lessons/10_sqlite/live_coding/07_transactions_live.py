from live_db import open_demo

with open_demo() as db:
    before = db.execute("SELECT COUNT(*) FROM tasks").fetchone()
    db.execute("DELETE FROM tasks")
    print("Pirms rollback:", db.execute("SELECT COUNT(*) FROM tasks").fetchone())
    db.rollback()
with open_demo() as db:
    after = db.execute("SELECT COUNT(*) FROM tasks").fetchone()
    print("Pēc atkārtotas atvēršanas:", after)
    assert after == before

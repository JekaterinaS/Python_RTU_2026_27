from live_db import open_demo

with open_demo() as db:
    q = "SELECT * FROM recipes WHERE cuisine = ?"
    params = ("Italian",)
    db.execute("DROP INDEX IF EXISTS idx_l10_recipes_cuisine")
    before = db.execute(q, params).fetchall()
    print("Pirms:", db.execute("EXPLAIN QUERY PLAN " + q, params).fetchall())
    db.execute("CREATE INDEX idx_l10_recipes_cuisine ON recipes(cuisine)")
    print("Pēc:", db.execute("EXPLAIN QUERY PLAN " + q, params).fetchall())
    assert set(before) == set(db.execute(q, params).fetchall())

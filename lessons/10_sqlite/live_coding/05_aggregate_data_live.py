from live_db import open_demo

with open_demo() as db:
    print(db.execute("SELECT COUNT(*), SUM(completed), AVG(completed) FROM tasks").fetchone())
    print(db.execute("SELECT user_id, COUNT(*), SUM(completed) FROM tasks GROUP BY user_id ORDER BY user_id").fetchall())

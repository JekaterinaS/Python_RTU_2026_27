import pandas as pd
from live_db import open_demo

with open_demo() as db:
    df = pd.read_sql_query("SELECT * FROM recipes", db)
    sql = """SELECT cuisine, COUNT(*) AS n, AVG(rating) AS rating
    FROM recipes GROUP BY cuisine ORDER BY cuisine"""
    result = pd.read_sql_query(sql, db)
    expected = df.groupby("cuisine", as_index=False).agg(n=("id", "size"), rating=("rating", "mean"))
    pd.testing.assert_frame_equal(result, expected, check_dtype=False, check_exact=False, rtol=1e-10)
    print(result)

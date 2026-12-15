"use strict";
const assert = require("node:assert/strict");
const initSqlJs = require("sql.js");
const core = require("../docs/assets/js/lesson10-sql-core.js");
const {buildViewerQuery,viewerColumns,viewerCuisines,viewerSorts}=require("../docs/assets/js/lesson10-bonus.js");

(async () => {
  const SQL = await initSqlJs();
  let db = core.createDatabase(SQL);
  try {
    const run = sql => core.execute(db, sql);
    assert.deepEqual(run("SELECT COUNT(*) FROM tasks")[0].values,[[5]]);
    assert.deepEqual(run("SELECT COUNT(*) FROM recipes")[0].values,[[50]]);
    assert.deepEqual(run("SELECT id FROM tasks WHERE completed=0 ORDER BY id")[0].values,[[1],[4]]);
    assert.deepEqual(run("SELECT users.name, COUNT(tasks.id) FROM users LEFT JOIN tasks ON users.id=tasks.user_id GROUP BY users.id ORDER BY users.id")[0].values,[["Anna",3],["Jānis",2],["Līga",0]]);
    assert.match(core.formatResults(run("SELECT NULL AS value")),/NULL/);
    assert.throws(()=>run("SELECT missing FROM tasks"));
    assert.throws(()=>run("UPDATE tasks SET completed=2 WHERE id=1"));
    assert.throws(()=>run("INSERT INTO tasks(user_id,title) VALUES (999,'x')"));
    assert.deepEqual(run("UPDATE tasks SET completed=1 WHERE id=4; SELECT SUM(completed) FROM tasks;")[0].values,[[4]]);
    assert.deepEqual(run("BEGIN; DELETE FROM tasks; ROLLBACK; SELECT COUNT(*) FROM tasks;")[0].values,[[5]]);
    const many=run("WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i<120) SELECT i FROM n")[0];
    assert.equal(many.total,120);
    assert.equal(many.values.length,100);
    db.close(); db=core.createDatabase(SQL);
    assert.deepEqual(run("SELECT SUM(completed) FROM tasks")[0].values,[[3]]);
    // Exercise every cuisine and sort, four limits and varied projections.
    let generated=0;
    for(const cuisine of viewerCuisines)for(const sort of viewerSorts)for(const limit of [5,10,20,50]){
      const columns=generated%2?viewerColumns:["name","cuisine","rating"];
      const rating=generated%3===0?4.8:0;
      const sql=buildViewerQuery({columns,cuisine,rating,sort,limit});
      const result=run(sql)[0];
      if(result){
        assert.ok(result.total<=limit);
        assert.deepEqual(result.columns,columns);
        for(const row of result.values){
          assert.ok(row[columns.indexOf("rating")]>=rating);
          if(cuisine!=="all")assert.equal(row[columns.indexOf("cuisine")],cuisine);
        }
      }
      generated++;
    }
    const emptyProjection=run(buildViewerQuery({columns:[],cuisine:"all",rating:0,sort:"id ASC",limit:5}))[0];
    assert.deepEqual(emptyProjection.columns,viewerColumns);
    assert.deepEqual(emptyProjection.values.map(r=>r[0]),[1,2,3,4,5]);
    assert.deepEqual(run("SELECT COUNT(*) FROM recipes")[0].values,[[50]]);
    console.log("Viewer query builder: "+generated+" generated SELECT queries executed in real SQLite/WASM");
    console.log("Real SQLite/WASM: queries, JOIN, constraints, transactions, output cap and reset OK");
  } finally { db.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});

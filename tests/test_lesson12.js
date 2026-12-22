"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const {expense,architecture,testResults,matches,topics,bugs} = require("../docs/assets/js/lesson12.js");
test("expense model agrees with repository CSV",()=>{
  const text=fs.readFileSync(path.join(__dirname,"../datasets/expenses.csv"),"utf8").trim();
  const data=text.split(/\r?\n/).slice(1).map(l=>l.split(","));
  const expected={};
  data.forEach(([,category,,amount])=>{expected[category]??={category,amount_cents:0,count:0};expected[category].amount_cents+=Math.round(Number(amount)*100);expected[category].count++;});
  const all=expense("all");
  assert.equal(all.count,10);assert.equal(all.total_cents,3500);
  assert.deepEqual(all.rows,[...Object.values(expected)].sort((a,b)=>a.category.localeCompare(b.category)));
  assert.equal(expense("food").total_cents,1350);
  assert.deepEqual(expense("unknown").rows,[]);
});
test("architecture dependencies",()=>{
  assert.deepEqual(architecture("csv","python","none","cli"),["csv"]);
  assert.deepEqual(architecture("api","pandas","sqlite","flask"),["requests","pandas","sqlite3","flask"]);
  assert.deepEqual(architecture("html","python","file","excel"),["beautifulsoup4","csv vai json","openpyxl"]);
});
test("quiz models and levels",()=>{
  assert.ok(testResults(false).every(r=>r.passed));assert.ok(testResults(true).every(r=>!r.passed));
  assert.equal(matches("A–B","A"),true);assert.equal(matches("B–C","C"),true);assert.equal(matches("A","C"),false);
  assert.equal(Object.keys(bugs).length,10);
});
test("all eleven topic links exist",()=>{
  assert.equal(topics.length,11);
  topics.forEach(t=>assert.ok(fs.existsSync(path.join(__dirname,"../docs/lessons",t[1],"index.html")),t[1]));
});


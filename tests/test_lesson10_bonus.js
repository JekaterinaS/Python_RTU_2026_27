"use strict";
const assert=require("node:assert/strict");
const nodes=new Map();
for(const [id,value] of Object.entries({"page-size":"4096","size-result":"","aggregation":"size","dropna":"","group-result":""})){
  nodes.set("l10-bonus-"+id,{value,checked:id==="dropna",textContent:"",events:{},addEventListener(e,fn){this.events[e]=fn;}});
}
const viewCols=["id","name","cuisine","prep_minutes","cook_minutes","rating"];
for(const [id,value] of Object.entries({"generated":"","cuisine":"Italian","rating":"4.0","rating-value":"","sort":"rating DESC","limit":"10","send":"","reset":"","status":""})){
  nodes.set("l10-viewer-"+id,{value,textContent:"",events:{},addEventListener(e,fn){this.events[e]=fn;}});
}
for(const c of viewCols)nodes.set("l10-viewer-col-"+c,{checked:["name","cuisine","rating"].includes(c),events:{},addEventListener(e,fn){this.events[e]=fn;}});
nodes.set("l10-sql-input",{value:"",focused:false,focus(){this.focused=true;}});
const target={tagName:"DETAILS",open:false};
nodes.set("bonus-groupby",target);
global.document={getElementById:id=>nodes.get(id)};
global.location={hash:"#bonus-groupby"};
global.window={addEventListener(){}};
const {capacity,aggregate,rows,buildViewerQuery}=require("../docs/assets/js/lesson10-bonus.js");
assert.equal(capacity(65536).bytes,281474976579584);
assert.equal(capacity(4096).bytes,17592186036224);
assert.throws(()=>capacity(1000));
assert.equal(rows.length,8);
const pick=(mode,drop,key)=>aggregate(mode,drop).find(r=>r[0]===key)?.[1];
assert.equal(pick("size",false,"Italian"),3);
assert.equal(pick("count",false,"Italian"),2);
assert.equal(pick("sum",false,"Latvian"),null);
assert.equal(pick("mean",false,"Latvian"),null);
assert.equal(pick("distinct",false,"Latvian"),0);
assert.equal(pick("size",false,null),1);
assert.equal(pick("size",true,null),undefined);
// IEEE 754 arithmetic can differ by one representable step.
assert.ok(Math.abs(pick("mean",false,"Italian")-4.7)<1e-12);
assert.equal(target.open,true);
const n=id=>nodes.get("l10-bonus-"+id);
n("page-size").value="65536";n("page-size").events.change();
assert.match(n("size-result").textContent,/281\.47 TB/);
n("aggregation").value="count";n("aggregation").events.change();
assert.match(n("group-result").textContent,/Italian \| 2/);
n("dropna").checked=false;n("dropna").events.change();
assert.match(n("group-result").textContent,/NaN \| 1/);
console.log("Optional laboratories: capacity, NULL semantics, controls and deep links OK");

const v=id=>nodes.get("l10-viewer-"+id);
const initial="SELECT name, cuisine, rating\nFROM recipes\nWHERE cuisine = 'Italian'\n  AND rating >= 4.0\nORDER BY rating DESC, id ASC\nLIMIT 10;";
assert.equal(v("generated").textContent,initial);
assert.equal(buildViewerQuery({columns:["name","cuisine","rating"],cuisine:"Italian",rating:4,sort:"rating DESC",limit:10}),initial);
v("cuisine").value="all";v("cuisine").events.change();
assert.doesNotMatch(v("generated").textContent,/cuisine =/);
v("rating").value="4.8";v("rating").events.input();
assert.match(v("generated").textContent,/rating >= 4\.8/);
assert.equal(v("rating-value").textContent,"4.8");
v("sort").value="prep_minutes ASC";v("sort").events.change();
assert.match(v("generated").textContent,/ORDER BY prep_minutes ASC, id ASC/);
v("limit").value="5";v("limit").events.change();
assert.match(v("generated").textContent,/LIMIT 5;/);
for(const c of viewCols){v("col-"+c).checked=false;v("col-"+c).events.change();}
assert.match(v("generated").textContent,/^SELECT \*/);
v("send").events.click();
assert.equal(nodes.get("l10-sql-input").value,v("generated").textContent);
assert.equal(nodes.get("l10-sql-input").focused,true);
assert.equal(global.location.hash,"#sql-playground");
v("reset").events.click();
assert.equal(v("generated").textContent,initial);
for(const invalid of [{columns:["bad"]},{cuisine:"' OR 1=1"},{rating:6},{sort:"DROP TABLE recipes"},{limit:1000}]){
  assert.throws(()=>buildViewerQuery({columns:["name"],cuisine:"all",rating:4,sort:"id ASC",limit:5,...invalid}));
}
console.log("Viewer query builder: controls, validation, transfer and reset OK");

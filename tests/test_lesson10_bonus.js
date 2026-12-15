"use strict";
const assert=require("node:assert/strict");
const nodes=new Map();
for(const [id,value] of Object.entries({"page-size":"4096","size-result":"","aggregation":"size","dropna":"","group-result":""})){
  nodes.set("l10-bonus-"+id,{value,checked:id==="dropna",textContent:"",events:{},addEventListener(e,fn){this.events[e]=fn;}});
}
const target={tagName:"DETAILS",open:false};
nodes.set("bonus-groupby",target);
global.document={getElementById:id=>nodes.get(id)};
global.location={hash:"#bonus-groupby"};
global.window={addEventListener(){}};
const {capacity,aggregate,rows}=require("../docs/assets/js/lesson10-bonus.js");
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

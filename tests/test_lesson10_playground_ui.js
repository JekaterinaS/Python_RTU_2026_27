"use strict";
const assert = require("node:assert/strict");
const nodes = new Map();
for (const id of ["load","run","reset","input","result","status","preset"]) nodes.set("l10-sql-"+id,{disabled:false,value:"",textContent:"",events:{},addEventListener(e,fn){this.events[e]=fn;}});
global.document={getElementById:id=>nodes.get(id)};
let active;
global.Worker=class {
  constructor(url){this.url=url;active=this;}
  postMessage(data){this.last=data;}
  terminate(){this.terminated=true;}
  reply(data){this.onmessage({data});}
};
require("../docs/assets/js/lesson10-playground.js");
const n=id=>nodes.get("l10-sql-"+id);
assert.equal(n("run").disabled,true);
n("load").events.click();
assert.equal(active.last.type,"init");
active.reply({ok:true,text:"5 tasks"});
assert.equal(n("run").disabled,false);
n("preset").value="group";
n("preset").events.change();
assert.match(n("input").value,/GROUP BY/);
n("run").events.click();
assert.equal(active.last.type,"run");
active.reply({ok:false,text:"no such table"});
assert.match(n("status").textContent,/SQL kļūda/);
n("reset").events.click();
assert.equal(active.last.type,"reset");
active.reply({ok:true,text:"5 tasks"});
assert.equal(n("result").textContent,"5 tasks");
active.onerror();
assert.equal(active.terminated,true);
assert.equal(n("load").disabled,false);
assert.equal(n("run").disabled,true);
console.log("Playground controller: lazy load, presets, errors, reset and recovery OK");

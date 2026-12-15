"use strict";
(function(root) {
  const pageSizes = [512,1024,2048,4096,8192,16384,32768,65536];
  const rows = [[1,"Italian",4.6],[2,"Italian",null],[3,"Italian",4.8],[4,"Asian",4.5],[5,"Asian",null],[6,"American",4.9],[7,"Latvian",null],[8,null,4.2]];
  function capacity(pageSize) {
    if (!pageSizes.includes(pageSize)) throw new RangeError("Invalid SQLite page size");
    const bytes = 4294967294 * pageSize;
    return {bytes, tb:bytes/1e12, tib:bytes/2**40};
  }
  function aggregate(mode, dropna=false) {
    if (!["size","count","sum","mean","distinct"].includes(mode)) throw new RangeError("Invalid aggregation");
    const groups = new Map();
    for (const [,key,value] of rows) {
      if (key === null && dropna) continue;
      if (!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(value);
    }
    return [...groups].sort(([a],[b])=>a===b?0:a===null?-1:b===null?1:a.localeCompare(b,"en")).map(([key,values])=>{
      const valid=values.filter(v=>v!==null);
      const sum=valid.reduce((a,b)=>a+b,0);
      const value=mode==="size"?values.length:mode==="count"?valid.length:mode==="distinct"?new Set(valid).size:valid.length?(mode==="sum"?sum:sum/valid.length):null;
      return [key,value];
    });
  }
  const api={capacity,aggregate,rows};
  if(typeof module!=="undefined"&&module.exports) module.exports=api;
  if(typeof document==="undefined") return;
  const by=id=>document.getElementById("l10-bonus-"+id);
  const page=by("page-size"), size=by("size-result");
  const mode=by("aggregation"), drop=by("dropna"), result=by("group-result");
  if(page&&size){
    function renderSize(){
      const c=capacity(Number(page.value));
      size.textContent="Maksimums: "+c.bytes.toLocaleString("lv-LV")+" B\n"+c.tb.toFixed(2)+" TB / "+c.tib.toFixed(2)+" TiB";
    }
    page.addEventListener("change",renderSize);renderSize();
  }
  if(mode&&drop&&result){
    const show=(items, pandas)=>items.map(([k,v])=>(k===null?(pandas?"NaN":"NULL"):k)+" | "+(v===null?(pandas?"NaN":"NULL"):Number.isInteger(v)?String(v):v.toFixed(2))).join("\n");
    function renderGroup(){
      const sql=aggregate(mode.value,false),pd=aggregate(mode.value,drop.checked);
      const names={size:["COUNT(*)","size()"],count:["COUNT(rating)","count()"],sum:["SUM(rating)","sum(min_count=1)"],mean:["AVG(rating)","mean()"],distinct:["COUNT(DISTINCT rating)","nunique()"]};
      result.textContent="SQL: "+names[mode.value][0]+"\ncuisine | vērtība\n"+show(sql,false)+"\n\nPandas: "+names[mode.value][1]+", dropna="+(drop.checked?"True":"False")+"\ncuisine | vērtība\n"+show(pd,true);
    }
    mode.addEventListener("change",renderGroup);drop.addEventListener("change",renderGroup);renderGroup();
  }
  // Direct links to a closed optional block should reveal its content.
  function revealHash(){
    const hash=location.hash.slice(1);
    if(hash.startsWith("bonus-")){
      const target=document.getElementById(hash);
      if(target&&target.tagName==="DETAILS"){target.open=true;}
    }
  }
  if(typeof location!=="undefined"){revealHash();root.addEventListener("hashchange",revealHash);}
})(typeof window!=="undefined"?window:globalThis);

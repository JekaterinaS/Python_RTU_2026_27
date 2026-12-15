"use strict";
(() => {
  const by = id => document.getElementById("l10-" + id);
  const write = (id, value) => { by(id).textContent = value; };
  const seed = [[1,1,"Read API docs",0],[2,1,"Install requests",1],[3,1,"Save JSON",1],[4,2,"Check status",0],[5,2,"Write a function",1]];
  const clone = () => seed.map(r => [...r]);
  const show = rows => rows.map(r => r.join(" | ")).join("\n") || "(nav ierakstu)";
  const on = (id,event,fn) => by(id).addEventListener(event,fn);
  const value = id => by(id).value;
  function selectRows() {
    const user=value("user"), status=value("status"), desc=value("sort")==="desc", limit=value("limit");
    const conditions=[];
    if(user!=="all") conditions.push("user_id="+user);
    if(status!=="all") conditions.push("completed="+status);
    const sql="SELECT id,user_id,title,completed FROM tasks"+(conditions.length?"\nWHERE "+conditions.join(" AND "):"")+"\nORDER BY id "+(desc?"DESC":"ASC")+(limit==="all"?"":" LIMIT "+limit)+";";
    const rows=clone().filter(r=>(user==="all"||r[1]===Number(user))&&(status==="all"||r[3]===Number(status))).sort((a,b)=>desc?b[0]-a[0]:a[0]-b[0]).slice(0,limit==="all"?seed.length:Number(limit));
    write("select-sql",sql);
    write("select-out","id | user_id | title | completed\n"+show(rows));
  }
  ["user","status","sort","limit"].forEach(id=>on(id,"change",selectRows));selectRows();
  let current=clone(),nextId=6;
  function crud(message){write("crud-out",message+"\n\nid | user_id | title | completed\n"+show(current));}
  on("add","click",()=>{const title=value("title").trim();if(!title){crud("Nosaukums nedrīkst būt tukšs");return;} current.push([nextId++,1,title,0]);crud("INSERT INTO tasks(user_id,title) VALUES (?,?);\nParametri: "+JSON.stringify([1,title]));});
  on("finish","click",()=>{const id=Number(value("id")),row=current.find(r=>r[0]===id);if(!row){crud("ID nav atrasts");return;}row[3]=1;crud("UPDATE tasks SET completed=1 WHERE id=?;\nParametrs: "+id);});
  on("delete","click",()=>{const id=Number(value("id")),old=current.length;current=current.filter(r=>r[0]!==id);crud("DELETE FROM tasks WHERE id=?;\nParametrs: "+id+"; dzēsti: "+(old-current.length));});
  on("reset","click",()=>{current=clone();nextId=6;crud("Atjaunots");});crud("Sākotnējie dati");
  function group(){const col=value("groupby"),i=col==="completed"?3:1,counts=new Map();for(const r of seed)counts.set(r[i],(counts.get(r[i])||0)+1);write("group-out","SELECT "+col+",COUNT(*) FROM tasks GROUP BY "+col+" ORDER BY "+col+";\n"+show([...counts].sort((a,b)=>a[0]-b[0])));}
  on("groupby","change",group);group();
  let saved=0,pending=0;function tx(){write("tx-out","ID 4 | apstiprināts: "+saved+" | darba stāvoklis: "+pending+"\n"+(saved===pending?"Nav atšķirību":"Ir neapstiprinātas izmaiņas"));}
  on("tx-change","click",()=>{pending=1-pending;tx();});on("tx-commit","click",()=>{saved=pending;tx();});on("tx-rollback","click",()=>{pending=saved;tx();});on("tx-reset","click",()=>{saved=pending=0;tx();});tx();
  function compare() {
    const choice=value("compare");
    const counts=new Map();
    for(const r of seed) counts.set(r[1],(counts.get(r[1])||0)+1);
    const m={
      filter:["[r for r in rows if r[3] == 0]","df.loc[df.completed == 0].sort_values('id')","SELECT * FROM tasks WHERE completed=0 ORDER BY id;",show(seed.filter(r=>r[3]===0))],
      sort:["sorted(rows, key=lambda r: r[0], reverse=True)","df.sort_values('id', ascending=False)","SELECT * FROM tasks ORDER BY id DESC;",show(clone().reverse())],
      count:["sum(r[3] == 1 for r in rows)","len(df.loc[df.completed == 1])","SELECT COUNT(*) FROM tasks WHERE completed=1;",String(seed.filter(r=>r[3]===1).length)],
      group:["Counter(r[1] for r in rows)","df.groupby('user_id').size()","SELECT user_id, COUNT(*) FROM tasks GROUP BY user_id ORDER BY user_id;",show([...counts].sort((a,b)=>a[0]-b[0]))],
      avg:["sum(r[3] for r in rows) / len(rows)","df.completed.mean()","SELECT AVG(completed) FROM tasks;",String(seed.reduce((sum,r)=>sum+r[3],0)/seed.length)]
    };
    const [python,pandas,sql,result]=m[choice];
    write("compare-out","Python: "+python+"\nPandas: "+pandas+"\nSQL: "+sql+"\nRezultāts:\n"+result);
  }
  on("compare","change",compare);compare();
  const users=[[1,"Anna"],[2,"Jānis"],[3,"Līga"]];
  function join(){const u=value("join-user"),left=value("join-type")==="left";const result=[];for(const [id,name] of users){if(u!=="all"&&id!==Number(u))continue;const matches=seed.filter(r=>r[1]===id);for(const r of matches)result.push([name,r[2]]);if(left&&!matches.length)result.push([name,"NULL"]);}write("join-out","SELECT users.name,tasks.title FROM users "+(left?"LEFT":"INNER")+" JOIN tasks ON users.id=tasks.user_id"+(u==="all"?"":" WHERE users.id="+u)+" ORDER BY users.id,tasks.id;\n"+show(result));}
  ["join-user","join-type"].forEach(id=>on(id,"change",join));join();
})();

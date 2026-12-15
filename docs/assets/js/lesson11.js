"use strict";
(() => {
  const $ = id => document.getElementById(id);
  const out = (id, value) => { $(id + "-out").textContent = value; };
  const bind = (ids, update) => { ids.forEach(id => $(id).addEventListener("input", update)); update(); };
  const tasks = [
    {id:1,title:"Read API docs",completed:false},
    {id:2,title:"Install requests",completed:true},
    {id:3,title:"Save JSON",completed:true},
    {id:4,title:"Check status",completed:false},
    {id:5,title:"Write a function",completed:true}
  ].map((t,i)=>({...t,userId:i<3?1:2}));
  bind(["manual","auto","freq","dev"], () => {
    const [m,a,f,d] = ["manual","auto","freq","dev"].map(id=>Number($(id).value));
    if (["manual","auto","freq","dev"].some(id=>!$(id).value || !$(id).validity.valid)) {out("roi","Ievadi derīgus skaitļus.");return;}
    const hours=(m-a)*f/60;
    out("roi", "Ietaupījums mēnesī: "+hours.toFixed(2)+" h\nAtmaksāšanās: "+(hours>0?(d/hours).toFixed(2)+" mēneši":"nav")+"\nNeto pirmajā gadā: "+(hours*12-d).toFixed(2)+" h");
  });
  const paths=["jan.csv","feb.csv","mar.csv","report.xlsx","notes.txt","archive/dec.csv","archive/notes.txt"];
  bind(["pattern"],()=>{const p=$("pattern").value;const ext=p.split(".").pop();const found=paths.filter(x=>x.endsWith("."+ext)&&(p.startsWith("**")||!x.includes("/")));out("glob",found.join("\n")+"\n"+found.length+" faili");});
  bind(["months"],()=>{const rows=[[10,12.5,3],[15,7.5,5],[5,10,2]].slice(0,Number($("months").value));const sum=i=>rows.reduce((s,row)=>s+row[i],0);out("report","Rindas: "+rows.length*3+"\nbooks: "+sum(0).toFixed(2)+"\nfood: "+sum(1).toFixed(2)+"\ntransport: "+sum(2).toFixed(2)+"\nKopā: "+(sum(0)+sum(1)+sum(2)).toFixed(2)+" EUR");});
  bind(["cli-out","dry"],()=>out("cli-builder","python lessons/11_automation_flask/05_automated_report.py --output output/lesson11/"+$("cli-out").value+($("dry").checked?" --dry-run":"")));
  bind(["cadence"],()=>out("scheduler",({daily:"08:00 katru dienu | cron: 0 8 * * *",weekly:"Pirmdien 08:00 | cron: 0 8 * * 1",hourly:"Katras stundas sākumā | cron: 0 * * * *"})[$("cadence").value]));
  bind(["url"],()=>{const u=$("url").value;let status=200,body="",fn="index()",type="text/html";if(u==="/")body="<h1>Sveika, pasaule!</h1>";else if(u==="/hello/Anna"){fn="hello('Anna')";body="Sveiks, Anna!";}else if(u.startsWith("/api/tasks")){fn="api_tasks()";type="application/json";if(u.endsWith("abc")){status=400;body=JSON.stringify({error:"Nederīgs parametrs"});}else body=JSON.stringify(u.endsWith("=0")?tasks.filter(t=>!t.completed):tasks,null,2);}else{status=404;fn="Nav maršruta";body="Not Found";}out("route",fn+"\nHTTP "+status+"\nContent-Type: "+type+"\n"+body);});
  bind(["names"],()=>{const names=$("names").value.split(",").map(n=>n.trim()).filter(Boolean);$("preview").replaceChildren(...names.map(n=>{const li=document.createElement("li");li.textContent="Sveiks, "+n+"!";return li;}));out("jinja-lab",names.length+" HTML saraksta elementi");});
  bind(["task-filter"],()=>{const f=$("task-filter").value;const rows=tasks.filter(t=>f==="all"||t.completed===(f==="1"));$("task-list").replaceChildren(...rows.map(t=>{const li=document.createElement("li");li.textContent=t.id+". "+t.title+" — "+(t.completed?"Pabeigts":"Aktīvs");return li;}));out("dashboard",JSON.stringify(rows,null,2));});
  document.querySelectorAll(".l11-quiz").forEach(q=>q.querySelector("button").addEventListener("click",()=>{const selected=q.querySelector("input:checked");const feedback=q.querySelector(".feedback");if(!selected){feedback.textContent="Izvēlies atbildi.";feedback.className="feedback";return;}const good=selected.value===q.dataset.answer;feedback.textContent=(good?"Pareizi! ":"Mēģini vēlreiz. ")+q.dataset.explanation;feedback.className="feedback "+(good?"good":"bad");}));
})();

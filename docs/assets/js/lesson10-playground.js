"use strict";
(() => {
  const by = id => document.getElementById("l10-sql-" + id);
  const load=by("load"), run=by("run"), reset=by("reset"), input=by("input"), result=by("result"), status=by("status"), preset=by("preset");
  if (!load) return;
  const queries={
    tasks:"SELECT id, title FROM tasks WHERE completed = 0 ORDER BY id;",
    recipes:"SELECT name, prep_minutes + cook_minutes AS minutes, rating\nFROM recipes WHERE prep_minutes + cook_minutes <= 30\nORDER BY minutes, id LIMIT 10;",
    group:"SELECT cuisine, COUNT(*) AS n, ROUND(AVG(rating), 2) AS avg_rating\nFROM recipes GROUP BY cuisine ORDER BY n DESC, cuisine;",
    join:"SELECT users.name, tasks.title FROM users\nLEFT JOIN tasks ON users.id = tasks.user_id\nORDER BY users.id, tasks.id;",
    schema:"SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;\nPRAGMA table_info(recipes);",
    update:"UPDATE tasks SET completed = 1 WHERE id = 4;\nSELECT * FROM tasks ORDER BY id;"
  };
  preset.addEventListener("change",()=>{input.value=queries[preset.value];});
  let worker=null, ready=false, timer=null, pending=null;
  function controls(busy) {
    load.disabled=busy||ready;
    run.disabled=busy||!ready;
    reset.disabled=busy||!ready;
  }
  function stop(message) {
    if (timer!==null) clearTimeout(timer);
    timer=null;
    if (worker) worker.terminate();
    worker=null; ready=false; pending=null;
    status.textContent=message;
    controls(false);
  }
  function send(type, sql) {
    if (!worker || pending) return;
    pending=type;
    controls(true);
    status.textContent=type==="init"?"Ielādē SQLite…":"Izpilda…";
    timer=setTimeout(()=>stop("Pārsniegts laika limits. Ielādē dzinēju vēlreiz (atmiņas dati atjaunoti)."),type==="init"?30000:10000);
    try { worker.postMessage({type,sql}); }
    catch (error) { stop("Neizdevās izpildīt: "+error.message); }
  }
  load.addEventListener("click",()=>{
    if (worker || ready) return;
    try {
      worker=new Worker("../../assets/js/lesson10-sql-worker.js");
      worker.onmessage=({data})=>{
        clearTimeout(timer); timer=null;
        const type=pending; pending=null;
        if (type==="init" && !data.ok) {
          stop("SQLite ielādes kļūda: "+data.text+". Izmanto notebook vai mēģini vēlreiz.");
          return;
        }
        ready=true;
        status.textContent=data.ok?"Gatavs.":"SQL kļūda: "+data.text;
        result.textContent=data.text;
        controls(false);
      };
      worker.onerror=()=>stop("SQLite ielāde vai izpilde neizdevās. Pārbaudi internetu vai izmanto notebook.");
      send("init");
    } catch (error) {
      stop("Pārlūkā SQLite nav pieejams: "+error.message);
    }
  });
  run.addEventListener("click",()=>send("run",input.value));
  reset.addEventListener("click",()=>send("reset"));
  controls(false);
})();

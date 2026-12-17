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
  bind(["pattern"],()=>{const p=$("pattern").value;const ext=p.split(".").pop();const found=paths.filter(x=>x.endsWith("."+ext)&&(p.startsWith("**")||!x.includes("/"))).sort();out("glob",found.join("\n")+"\n"+found.length+" faili");});
  bind(["months"],()=>{const rows=[[10,12.5,3],[15,7.5,5],[5,10,2]].slice(0,Number($("months").value));const sum=i=>rows.reduce((s,row)=>s+row[i],0);out("report","Rindas: "+rows.length*3+"\nbooks: "+sum(0).toFixed(2)+"\nfood: "+sum(1).toFixed(2)+"\ntransport: "+sum(2).toFixed(2)+"\nKopā: "+(sum(0)+sum(1)+sum(2)).toFixed(2)+" EUR");});
  bind(["cli-out","dry"],()=>out("cli-builder","python lessons/11_automation_flask/05_automated_report.py --output output/lesson11/"+$("cli-out").value+($("dry").checked?" --dry-run":"")));
  bind(["cadence"],()=>out("scheduler",({daily:"08:00 katru dienu | cron: 0 8 * * *",weekly:"Pirmdien 08:00 | cron: 0 8 * * 1",hourly:"Katras stundas sākumā | cron: 0 * * * *"})[$("cadence").value]));
  const memoryTasks = [
    {id: 1, title: "CSV", completed: false},
    {id: 2, title: "JSON", completed: true}
  ];
  const filteredTasks = filter => tasks.filter(task =>
    filter === "all" || task.completed === (filter === "1")
  );
  const invalidFilter = {error: "completed jābūt 0 vai 1"};
  const notFound = "<!doctype html>\n<html lang=en>\n<title>404 Not Found</title>\n" +
    "<h1>Not Found</h1>\n<p>The requested URL was not found on the server. " +
    "If you entered the URL manually please check your spelling and try again.</p>";
  const methodNotAllowed = "<!doctype html>\n<html lang=en>\n<title>405 Method Not Allowed</title>\n" +
    "<h1>Method Not Allowed</h1>\n<p>The method is not allowed for the requested URL.</p>";
  const routes = {
    "hello-home": {fn: "index()", body: "<h1>Sveika, pasaule!</h1>"},
    "routes-home": {fn: "index()", body: "<h1>Flask maršruti</h1>"},
    "hello-name": {fn: 'hello("Anna")', parameter: 'ceļā name = "Anna"', body: "<h1>Sveiks, Anna!</h1>"},
    search: {fn: "search()", parameter: 'vaicājumā q = "Rīga"', body: {q: "Rīga"}},
    "search-empty": {fn: "search()", parameter: 'q nav norādīts, tāpēc izmanto ""', body: {q: ""}},
    missing: {status: 404, note: "Flask neatrod ceļam atbilstošu maršrutu.", body: notFound},
    "api-list": {fn: "tasks()", body: memoryTasks},
    "api-one": {fn: "task(1)", parameter: "ceļā task_id = 1 (int)", body: memoryTasks[0]},
    "api-missing": {fn: "task(99)", parameter: "ceļā task_id = 99 (int)", status: 404,
      note: "Funkcija uzdevumu sarakstā neatrod ID 99 un izsauc abort(404).",
      body: notFound},
    "dash-list": {fn: "api_tasks()", body: tasks},
    "dash-active": {fn: "api_tasks()", parameter: 'vaicājumā completed = "0"', body: filteredTasks("0")},
    "dash-done": {fn: "api_tasks()", parameter: 'vaicājumā completed = "1"', body: filteredTasks("1")},
    "dash-invalid": {fn: "api_tasks()", parameter: 'vaicājumā completed = "abc"', status: 400,
      note: "filter_tasks() izsauc abort(400) pirms SQL atlases.", body: invalidFilter},
    "dash-missing": {fn: "api_task(99)", parameter: "ceļā task_id = 99 (int)", status: 404,
      note: "Funkcija uzdevumu sarakstā neatrod ID 99 un izsauc abort(404).", body: notFound},
    "dash-post": {status: 405, note: "Maršrutam /api/tasks metode POST nav atļauta.", body: methodNotAllowed}
  };
  const statuses = {200: "OK", 400: "Bad Request", 404: "Not Found", 405: "Method Not Allowed"};
  bind(["url"], () => {
    const option = $("url").selectedOptions[0];
    const request = option.textContent.trim();
    const path = request.split(" ")[1].split("?")[0];
    const {fn = "netiek izsaukta", parameter = "nav", status = 200, note, body} = routes[option.value];
    const html = typeof body === "string";
    const type = html ? "text/html; charset=utf-8" : "application/json";
    out("route", [
      option.parentElement.label, request, "Ceļš: " + path, "Parametri: " + parameter, "Funkcija: " + fn,
      "HTTP " + status + " " + statuses[status], "Content-Type: " + type, "",
      html ? body : JSON.stringify(body, null, 2)
    ].join("\n"));
    $("route-status").textContent = "HTTP " + status + ". " + (note || fn + " atgriež " + type.split(";")[0] + ".");
  });
  bind(["names"],()=>{const names=$("names").value.split(",").map(n=>n.trim()).filter(Boolean);$("preview").replaceChildren(...names.map(n=>{const li=document.createElement("li");li.textContent="Sveiks, "+n+"!";return li;}));out("jinja-lab",names.length+" HTML saraksta elementi");});
  const stepButtons = [...$("dashboard").querySelectorAll("[data-lab-step]")];
  const diagramSteps = document.querySelectorAll("#sqlite svg [data-step]");
  const diagramLabels = document.querySelectorAll("#sqlite [data-dash-label]");
  let activeStep = "request";
  function showDashboardStep() {
    const filter = $("task-filter").value;
    const steps = {
      request: $("dashboard-html-url").textContent + " izsauc index(). " +
        $("dashboard-json-url").textContent + " izsauc api_tasks().",
      filter: filter === "all"
        ? "filter_tasks() saņem None, jo adresē nav parametra completed."
        : 'filter_tasks() pārbauda "' + filter + '" un pārvērš to par veselu skaitli ' + filter + ".",
      sql: filter === "all"
        ? "list_tasks() atlasa visas rindas bez WHERE nosacījuma."
        : "list_tasks() nodod SQLite parametru (" + filter + ",), kas atbilst vietturim ?.",
      response: "Abos pieprasījumos statuss ir 200. Jinja izveido HTML, Flask API atgriež JSON."
    };
    stepButtons.forEach(button => button.setAttribute("aria-pressed", button.dataset.labStep === activeStep));
    diagramSteps.forEach(group => group.classList.toggle("is-active", group.dataset.step === activeStep));
    const explanation = $("dashboard-step");
    if (explanation.textContent !== steps[activeStep]) explanation.textContent = steps[activeStep];
  }
  stepButtons.forEach(button => button.addEventListener("click", () => {
    activeStep = button.dataset.labStep;
    showDashboardStep();
  }));
  bind(["task-filter"], () => {
    const filter = $("task-filter").value;
    const rows = filteredTasks(filter);
    const query = filter === "all" ? "" : "?completed=" + filter;
    const where = filter === "all" ? "" : " WHERE completed=?";
    const parameter = filter === "all" ? "()" : "(" + filter + ",)";
    const apiRequest = "GET /api/tasks" + query;
    const ids = rows.map(task => task.id).join(", ");
    const labels = {
      query: query || "Bez filtra",
      conversion: filter === "all" ? "Nav completed → None" : '“' + filter + '” → ' + filter,
      where: where.trim() || "Bez WHERE",
      parameter: "Parametri " + parameter,
      rows: "ID " + ids,
      "request-text": "Klients nosūta " + apiRequest + ". Flask izsauc api_tasks(), kas izmanto filter_tasks().",
      "filter-text": filter === "all"
        ? "Bez parametra completed Python izmanto None. list_tasks() atlasa visas rindas bez WHERE."
        : 'Python pārvērš virkni “' + filter + '” par skaitli ' + filter +
          ". list_tasks() izmanto WHERE completed=? ar parametru " + parameter + ".",
      "response-text": "SQLite atgriež ID " + ids + ". Klients saņem 200 ar application/json."
    };
    diagramLabels.forEach(label => { label.textContent = labels[label.dataset.dashLabel]; });
    const description = $("l11-fig4-desc");
    if (description) description.textContent = apiRequest + " atlasa ID " + ids +
      " un atgriež JSON ar statusu 200. Nederīgs filtrs izraisa 400 pirms SQL atlases.";
    $("dashboard-html-url").textContent = "GET /" + query;
    $("dashboard-json-url").textContent = apiRequest;
    $("dashboard-sql").textContent = "SELECT * FROM tasks" + where + " ORDER BY id\n" +
      "SQL parametri: " + parameter + "\nAtlasītās rindas: " + rows.length;
    $("task-list").replaceChildren(...rows.map(task => {
      const item = document.createElement("li");
      item.textContent = task.id + ". " + task.title + " — " + (task.completed ? "Pabeigts" : "Aktīvs");
      return item;
    }));
    out("dashboard", JSON.stringify(rows, null, 2));
    $("dashboard-status").textContent = "Atlasītas " + rows.length + " rindas. ID " +
      ids + ".";
    showDashboardStep();
  });
  document.querySelectorAll(".l11-quiz").forEach(q=>q.querySelector("button").addEventListener("click",()=>{const selected=q.querySelector("input:checked");const feedback=q.querySelector(".feedback");if(!selected){feedback.textContent="Izvēlies atbildi.";feedback.className="feedback";return;}const good=selected.value===q.dataset.answer;feedback.textContent=(good?"Pareizi! ":"Mēģini vēlreiz. ")+q.dataset.explanation;feedback.className="feedback "+(good?"good":"bad");}));
})();

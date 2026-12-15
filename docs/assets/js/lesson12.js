"use strict";
(() => {
  const topics = [["Python pamati","01-introduction","Palaid Python failu; interpretators izpilda instrukcijas.","print('Sveika, Rīga!')","Kā palaist saglabātu .py failu?","python faila_nosaukums.py"],["Datu tipi","02-types-conditions","Datu tipi un nosacījumi ļauj izvēlēties izpildes ceļu.","age = 20\nif age >= 18:\n    print('Pieaugušais')","Kas notiek, ja age = 17?","Šī print instrukcija neizpildās."],["Cikli un virknes","03-loops-strings","Cikls atkārto darbību; virkne ir teksta vērtība.","for i in range(3):\n    print(i)","Kādus skaitļus izdrukā?","0, 1, 2."],["Kolekcijas","04-collections","Saraksti, vārdnīcas un kopas glabā vairākas vērtības.","person = {'name': 'Anna'}\nprint(person['name'])","Kāda ir atslēga?","name"],["Funkcijas","05-functions-modules","Funkcijas sadala aprēķinus, return atgriež rezultātu.","def double(x):\n    return x * 2\nprint(double(4))","Ko atgriež double(4)?","8"],["Faili un CSV","06-files-csv","Faili saglabā datus; CSV organizē rindas un kolonnas.","from pathlib import Path\n# Ja fails pastāv:\n# text = Path('data.txt').read_text(encoding='utf-8')","Kāpēc norādīt UTF-8?","Lai korekti apstrādātu latviešu rakstzīmes."],["Jupyter un JSON","07-notebooks-json","JSON serializē un deserializē strukturētus datus.","import json\ntext = json.dumps({'city':'Rīga'}, ensure_ascii=False)\nprint(text)","Vai JSON ir Python vārdnīca?","Nē, tas ir datu apmaiņas formāts."],["Web scraping","08-html-scraping","HTML elementi ļauj atlasīt tekstu; pip install beautifulsoup4.","from bs4 import BeautifulSoup\nsoup = BeautifulSoup('<h1>Rīga</h1>', 'html.parser')\nprint(soup.h1.get_text())","Ko iegūst no h1?","Rīga."],["REST API","09-rest-apis","API atbildes jāvalidē; izmanto timeout un statusu pārbaudi.","# import requests\n# response = requests.get(url, timeout=10)\n# response.raise_for_status()\n# data = response.json()","Vai HTTP 200 garantē pareizu datu struktūru?","Nē; pārbaudi arī JSON saturu."],["SQLite","10-sqlite","SQL grupē un filtrē ierakstus.","SELECT category, SUM(amount_cents)\nFROM expenses GROUP BY category;","Kā droši ievietot lietotāja vērtību SQL?","Ar ? parametru, nevis virkņu salīmēšanu."],["Automatizācija un Flask","11-automation-flask","Atkārtojami procesi; Flask sasaista URL ar funkciju.","# from flask import Flask\n# app = Flask(__name__)\n# @app.get('/')\n# def index():\n#     return 'Sveika!'","Vai Flask nepieciešams katram projektam?","Nē; tikai ja vajadzīga HTTP saskarne."]];
  const bugs = {"types":["prices = ['2.50', '3.50']\nprint(sum(prices))","TypeError: unsupported operand type(s) for +: 'int' and 'str'","prices = ['2.50', '3.50']\nprint(sum(float(p) for p in prices))","6.0","Pārveido virknes par skaitļiem. Naudas projektā izmanto centus."],"logic":["prices = [10, 20, 30]\nprint(sum(prices) / 2)","30.0 — nepareizi","prices = [10, 20, 30]\nprint(sum(prices) / len(prices))","20.0","Dala ar elementu skaitu."],"empty":["prices = []\nprint(sum(prices) / len(prices))","ZeroDivisionError: division by zero","prices = []\nprint(sum(prices) / len(prices) if prices else 'Nav datu')","Nav datu","Pārbaudi tukšu ievadi."],"syntax":["if True\n    print('OK')","SyntaxError: expected ':'","if True:\n    print('OK')","OK","Nosacījumam vajag kolu."],"file":["from pathlib import Path\nprint(Path('missing.txt').read_text())","FileNotFoundError (ja fails nepastāv)","from pathlib import Path\npath = Path('missing.txt')\nif path.is_file():\n    print(path.read_text(encoding='utf-8'))\nelse:\n    print('Nav faila')","Nav faila","Pārbaudi ceļu un darba direktoriju. Reālā programmā apstrādā arī OSError."]};
  const rows = [
    {category:"books", amount_cents:1560,count:2},
    {category:"food", amount_cents:1350,count:5},
    {category:"household", amount_cents:290,count:1},
    {category:"transport", amount_cents:300,count:2}
  ];
  const sum = values => values.reduce((a,b)=>a+b,0);
  const expense = category => {
    const found = rows.filter(r=>category==="all"||r.category===category);
    return {rows:found,total_cents:sum(found.map(r=>r.amount_cents)),count:sum(found.map(r=>r.count)),category:category==="all"?null:category};
  };
  const architecture = (source,process,storage,output) => {
    const libs = [{csv:"csv",json:"json",api:"requests",html:"beautifulsoup4"}[source]];
    if(process==="pandas")libs.push("pandas");
    if(storage==="sqlite")libs.push("sqlite3");
    if(storage==="file")libs.push("csv vai json");
    if(output==="excel")libs.push("openpyxl");
    if(output==="plot")libs.push("matplotlib");
    if(output==="flask")libs.push("flask");
    return [...new Set(libs)];
  };
  const testResults = wrong => [[250,350],[],[100]].map(values=>{
    const expected=sum(values), actual=expected+(wrong?1:0);
    return {expected,actual,passed:expected===actual};
  });
  const matches = (level,chosen) => chosen==="all"||level.includes(chosen);
  if(typeof module!=="undefined"&&module.exports)module.exports={expense,architecture,testResults,matches,topics,bugs};
  if(typeof document==="undefined")return;
  const $=id=>document.getElementById(id);
  const write=(id,value)=>{$(id).textContent=value;};
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem("python-rtu-2026:lesson12-"+key))??fallback;}catch{return fallback;}};
  const save=(key,value)=>{try{localStorage.setItem("python-rtu-2026:lesson12-"+key,JSON.stringify(value));}catch{}};
  const loadFlags=(key,n)=>{const a=read(key,[]);return Array.from({length:n},(_,i)=>Array.isArray(a)&&a[i]===true);};
  const known=loadFlags("topics",topics.length);
  const renderTopic=()=>{
    const i=Number($("topic-select").value), t=topics[i];
    write("topic-desc",t[2]);write("topic-code",t[3]);write("topic-lang",i===9?"SQL":"Python");
    write("topic-question",t[4]);write("topic-answer",t[5]);$("topic-details").open=false;
    $("topic-link").href="../"+t[1]+"/index.html";
    $("topic-known").checked=known[i];
    const n=known.filter(Boolean).length;$("topic-progress").value=n;write("topic-count",n+" / "+topics.length+" tēmas atzīmētas");
  };
  $("topic-select").addEventListener("change",renderTopic);
  $("topic-known").addEventListener("change",()=>{known[Number($("topic-select").value)]=$("topic-known").checked;save("topics",known);renderTopic();});
  renderTopic();
  const renderProjects=()=>{
    let n=0;document.querySelectorAll(".l12-project").forEach(card=>{card.hidden=!matches(card.dataset.level,$("project-level").value);if(!card.hidden)n++;});
    write("project-count",n+" projekti");
  };
  $("project-level").addEventListener("change",renderProjects);renderProjects();
  const archIds=["arch-source","arch-process","arch-storage","arch-output"];
  const renderArch=()=>{
    const selects=archIds.map($), values=selects.map(s=>s.value);
    const nodes=[];
    selects.forEach((s,i)=>{if(i){const arrow=document.createElement("span");arrow.textContent="→";arrow.setAttribute("aria-hidden","true");nodes.push(arrow);}const b=document.createElement("strong");b.textContent=s.selectedOptions[0].textContent;nodes.push(b);});
    $("arch-flow").replaceChildren(...nodes);write("arch-out","Moduļi / pakotnes: "+architecture(...values).join(", ")+"\nTestēšana · Validācija · Dokumentācija");
  };
  archIds.forEach(id=>$(id).addEventListener("change",renderArch));renderArch();
  const eur=c=>(c/100).toFixed(2);
  const renderExpenses=()=>{
    const report=expense($("expense-filter").value);
    write("expense-total",report.count+" ieraksti · "+eur(report.total_cents)+" EUR");
    $("expense-bars").replaceChildren(...report.rows.map(r=>{
      const wrapper=document.createElement("div"), label=document.createElement("div"), bar=document.createElement("div"), fill=document.createElement("span");
      label.textContent=r.category+" — "+eur(r.amount_cents)+" EUR";bar.className="l12-bar";bar.setAttribute("aria-hidden","true");fill.style.width=(r.amount_cents/3500*100)+"%";bar.append(fill);wrapper.append(label,bar);return wrapper;
    }));
    write("expense-json",JSON.stringify(report,null,2));
  };
  $("expense-filter").addEventListener("change",renderExpenses);renderExpenses();
  let fixed=false;
  const renderBug=()=>{const b=bugs[$("bug-select").value];write("bug-code",fixed?b[2]:b[0]);write("bug-result",fixed?b[3]:b[1]);write("bug-explanation",fixed?b[4]:"Paredzi kļūdas cēloni pirms labojuma.");write("bug-fix",fixed?"Atjaunot kļūdu":"Parādīt labojumu");};
  $("bug-select").addEventListener("change",()=>{fixed=false;renderBug();});
  $("bug-fix").addEventListener("click",()=>{fixed=!fixed;renderBug();});renderBug();
  const renderTests=()=>{const results=testResults($("test-impl").value==="wrong");write("test-out",results.map((r,i)=>(r.passed?"PASS":"FAIL")+" #"+(i+1)+": sagaidīts "+r.expected+", faktiski "+r.actual).join("\n"));};
  $("run-tests").addEventListener("click",renderTests);$("test-impl").addEventListener("change",()=>write("test-out","Palaid simulāciju."));renderTests();
  const checks=[...document.querySelectorAll("[data-project-check]")], flags=loadFlags("checklist",checks.length);
  const renderChecks=()=>{checks.forEach((c,i)=>c.checked=flags[i]);const n=flags.filter(Boolean).length;$("project-progress").value=n;write("check-count",n+" / "+checks.length+" · "+Math.round(n/checks.length*100)+"%");};
  checks.forEach((c,i)=>c.addEventListener("change",()=>{flags[i]=c.checked;save("checklist",flags);renderChecks();}));
  $("reset-checks").addEventListener("click",()=>{flags.fill(false);save("checklist",flags);renderChecks();});renderChecks();
  document.querySelectorAll(".l12-quiz").forEach(q=>q.querySelector("button").addEventListener("click",()=>{
    const answer=q.querySelector("input:checked"), feedback=q.querySelector(".feedback");
    if(!answer){feedback.textContent="Izvēlies atbildi.";feedback.className="feedback";return;}
    const good=answer.value===q.dataset.answer;
    feedback.textContent=(good?"Pareizi! ":"Mēģini vēlreiz. ")+q.dataset.explanation;feedback.className="feedback "+(good?"good":"bad");
  }));
})();


"use strict";
(() => {
  const topics = [["Python pamati","01-introduction","Palaid Python failu; interpretators izpilda instrukcijas.","print('Sveika, Rīga!')","Kā palaist saglabātu .py failu?","python faila_nosaukums.py"],["Datu tipi","02-types-conditions","Datu tipi un nosacījumi ļauj izvēlēties izpildes ceļu.","age = 20\nif age >= 18:\n    print('Pieaugušais')","Kas notiek, ja age = 17?","Šī print instrukcija neizpildās."],["Cikli un virknes","03-loops-strings","Cikls atkārto darbību; virkne ir teksta vērtība.","for i in range(3):\n    print(i)","Kādus skaitļus izdrukā?","0, 1, 2."],["Kolekcijas","04-collections","Saraksti, vārdnīcas un kopas glabā vairākas vērtības.","person = {'name': 'Anna'}\nprint(person['name'])","Kāda ir atslēga?","name"],["Funkcijas","05-functions-modules","Funkcijas sadala aprēķinus, return atgriež rezultātu.","def double(x):\n    return x * 2\nprint(double(4))","Ko atgriež double(4)?","8"],["Faili un CSV","06-files-csv","Faili saglabā datus; CSV organizē rindas un kolonnas.","from pathlib import Path\n# Ja fails pastāv:\n# text = Path('data.txt').read_text(encoding='utf-8')","Kāpēc norādīt UTF-8?","Lai korekti apstrādātu latviešu rakstzīmes."],["Jupyter un JSON","07-notebooks-json","JSON serializē un deserializē strukturētus datus.","import json\ntext = json.dumps({'city':'Rīga'}, ensure_ascii=False)\nprint(text)","Vai JSON ir Python vārdnīca?","Nē, tas ir datu apmaiņas formāts."],["Web scraping","08-html-scraping","HTML elementi ļauj atlasīt tekstu; pip install beautifulsoup4.","from bs4 import BeautifulSoup\nsoup = BeautifulSoup('<h1>Rīga</h1>', 'html.parser')\nprint(soup.h1.get_text())","Ko iegūst no h1?","Rīga."],["REST API","09-rest-apis","API atbildes jāvalidē; izmanto timeout un statusu pārbaudi.","# import requests\n# response = requests.get(url, timeout=10)\n# response.raise_for_status()\n# data = response.json()","Vai HTTP 200 garantē pareizu datu struktūru?","Nē; pārbaudi arī JSON saturu."],["SQLite","10-sqlite","SQL grupē un filtrē ierakstus.","SELECT category, SUM(amount_cents)\nFROM expenses GROUP BY category;","Kā droši ievietot lietotāja vērtību SQL?","Ar ? parametru, nevis virkņu salīmēšanu."],["Automatizācija un Flask","11-automation-flask","Atkārtojami procesi; Flask sasaista URL ar funkciju.","# from flask import Flask\n# app = Flask(__name__)\n# @app.get('/')\n# def index():\n#     return 'Sveika!'","Vai Flask nepieciešams katram projektam?","Nē; tikai ja vajadzīga HTTP saskarne."]];
  const bugs = {"types":["prices = ['2.50', '3.50']\nprint(sum(prices))","TypeError: unsupported operand type(s) for +: 'int' and 'str'","prices = ['2.50', '3.50']\nprint(sum(float(p) for p in prices))","6.0","Pārveido virknes par skaitļiem. Naudas projektā izmanto centus."],"logic":["prices = [10, 20, 30]\nprint(sum(prices) / 2)","30.0 — nepareizi","prices = [10, 20, 30]\nprint(sum(prices) / len(prices))","20.0","Dala ar elementu skaitu."],"empty":["prices = []\nprint(sum(prices) / len(prices))","ZeroDivisionError: division by zero","prices = []\nprint(sum(prices) / len(prices) if prices else 'Nav datu')","Nav datu","Pārbaudi tukšu ievadi."],"syntax":["if True\n    print('OK')","SyntaxError: expected ':'","if True:\n    print('OK')","OK","Nosacījumam vajag kolu."],"file":["from pathlib import Path\nprint(Path('missing.txt').read_text())","FileNotFoundError (ja fails nepastāv)","from pathlib import Path\npath = Path('missing.txt')\nif path.is_file():\n    print(path.read_text(encoding='utf-8'))\nelse:\n    print('Nav faila')","Nav faila","Pārbaudi ceļu un darba direktoriju. Reālā programmā apstrādā arī OSError."]};
  Object.assign(bugs, {
    column: ['row = {"amount_eur": "2.15"}\nprint(row["price"])', "KeyError: 'price'", 'row = {"amount_eur": "2.15"}\nprint(row["amount_eur"])', "2.15", "Lauka nosaukumam jāsakrīt ar CSV galveni."],
    group: ['totals = {"food": 215}\ntotals["food"] = 165', "food → 165", 'totals = {"food": 215}\ntotals["food"] += 165', "food → 380", "Piešķiršana aizvietoja pirmo summu."],
    duplicate: ["saved = [215, 165]\nsaved.extend([215, 165])", "4 ieraksti pēc atkārtotas ielādes", "saved = [215, 165]\nsaved = [215, 165]", "2 ieraksti", "Pilna momentuzņēmuma imports aizstāj iepriekšējo kopiju. V3 to dara transakcijā tikai mācību tabulā."],
    sql: ["SELECT * FROM expenses WHERE category = NULL", "0 rindas", "SELECT * FROM expenses WHERE category = ?\n# Python parametrs: ('food',)", "5 rindas", "Filtram piesaisti vērtību. SQL NULL pārbaudei lieto IS NULL."],
    api: ['data = {"rows": []}\nprint(data["rows"][0])', "IndexError", 'data = {"rows": []}\nprint(data["rows"][0] if data["rows"] else "Nav datu")', "Nav datu", "Arī veiksmīgam pieprasījumam var būt tukšs rezultāts."]
  });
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
  const stages = [
  {
    "task": "Saskaiti maizes, biļetes un piena cenu centos.",
    "result": "530",
    "script": "https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/live_coding/steps/01_variables.py",
    "lines": [
      "bread = 215",
      "ticket = 150",
      "milk = 165",
      "print(bread + ticket + milk)"
    ],
    "new": [
      0,
      1,
      2,
      3
    ]
  },
  {
    "task": "Pieliec sarakstam vēl 100 centus. Kurās rindās jāmaina aprēķins?",
    "result": "530",
    "script": "https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/live_coding/steps/02_loop.py",
    "lines": [
      "amounts = [215, 150, 165]",
      "total = 0",
      "for amount in amounts:",
      "    total += amount",
      "print(total)"
    ],
    "new": [
      0,
      1,
      2,
      3,
      4
    ]
  },
  {
    "task": "Izsauc vienu funkciju ar divām dažādām ievadēm.",
    "result": "530",
    "script": "https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/live_coding/steps/03_function.py",
    "lines": [
      "def calculate_total(amounts):",
      "    return sum(amounts)",
      "",
      "",
      "amounts = [215, 150, 165]",
      "print(calculate_total(amounts))",
      "assert calculate_total([]) == 0"
    ],
    "new": [
      0,
      1,
      2,
      3,
      5,
      6
    ]
  },
  {
    "task": "Katram pirkumam saglabā arī tā kategoriju.",
    "result": "{'food': 380, 'transport': 150}\n530",
    "script": "https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/live_coding/steps/04_categories.py",
    "lines": [
      "records = [",
      "    {\"category\": \"food\", \"amount_cents\": 215},",
      "    {\"category\": \"transport\", \"amount_cents\": 150},",
      "    {\"category\": \"food\", \"amount_cents\": 165},",
      "]",
      "",
      "",
      "def summarize(records):",
      "    totals = {}",
      "    for row in records:",
      "        key = row[\"category\"]",
      "        totals[key] = totals.get(key, 0) + row[\"amount_cents\"]",
      "    return totals",
      "",
      "",
      "totals = summarize(records)",
      "print(totals)",
      "print(sum(totals.values()))"
    ],
    "new": [
      0,
      1,
      2,
      3,
      4,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17
    ]
  },
  {
    "task": "Nomaini tikai datu avotu. Sāc ar pārbaudītu mācību failu.",
    "result": "10 3500",
    "script": "https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/live_coding/steps/05_csv.py",
    "lines": [
      "import csv",
      "from decimal import Decimal",
      "from pathlib import Path",
      "",
      "path = Path(__file__).with_name(\"expenses.csv\")",
      "if not path.exists():",
      "    path = Path(__file__).resolve().parents[4] / \"datasets\" / \"expenses.csv\"",
      "",
      "records = []",
      "with path.open(encoding=\"utf-8-sig\", newline=\"\") as stream:",
      "    for row in csv.DictReader(stream):",
      "        cents = int(Decimal(row[\"amount_eur\"]) * 100)",
      "        records.append({\"category\": row[\"category\"], \"amount_cents\": cents})",
      "",
      "",
      "def summarize(records):",
      "    totals = {}",
      "    for row in records:",
      "        key = row[\"category\"]",
      "        totals[key] = totals.get(key, 0) + row[\"amount_cents\"]",
      "    return totals",
      "",
      "",
      "totals = summarize(records)",
      "print(len(records), sum(totals.values()))",
      "print(totals)"
    ],
    "new": [
      0,
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      24
    ]
  },
  {
    "task": "Noraidi kļūdainās rindas. Izskaiti gan derīgos ierakstus, gan kļūdas.",
    "result": "2 575 4",
    "script": "https://github.com/ValRCS/Python_RTU_2026_27/blob/main/lessons/12_final_project/live_coding/steps/06_validation.py",
    "lines": [
      "import csv",
      "from decimal import Decimal, InvalidOperation",
      "from pathlib import Path",
      "",
      "path = Path(__file__).with_name(\"expenses_invalid.csv\")",
      "if not path.exists():",
      "    path = Path(__file__).resolve().parents[4] / \"datasets\" / \"expenses_invalid.csv\"",
      "",
      "",
      "def parse_cents(text):",
      "    try:",
      "        amount = Decimal(text or \"\")",
      "    except InvalidOperation as error:",
      "        raise ValueError(\"Nav skaitlis\") from error",
      "    if not amount.is_finite() or not 0 <= amount <= 10_000_000:",
      "        raise ValueError(\"Nederīga summa\")",
      "    cents = amount * 100",
      "    if amount != Decimal(int(cents)) / 100:",
      "        raise ValueError(\"Nepilns cents\")",
      "    return int(cents)",
      "",
      "",
      "amounts = []",
      "errors = []",
      "with path.open(encoding=\"utf-8-sig\", newline=\"\") as stream:",
      "    for number, row in enumerate(csv.DictReader(stream), 2):",
      "        try:",
      "            amounts.append(parse_cents(row[\"amount_eur\"]))",
      "        except ValueError as error:",
      "            errors.append((number, str(error)))",
      "",
      "print(len(amounts), sum(amounts), len(errors))",
      "print(errors)",
      "assert sum(amounts) == 575"
    ],
    "new": [
      1,
      4,
      6,
      9,
      10,
      11,
      12,
      13,
      14,
      15,
      16,
      17,
      18,
      19,
      22,
      23,
      24,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
      32,
      33
    ]
  }
];
  function showStage() {
    const stage = stages[$("evolution").selectedIndex];
    write("change", stage.task + " Kontrolrezultāts sākotnējiem datiem — " + stage.result);
    $("step-file").href = stage.script;
    $("changes").replaceChildren(...stage.lines.map((line, i) => {
      const row = document.createElement(stage.new.includes(i) && line ? "mark" : "span");
      row.textContent = line + "\n";
      return row;
    }));
  }
  $("evolution").addEventListener("change", showStage);
  showStage();

  const formats = [
    ["2026-11-01,food,maize,2.15", "Ceturtā lauka tekstu pārvēršam 215 centos."],
    ['{"category": "food", "amount_cents": 215}', "Divi aprēķinam vajadzīgie lauki pēc pārveidošanas."],
    ["   category  amount_cents\n0  food      215", "Divas DataFrame kolonnas. Kreisajā pusē ir rindas indekss."],
    ["SELECT category, amount_cents FROM expenses WHERE description = 'maize';\nfood | 215", "Mācību datubāzē ir viena šāda rinda."],
    ['{"category": "food", "amount_cents": 215}', "Viena ieraksta JSON piemērs. V4 sūta grupu summas, tāpēc food tur būs 1350."],
    ["<tr><td>maize</td><td>2.15 EUR</td></tr>", "Iespējamā pirkuma rinda HTML tabulā. Attēlošanai centus izdalām ar 100."]
  ];
  function showFormat() {
    const [example, note] = formats[$("format-view").selectedIndex];
    write("representation", example);
    write("format-note", note);
  }
  $("format-view").addEventListener("change", showFormat);
  showFormat();

  const reasons = [
    "Standarta modulis csv nolasa tabulu bez papildu instalēšanas.",
    "Pandas var apvienot tabulas, openpyxl palīdz lasīt un rakstīt XLSX.",
    "SQLite glabā datus failā un atbalsta SQL.",
    "Flask sasaista pieprasījumu ar Python funkciju, kas atgriež HTML.",
    "HTTP klients, piemēram, requests, var pārbaudīt atbildes statusu un nolasīt JSON."
  ];
  for (const id of ["scenario","tool-choice"]) {
    $(id).addEventListener("change", () => write("advice", ""));
  }
  $("advise").addEventListener("click", () => {
    const n = $("scenario").selectedIndex;
    write("advice", (n === $("tool-choice").selectedIndex ? "Piemērota izvēle. " : "Apsver citu iespēju. ") + reasons[n]);
  });

  const hints = {types:"Kāds ir cenu tips?", logic:"Cik elementu ir sarakstā?", empty:"Kāda ir dalītāja vērtība?", syntax:"Apskati pirmās rindas beigas.", file:"Kurā mapē programma meklē failu?", column:"Salīdzini abas atslēgas.", group:"Kas paliek no pirmā pirkuma?", duplicate:"Vai saņēmām jaunus datus vai atkārtotu kopiju?", sql:"Vēlamies tikai food rindas. Kur iedosim parametru?", api:"Vai atbildē ir pirmā rinda?"};
  for (const [key,label] of Object.entries({column:"Trūkst kolonnas",group:"Grupēšana",duplicate:"Atkārtots imports",sql:"SQL filtrs",api:"Tukša API atbilde"})) {
    $("bug-select").add(new Option(label,key));
  }
  let phase = 0;
  function renderBug() {
    const key = $("bug-select").value, b = bugs[key];
    write("bug-code", phase === 3 ? b[2] : b[0]);
    write("bug-result", phase === 3 ? b[3] : b[1]);
    write("bug-explanation", ["Atrodi cēloni.", hints[key], b[4], b[4]][phase]);
    write("bug-fix", ["Rādīt mājienu","Izskaidrot","Parādīt labojumu","Sākt vēlreiz"][phase]);
  }
  $("bug-select").addEventListener("change", () => {phase = 0; renderBug();});
  $("bug-fix").addEventListener("click", () => {phase = (phase + 1) % 4; renderBug();});
  renderBug();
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


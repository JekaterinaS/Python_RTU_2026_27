"use strict";
const assert = require("node:assert/strict");
const path = require("node:path");
const http = require("node:http");
const fs = require("node:fs");
const {chromium} = require("playwright");

(async()=>{
  const docs = path.resolve(__dirname,"../docs");
  const server = http.createServer((req,res)=>{
    const target = path.resolve(docs,"."+new URL(req.url,"http://localhost").pathname);
    if(!target.startsWith(docs+path.sep)||!fs.existsSync(target)||!fs.statSync(target).isFile()){res.writeHead(404);res.end();return;}
    const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"application/javascript",".svg":"image/svg+xml",".png":"image/png"};
    res.setHeader("Content-Type",types[path.extname(target)]||"application/octet-stream");fs.createReadStream(target).pipe(res);
  });
  await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve));
  let browser;
  try {
    browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH});
    const page=await browser.newPage({viewport:{width:1280,height:800}});
    const errors=[];
    page.on("pageerror",error=>errors.push(String(error)));
    const url="http://127.0.0.1:"+server.address().port+"/lessons/12-final-project/index.html";
    await page.goto(url);
    assert.ok(await page.locator(".lesson-hero img").evaluate(img=>img.naturalWidth>0));
    assert.equal(await page.locator("section").count(),12);
    assert.equal(await page.locator("#demo").evaluate(el=>el.open),false);
    assert.equal(await page.locator(".l12-road details").count(),8);
    await page.selectOption("#evolution","4");
    assert.match(await page.locator("#change").textContent(),/3500/);
    assert.ok(await page.locator("#changes mark").count()>0);
    await page.selectOption("#format-view",{label:"SQLite"});
    assert.match(await page.locator("#representation").textContent(),/215/);
    await page.selectOption("#scenario",{index:2});
    await page.selectOption("#tool-choice",{index:2});
    await page.click("#advise");
    assert.match(await page.locator("#advice").textContent(),/Piemērota izvēle/);
    assert.equal(await page.locator("#bug-select option").count(),10);
    await page.selectOption("#topic-select","9");
    assert.match(await page.locator("#topic-code").textContent(),/SELECT/);
    await page.check("#topic-known");
    assert.match(await page.locator("#topic-count").textContent(),/1 \/ 11/);
    await page.selectOption("#project-level","C");
    assert.equal(await page.locator(".l12-project:visible").count(),2);
    await page.locator("details:has(#arch-output) > summary").click();
    await page.selectOption("#arch-output","flask");
    assert.match(await page.locator("#arch-out").textContent(),/flask/);
    await page.selectOption("#expense-filter","food");
    assert.match(await page.locator("#expense-total").textContent(),/13.50 EUR/);
    await page.selectOption("#bug-select","empty");
    for(let i=0;i<3;i++)await page.click("#bug-fix");
    assert.match(await page.locator("#bug-result").textContent(),/Nav datu/);
    await page.selectOption("#test-impl","wrong");
    await page.click("#run-tests");
    assert.match(await page.locator("#test-out").textContent(),/FAIL/);
    await page.locator("[data-project-check]").first().check();
    assert.match(await page.locator("#check-count").textContent(),/10%/);
    await page.locator("[data-progress]").first().check();
    await page.reload();
    assert.match(await page.locator("#check-count").textContent(),/10%/);
    assert.match(await page.locator("#progress-count").textContent(),/1 \/ 12/);
    await page.click("#reset-checks");
    assert.match(await page.locator("#check-count").textContent(),/0%/);
    await page.locator('input[name="l12q0"][value="1"]').check();
    await page.locator(".l12-quiz").first().locator("button").click();
    assert.match(await page.locator(".l12-quiz .feedback").first().textContent(),/Pareizi/);
    await page.setViewportSize({width:390,height:844});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"mobile horizontal overflow");
    await page.evaluate(()=>document.querySelectorAll("details").forEach(d=>d.open=true));
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"overflow after expanding notes");
    assert.deepEqual(errors,[]);
    console.log("OK: browser interactions, persistence, mobile width");
  } finally {if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(error=>{console.error(error);process.exitCode=1;});


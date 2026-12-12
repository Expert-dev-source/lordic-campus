import assert from "node:assert/strict";
import {chromium} from "playwright";
const origin="http://localhost:3100",browser=await chromium.launch({headless:true});
const errors=[];
async function check(width,height){
const ctx=await browser.newContext({viewport:{width,height},serviceWorkers:"block",hasTouch:width<1000,isMobile:width<500});
await ctx.route("https://widgetflow.co/widget.min.js",route=>route.fulfill({contentType:"application/javascript",body:"/* fixture: no external submissions */"}));
const p=await ctx.newPage();
// Playwright's injected script reads navigator.serviceWorker inside the sandboxed
// preview frame, where the browser forbids it. That is harness noise, not app code.
p.on("pageerror",e=>{if(!e.message.includes("Service worker is disabled because the context is sandboxed"))errors.push(width+": "+e.message);});
async function open(path){const r=await p.goto(origin+path);assert.ok(r?.ok(),path+" status "+r?.status());await p.locator("main").waitFor();}
async function fit(){assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"overflow "+p.url()+" @ "+width);}
async function widgets(ids){await p.waitForFunction(ids=>JSON.stringify([...document.querySelectorAll("script[data-campus-widget]")].map(s=>s.dataset.widgetId).sort())===JSON.stringify([...ids].sort()),ids);}
try{
 await open("/");await widgets([]);await fit();
 for(const path of ["/courses","/courses/dbms","/privacy","/terms","/pricing","/about","/preview","/getting-started"]){await open(path);assert.equal(new URL(p.url()).pathname,path,path+" should be public");await widgets([]);await fit();}
 const missing=await p.goto(origin+"/this-page-does-not-exist");assert.equal(missing?.status(),404);await p.getByText("This page does not exist.").waitFor();await fit();
 for(const path of ["/dashboard","/ide","/community","/academic/dbms-1","/admin","/exams/foundation"]){await open(path);assert.equal(new URL(p.url()).pathname,"/account");}
 const api=await ctx.request.get(origin+"/api/exams/not-real");assert.equal(api.status(),401);
 await open("/help");await widgets(["19a247954591"]);await fit();
 await open("/getting-started");await widgets([]);
 await open("/upcoming-courses");await widgets([]);
 await open("/account?next=%2Fide");await p.getByLabel("Email",{exact:true}).fill("student@example.test");await p.getByLabel("Password",{exact:true}).fill("fixture-password");await p.locator("form").getByRole("button",{name:"Sign in",exact:true}).click();await p.waitForURL("**/ide");await p.getByRole("button",{name:"Create starter project"}).click();
 await p.locator(".ace_editor").waitFor();await p.waitForFunction(()=>!!window.ace&&!!document.querySelector(".ace_editor .ace_text-layer"));
 await p.evaluate(()=>window.ace.edit(document.querySelector(".ace_editor")).setValue('<main><h1>Campus preview test</h1><button id="counter">Count: 0</button></main>',-1));
 await p.getByRole("button",{name:"▶ Run",exact:true}).click();const f=p.frameLocator('iframe[title="Interactive website preview"]');
 await f.getByRole("heading",{name:"Campus preview test"}).waitFor();await f.getByRole("button",{name:"Count: 0"}).click();await f.getByRole("button",{name:"Count: 1"}).waitFor();
 for(const [label,w,h] of [["Phone",390,844],["Tablet",768,1024],["Desktop",1440,900]]){await p.getByRole("button",{name:label,exact:true}).click();await p.waitForFunction(([w,h])=>{const f=document.querySelector('iframe[title="Interactive website preview"]');return f?.clientWidth===w&&f?.clientHeight===h;},[w,h]);await fit();}
 await p.getByRole("button",{name:"Rotate",exact:true}).click();await p.waitForFunction(()=>document.querySelector("iframe")?.clientWidth===900);
 if(width<1280)await p.getByRole("button",{name:/^console/i}).click();await p.getByText("log: Count: 1",{exact:true}).waitFor();
 await p.reload();await p.locator(".ace_editor .ace_text-layer").waitFor();assert.ok(await p.evaluate(()=>window.ace.edit(document.querySelector(".ace_editor")).getValue().includes("Campus preview test")));
 await open("/dashboard");await widgets(["5139be420444"]);await fit();
 await open("/academic/dbms-1");await widgets(["5139be420444"]);await fit();
 await open("/courses/dbms");await widgets(["5139be420444"]);
 await open("/community");await p.getByRole("button",{name:"New discussion"}).click();await p.getByLabel("Display name").fill("CI Student");await p.getByLabel("Your post").fill("Synthetic question "+width);await p.getByRole("button",{name:"Publish"}).click();const article=p.locator("article").filter({hasText:"Synthetic question "+width});await article.getByRole("button",{name:/Open discussion/}).click();await p.getByLabel("Your reply").fill("Synthetic reply");await p.getByRole("button",{name:"Reply",exact:true}).click();await p.getByText("Synthetic reply",{exact:true}).waitFor();await fit();
 await open("/account");await p.getByRole("button",{name:"Sign out",exact:true}).click();await p.getByRole("dialog").getByRole("button",{name:"Confirm"}).click();await p.waitForURL(origin+"/");await open("/ide");assert.equal(new URL(p.url()).pathname,"/account");
 console.log("Guest gates, fixture login, real editor, viewport sizes, widget placement, community and logout passed at "+width+"px");
}finally{await ctx.close();}
}
try{for(const [w,h] of [[390,844],[768,1024],[1440,900]])await check(w,h);assert.deepEqual(errors,[]);}finally{await browser.close();}

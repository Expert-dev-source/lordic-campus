import assert from "node:assert/strict";
import {chromium} from "playwright";
const origin=process.env.CAMPUS_TEST_ORIGIN??"http://localhost:3100";
const browser=await chromium.launch({headless:true});
const errors=[];
async function checkViewport(width,height){
 const ctx=await browser.newContext({viewport:{width,height},serviceWorkers:"block",isMobile:width<500,hasTouch:width<500});
 const p=await ctx.newPage();
 p.on("pageerror",e=>errors.push(width+": "+e.message));
 async function open(path){
  const r=await p.goto(origin+path);assert.ok(r?.ok(),"Route failed: "+path);
  await p.locator("main").waitFor();
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2),"Horizontal overflow: "+path+" at "+width);
 }
 try{
  for(const route of ["/dashboard","/engineering","/courses","/curriculum","/lessons","/academic/web-db-1","/academic/intro-computing-1","/academic/testing-qa-1","/coding-lab","/coding-lab/sql","/coding-lab/javascript","/coding-lab/frontend","/coding-lab/typescript","/coding-lab/algorithms","/coding-lab/structures","/coding-lab/design","/math-lab","/assessments","/classwork","/assignments","/exams","/exams/foundation","/projects","/peer-review","/revision","/schedule","/progress","/career","/tutor","/notes","/resources","/account","/account/reset","/settings","/ide"])await open(route);
  await open("/courses");
  await p.getByLabel("Search subjects and topics").fill("testing");
  await p.getByRole("link",{name:"Software Testing and Quality Assurance",exact:true}).waitFor();
  await p.locator("article").filter({has:p.getByRole("link",{name:"Software Testing and Quality Assurance",exact:true})}).getByRole("button",{name:"Save",exact:true}).click();
  await p.getByRole("button",{name:"My study list"}).click();
  assert.ok(await p.getByRole("link",{name:"Software Testing and Quality Assurance",exact:true}).count());
  await open("/schedule");
  const build=p.getByRole("button",{name:/Build today/});
  await build.click();const count=await p.locator('main input[type="checkbox"]').count();assert.ok(count>0);await build.click();assert.equal(await p.locator('main input[type="checkbox"]').count(),count);
  await open("/ide");
  await p.getByRole("button",{name:"Create starter project"}).click();
  const editor=p.getByRole("textbox",{name:"index.html editor"});
  await editor.fill('<main><h1>Campus preview test</h1><button id="counter">Count: 0</button></main>');
  await p.getByRole("button",{name:"▶ Run",exact:true}).click();
  const frame=p.frameLocator('iframe[title="Interactive website preview"]');
  await frame.getByRole("heading",{name:"Campus preview test"}).waitFor();
  await frame.getByRole("button",{name:"Count: 0"}).click();
  await frame.getByRole("button",{name:"Count: 1"}).waitFor();
  if(width<1280)await p.getByRole("button",{name:/^console/i}).click();
  await p.getByText("log: Count: 1",{exact:true}).waitFor();
  await p.reload();await p.locator("main").waitFor();await p.getByRole("textbox",{name:"index.html editor"}).waitFor();assert.ok((await p.getByRole("textbox",{name:"index.html editor"}).inputValue()).includes("Campus preview test"));
  await p.getByRole("button",{name:"Find a page",exact:true}).click();
  await p.getByRole("textbox",{name:"Search campus navigation"}).fill("SQL");
  await p.getByRole("dialog",{name:"Find a campus page"}).getByRole("link",{name:/Coding labs/}).click();
  await p.waitForURL("**/coding-lab");
  console.log("Browser routes, study filters, planner, IDE execution, autosave and search passed at "+width+"px");
 }finally{await ctx.close();}
}
try{
 await checkViewport(375,812);await checkViewport(1440,900);
 assert.deepEqual(errors,[]);
}finally{await browser.close();}

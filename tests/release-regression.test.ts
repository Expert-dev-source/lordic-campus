import {describe,it,expect} from "vitest";
import {NAV,activeRoute,searchNavigation} from "@/lib/navigation";
import {suggestPlan,reschedule} from "@/lib/planner";
import {DEFAULT_STATE} from "@/lib/state";
import {validateWorkspace} from "@/lib/workspace-validation";
import {WEB_TEMPLATES,parseProject,findCode,indentForLine,validProject} from "@/lib/ide-project";
const date="2026-12-01";
describe("release regressions",()=>{
 it("has unique navigation links and finds core destinations",()=>{
  expect(new Set(NAV.map(n=>n.href)).size).toBe(NAV.length);
  expect(searchNavigation("sql").some(n=>n.href==="/coding-lab")).toBe(true);
  expect(searchNavigation("notes").some(n=>n.href==="/notes")).toBe(true);
  expect(activeRoute("/academic/web-db-1","/courses")).toBe(true);
  expect(activeRoute("/grades","/progress")).toBe(true);
  expect(activeRoute("/courses-extra","/courses")).toBe(false);
 });
 it("never adds duplicates or exceeds the study budget",()=>{
  for(const dailyMinutes of [10,15,30,60,120]){
   const state={...DEFAULT_STATE,profile:{...DEFAULT_STATE.profile,dailyMinutes}};
   const first=suggestPlan(state,date);
   expect(first.reduce((n,p)=>n+p.minutes,0)).toBeLessThanOrEqual(dailyMinutes);
   expect(first.length).toBeGreaterThan(0);
   const second=suggestPlan({...state,plan:first},date);
   expect(new Set([...first,...second].map(p=>p.link)).size).toBe(first.length+second.length);
   expect([...first,...second].reduce((n,p)=>n+p.minutes,0)).toBeLessThanOrEqual(dailyMinutes);
  }
 });
 it("reschedules missed activities around existing daily capacity",()=>{
  const s={...DEFAULT_STATE,profile:{...DEFAULT_STATE.profile,dailyMinutes:30},plan:[{id:"a",title:"Existing",subject:"x",minutes:30,date,done:false},{id:"b",title:"Missed",subject:"x",minutes:20,date:"2026-11-30",done:false},{id:"c",title:"Missed 2",subject:"x",minutes:20,date:"2026-11-30",done:false}]};
  expect(reschedule(s,date).map(p=>p.date)).toEqual([date,"2026-12-02","2026-12-03"]);
 });
 it("rejects unsafe imported planner links",()=>{
  const p={id:"p",title:"x",subject:"x",minutes:10,date,done:false};
  expect(validateWorkspace({...DEFAULT_STATE,plan:[{...p,link:"/ide"}]})).toBe(true);
  for(const link of ["javascript:alert(1)","//example.com","https://example.com","/\\example.com"])expect(validateWorkspace({...DEFAULT_STATE,plan:[{...p,link}]})).toBe(false);
 });
 it("validates each project template and round trips portable projects",()=>{
  for(const template of Object.values(WEB_TEMPLATES)){
   const p={...template,updatedAt:1};expect(validProject(p)).toBe(true);expect(parseProject(JSON.stringify(p))).toEqual(p);
  }
  expect(parseProject("bad")).toBeNull();
  expect(findCode("one two ONE","one",1)).toBe(8);
  expect(findCode("one","one",3)).toBe(0);
  expect(findCode("one","absent",0)).toBe(-1);
  expect(indentForLine("  if (x) {",10)).toBe("\n    ");
 });
});

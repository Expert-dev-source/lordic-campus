import { describe,it,expect } from "vitest";
import { validateWorkspace } from "@/lib/workspace-validation";
import { DEFAULT_STATE } from "@/lib/state";
describe("workspace validation",()=>{
 it("accepts current and older exports",()=>{
  expect(validateWorkspace(DEFAULT_STATE)).toBe(true);
  expect(validateWorkspace({version:1})).toBe(true);
 });
 it("rejects malformed or unsupported data",()=>{
  for(const bad of [null,[],{version:2},{version:1,notes:null},{version:1,exercises:{x:{passed:"yes"}}},{version:1,profile:{name:"Ada",institution:"",dailyMinutes:0}},{version:1,exams:[{}]},JSON.parse('{"version":1,"__proto__":{}}'),JSON.parse('{"version":1,"done":{"__proto__":0}}')])expect(validateWorkspace(bad)).toBe(false);
 });
 it("supports new learning progress",()=>{
  expect(validateWorkspace({...DEFAULT_STATE,academic:{"intro-se-1":{best:3,attempts:2,evidence:"Test plan"}},javascript:{values:{code:"return 1",attempts:1,best:3,passed:true}}})).toBe(true);
 });
});

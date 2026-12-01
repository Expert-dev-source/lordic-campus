import {describe,it,expect} from "vitest";
import {STARTER,MAX_FILE,validProject,exportWebsite} from "@/lib/ide-project";
import {DEFAULT_STATE,merge} from "@/lib/state";
import {validateWorkspace} from "@/lib/workspace-validation";
describe("Campus Code project storage",()=>{
 const p={...STARTER,updatedAt:1};
 it("validates projects and rejects malformed or oversized files",()=>{
  expect(validProject(p)).toBe(true);
  expect(validProject({...p,js:"x".repeat(MAX_FILE+1)})).toBe(false);
  expect(validProject({...p,name:" "})).toBe(false);
  expect(validProject({...p,updatedAt:-1})).toBe(false);
 });
 it("exports standalone HTML with the three sources",()=>{
  const out=exportWebsite(p);expect(out).toContain(p.html);expect(out).toContain(p.css);expect(out).toContain(p.js);
 });
 it("preserves old exports and validates IDE backups",()=>{
  const {ide,...legacy}=DEFAULT_STATE;
  expect(merge(legacy).ide).toEqual({});
  expect(validateWorkspace({...legacy,ide:{a:p}})).toBe(true);
  expect(merge({...legacy,ide:{a:p}}).ide).toEqual({a:p});
  expect(validateWorkspace({...legacy,ide:Object.fromEntries(Array.from({length:9},(_,i)=>["p"+i,p]))})).toBe(false);
 });
});

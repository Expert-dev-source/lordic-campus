import {describe,it,expect} from "vitest";
import {trace,parseValues,type Algorithm} from "@/lib/algorithm-trace";
import {FRONTEND_LABS} from "@/data/frontend-labs";
import {TS_LESSONS} from "@/data/typescript-workshop";
import {DESIGN_LESSONS} from "@/data/design-workshop";
import {DEFAULT_STATE,merge} from "@/lib/state";
import {validateWorkspace} from "@/lib/workspace-validation";

describe("engineering studios",()=>{
 const inputs=[[],[0],[3,2,1],[1,2,3],[4,4,-1,0],[-4,-8,-1],[9,5,1,3,2,0]];
 for(const algorithm of ["bubble","insertion"] as const)it(algorithm+" sorts without mutating input",()=>{
  for(const input of inputs){const original=input.slice();const frames=trace(input,algorithm,0);
   expect(frames[frames.length-1].values).toEqual([...input].sort((a,b)=>a-b));expect(input).toEqual(original);
   for(let i=1;i<frames.length;i++){expect(frames[i].comparisons).toBeGreaterThanOrEqual(frames[i-1].comparisons);expect(frames[i].writes).toBeGreaterThanOrEqual(frames[i-1].writes);}
  }
 });
 for(const algorithm of ["linear","binary"] as const)it(algorithm+" detects present and absent targets",()=>{
  for(const input of inputs)for(const target of [-8,0,4,7]){const frames=trace(input,algorithm,target);const last=frames[frames.length-1];expect(last.sorted.length>0).toBe(input.includes(target));if(last.sorted.length)expect(last.values[last.sorted[0]]).toBe(target);}
 });
 it("bounds inputs",()=>{
  expect(parseValues("1,-4,99")).toEqual([1,-4,99]);
  for(const raw of ["","1,,2","100","1.5",Array(17).fill("1").join(",")])expect(parseValues(raw)).toBeNull();
 });
 it("validates authored content",()=>{
  expect(FRONTEND_LABS).toHaveLength(7);expect(TS_LESSONS).toHaveLength(8);expect(DESIGN_LESSONS).toHaveLength(7);
  for(const l of [...TS_LESSONS,...DESIGN_LESSONS]){expect(l.answer).toBeGreaterThanOrEqual(0);expect(l.answer).toBeLessThan(l.options.length);expect(l.why.trim()).not.toBe("");}
  for(const l of FRONTEND_LABS)expect(l.criteria).toHaveLength(3);
 });
 it("preserves new workshop fields and accepts older exports",()=>{
  const {frontend,workshop,...old}=DEFAULT_STATE;
  expect(merge(old).frontend).toEqual({});expect(merge(old).workshop).toEqual({});
  const saved={...old,frontend:{semantic:{html:"<main></main>",css:"",reviewed:false,at:1}},workshop:{"ts-values":{passed:true,evidence:"example"}}};
  expect(validateWorkspace(saved)).toBe(true);expect(merge(saved).workshop).toEqual(saved.workshop);expect(merge(saved).frontend).toEqual(saved.frontend);
 });
});

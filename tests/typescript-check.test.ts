import {describe,it,expect} from "vitest";
import {readFileSync} from "node:fs";
import {checkTypeScript} from "@/lib/typescript-check";
const lib=readFileSync("public/typescript-lib.d.ts","utf8");
describe("TypeScript teaching compiler",()=>{
 it("accepts supported types, generics, narrowing and promises",()=>{
  for(const source of ["const count:number=3;", "function first<T>(items:T[]):T|undefined{return items[0];}", "function format(v:string|number){return typeof v==='number'?v.toFixed(2):v.trim();}", "async function load():Promise<string>{return 'ready';}"]){expect(checkTypeScript(source,lib).diagnostics).toEqual([]);}
 });
 it("reports type errors, unknown APIs and unavailable imports",()=>{
  expect(checkTypeScript("const count:number='3';",lib).diagnostics.some(d=>d.code===2322)).toBe(true);
  expect(checkTypeScript("document.title;",lib).diagnostics.length).toBeGreaterThan(0);
  expect(checkTypeScript("import x from 'unavailable';",lib).diagnostics.length).toBeGreaterThan(0);
 });
 it("emits JavaScript without executing it",()=>{
  const result=checkTypeScript("const answer:number=42;",lib);
  expect(result.javascript).toContain("const answer = 42");
  expect(result.javascript).not.toContain(":number");
 });
});

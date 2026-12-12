import {describe,it,expect} from "vitest";
import {spawnSync} from "node:child_process";
import {SQL_LABS,SQL_SCHEMA,SQL_SEEDS} from "@/data/sql-labs";
import {DEFAULT_STATE,merge} from "@/lib/state";
import {validateWorkspace} from "@/lib/workspace-validation";
function run(sql:string,solution?:string){
 const p=spawnSync("python3",["-c","import sys,runpy; engine=runpy.run_path('public/sql-engine.py'); print(engine['execute_json'](sys.stdin.read()))"],{input:JSON.stringify({schema:SQL_SCHEMA,seeds:SQL_SEEDS,sql,solution}),encoding:"utf8",timeout:5000});
 if(p.error||p.status!==0)throw Error(p.error?.message??p.stderr);
 return JSON.parse(p.stdout);
}
describe("SQLite laboratory",()=>{
 it("provides twelve unique challenges",()=>expect(new Set(SQL_LABS.map(l=>l.id)).size).toBe(12));
 for(const lab of SQL_LABS){
  it(lab.title+" accepts the reference and rejects the incomplete starter",()=>{
   const ref=run(lab.solution,lab.solution);
   expect(ref.cases?.map((c:{passed:boolean})=>c.passed)).toEqual([true,true]);
   const start=run(lab.starter,lab.solution);
   expect(start.error||start.cases.some((c:{passed:boolean})=>!c.passed)).toBeTruthy();
  });
 }
 it("rejects writes, attached databases, unsafe functions and oversized results",()=>{
  for(const q of ["DELETE FROM students","UPDATE students SET name='x'","DROP TABLE students","ATTACH DATABASE 'x.db' AS x","PRAGMA query_only=OFF","SELECT load_extension('x')","SELECT * FROM sqlite_master","SELECT 1; SELECT 2","WITH RECURSIVE x(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM x) SELECT SUM(n) FROM x","WITH RECURSIVE x(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM x WHERE n<300) SELECT n FROM x"])expect(run(q).error).toBeTruthy();
 });
 it("accepts equivalent aliases and retains progress in old and new workspaces",()=>{
  expect(run("SELECT id AS identifier,name AS student FROM students ORDER BY id",SQL_LABS[0].solution).cases.map((c:{passed:boolean})=>c.passed)).toEqual([true,true]);
  const {sql,...legacy}=DEFAULT_STATE;
  expect(merge(legacy).sql).toEqual({});
  const progress={select:{code:"SELECT id,name FROM students",attempts:1,best:2,passed:true}};
  expect(validateWorkspace({...legacy,sql:progress})).toBe(true);
  expect(merge({...legacy,sql:progress}).sql).toEqual(progress);
 });
});

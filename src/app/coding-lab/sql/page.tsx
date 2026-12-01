"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {SQL_LABS,SQL_SCHEMA,SQL_SEEDS,type SqlLab} from "@/data/sql-labs";
import {SqlRunner,type SqlResult,type SqlTable} from "@/lib/sql-runner";
import {useStore,type JsProgress} from "@/lib/store";
import {Badge,PageHeader,ProgressBar} from "@/components/ui";

function ResultTable({table,title}:{table:SqlTable;title:string}){
 return <div className="min-w-0"><h3 className="mb-2 font-semibold text-sm">{title} <span className="font-normal text-ink-500">· {table.rows.length} rows</span></h3><div className="overflow-x-auto rounded-lg border border-ink-100"><table className="w-full text-left text-sm"><thead className="bg-ink-50">{<tr>{table.columns.map((col,i)=><th key={i} scope="col" className="px-3 py-2 font-medium">{col}</th>)}</tr>}</thead><tbody>{table.rows.map((row,i)=><tr key={i} className="border-t border-ink-100">{row.map((value,j)=><td key={j} className="max-w-xs break-words px-3 py-2 font-mono text-xs">{value===null?<span className="italic text-ink-500">NULL</span>:String(value)}</td>)}</tr>)}</tbody></table>{!table.rows.length&&<p className="p-3 text-sm text-ink-500">No matching rows.</p>}</div></div>;
}
export default function SqlLabPage(){
 const {state,update}=useStore();
 const [chosen,setChosen]=useState<string|null>(null);
 const lab=SQL_LABS.find(l=>l.id===chosen)??SQL_LABS.find(l=>!state.sql[l.id]?.passed)??SQL_LABS[0];
 const passed=SQL_LABS.filter(l=>state.sql[l.id]?.passed).length;
 return <div className="space-y-5">
  <PageHeader title="SQL laboratory" subtitle="Query a real relational database, understand the results and solve increasingly difficult challenges." actions={<Link href="/coding-lab" className="btn">All labs</Link>}/>
  <section className="rounded-2xl bg-ink-900 p-5 text-white sm:p-7"><p className="text-xs uppercase tracking-widest text-gold-300">Database engineering</p><h2 className="mt-2 font-serif text-3xl font-semibold">From SELECT to reporting.</h2><p className="mt-2 text-sm text-ink-100">12 guided challenges · 2 datasets per challenge · SQLite on your device. Your queries never touch the live campus database.</p><p className="mb-2 mt-4 text-sm">{passed}/{SQL_LABS.length} challenges passed</p><ProgressBar label="SQL challenges passed" value={passed/SQL_LABS.length*100}/></section>
  <div className="grid min-w-0 gap-4 xl:grid-cols-[250px_minmax(0,1fr)]">
   <nav className="card self-start" aria-label="SQL challenges"><h2 className="h3 mb-3">Learning sequence</h2><label className="block xl:hidden"><span className="sr-only">Select challenge</span><select className="input" value={lab.id} onChange={e=>setChosen(e.target.value)}>{SQL_LABS.map((l,i)=><option key={l.id} value={l.id}>{i+1}. {l.title}{state.sql[l.id]?.passed?" (passed)":""}</option>)}</select></label><ol className="hidden space-y-2 xl:block">{SQL_LABS.map((l,i)=><li key={l.id}><button className={`w-full rounded-lg border p-3 text-left text-sm ${lab.id===l.id?"border-gold-500 bg-gold-50":"border-ink-100"}`} aria-current={lab.id===l.id?"step":undefined} onClick={()=>setChosen(l.id)}><span className="block font-medium">{i+1}. {l.title}</span><span className="text-xs text-ink-500">{state.sql[l.id]?.passed?"Passed":"Practice"}</span></button></li>)}</ol></nav>
   <SqlExercise key={lab.id} lab={lab} saved={state.sql[lab.id]} save={change=>{setChosen(lab.id);update(s=>({...s,sql:{...s.sql,[lab.id]:{...(s.sql[lab.id]??{code:lab.starter,attempts:0,best:0,passed:false}),...change}}}));}} next={()=>{setChosen(SQL_LABS[SQL_LABS.indexOf(lab)+1]?.id??lab.id);window.scrollTo({top:0});}}/>
  </div>
  <p className="muted">Practice results are browser-scored, not certified. This read-only SQLite lab supports one SELECT or WITH query at a time; SQL syntax and features vary across database engines. After the runtime is cached it can work offline, subject to browser storage availability.</p>
 </div>;
}
function SqlExercise({lab,saved,save,next}:{lab:SqlLab;saved?:JsProgress;save:(change:Partial<JsProgress>)=>void;next:()=>void}){
 const [sql,setSql]=useState(saved?.code??lab.starter);
 const [result,setResult]=useState<SqlResult|null>(null);
 const [running,setRunning]=useState(false);
 const [status,setStatus]=useState("");
 const [hints,setHints]=useState(0);
 const [solution,setSolution]=useState(false);
 const [data,setData]=useState<SqlTable|null>(null);
 const [notice,setNotice]=useState("");
 const runner=useRef<SqlRunner|null>(null);
 const active=useRef(false);
 useEffect(()=>{active.current=true;return()=>{active.current=false;runner.current?.dispose();runner.current=null;};},[]);
 async function run(query:string,grade:boolean,inspect=false){
  if(running)return;
  const r=runner.current??new SqlRunner();runner.current=r;setRunning(true);setStatus("Loading SQLite…");setNotice("");if(!inspect)setResult(null);
  try{
   const output=await r.run({schema:SQL_SCHEMA,seeds:SQL_SEEDS,sql:query,...(grade?{solution:lab.solution}:{})},()=>{if(active.current)setStatus("Executing query…");});
   if(!active.current)return;
   if(inspect){if("error" in output)setNotice(output.error);else setData(output.table);return;}
   setResult(output);
   if(grade&&"cases" in output){const score=output.cases.filter(c=>c.passed).length;save({code:query,attempts:(saved?.attempts??0)+1,best:Math.max(saved?.best??0,score),passed:!!saved?.passed||score===SQL_SEEDS.length});}
  }finally{if(active.current){setRunning(false);setStatus("");}}
 }
 return <article className="min-w-0 space-y-4">
  <section className="card"><div className="flex flex-wrap gap-2"><Badge tone="gold">SQLite</Badge>{saved?.passed&&<Badge tone="green">Passed</Badge>}</div><h2 className="h2 mt-3">{lab.title}</h2><p className="mt-3 leading-7">{lab.lesson}</p><h3 className="h3 mt-5">Your task</h3><p className="mt-2 leading-7">{lab.prompt}</p><p className="muted mt-2">Column aliases are flexible, but column count, values and row order must match.</p></section>
  <section className="card"><h3 className="h3">Explore the database</h3><p className="muted mt-2">Three tables, linked by student and course IDs. A fresh database is created for each query.</p><pre className="code whitespace-pre-wrap break-words"><code>{SQL_SCHEMA}</code></pre><div className="flex flex-wrap gap-2">{["students","courses","enrolments"].map(table=><button key={table} className="btn btn-sm" disabled={running} onClick={()=>void run("SELECT * FROM "+table+(table==="enrolments"?" ORDER BY student_id, course_id":" ORDER BY id"),false,true)}>View {table}</button>)}</div>{data&&<div className="mt-4"><ResultTable table={data} title="Sample records"/></div>}</section>
  <section className="card"><label htmlFor="sql-editor" className="h3">Your SQL query</label><textarea id="sql-editor" className="editor mt-3 min-h-40 rounded-xl" value={sql} disabled={running} spellCheck={false} autoCapitalize="off" autoCorrect="off" maxLength={12000} onChange={e=>{setSql(e.target.value);setResult(null);setNotice("");}}/>
   <div className="mt-3 flex flex-wrap gap-2"><button className="btn" disabled={running||!sql.trim()} onClick={()=>void run(sql,false)}>Run query</button><button className="btn btn-gold" disabled={running||!sql.trim()} onClick={()=>void run(sql,true)}>Check answer</button><button className="btn" disabled={running} onClick={()=>{save({code:sql});setNotice("Draft saved.");}}>Save draft</button><button className="btn" disabled={running} onClick={()=>{setSql(lab.starter);setResult(null);}}>Reset</button>{running&&<button className="btn border-red-300" onClick={()=>runner.current?.stop()}>Stop</button>}</div>
   <p className="muted mt-2" role="status">{status||notice||`Attempts: ${saved?.attempts??0} · Best: ${saved?.best??0}/${SQL_SEEDS.length}`}</p>
   {result&&<div className="mt-4 space-y-4" aria-live="polite">{"error" in result?<p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{result.error}</p>:<><ResultTable table={result.table} title="Your query result"/>{result.cases.length>0&&<div className="space-y-2"><p className="font-semibold">{result.cases.filter(c=>c.passed).length}/{result.cases.length} datasets passed</p>{result.cases.map((c,i)=><p key={i} className={`rounded-lg p-3 text-sm ${c.passed?"bg-emerald-50 text-emerald-800":"bg-red-50 text-red-800"}`}>Dataset {i+1} ({i===0?"sample":"additional"}): {c.passed?"Passed":c.error}</p>)}</div>}{result.expected&&!result.cases.every(c=>c.passed)&&<ResultTable table={result.expected} title="Expected sample result"/>}</>}</div>}
  </section>
  <section className="card"><h3 className="h3">Hints</h3>{lab.hints.slice(0,hints).map(h=><p className="mt-2 rounded-lg bg-gold-50 p-3 text-sm" key={h}>{h}</p>)}<div className="mt-3 flex flex-wrap gap-2"><button className="btn" disabled={hints>=lab.hints.length} onClick={()=>setHints(h=>h+1)}>Show next hint</button><button className="btn" disabled={hints<lab.hints.length||solution} onClick={()=>setSolution(true)}>Reveal reference query</button></div>{solution&&<pre className="code"><code>{lab.solution}</code></pre>}</section>
  {SQL_LABS.indexOf(lab)<SQL_LABS.length-1&&<button className="btn btn-primary" disabled={running} onClick={next}>Next challenge →</button>}
 </article>;
}

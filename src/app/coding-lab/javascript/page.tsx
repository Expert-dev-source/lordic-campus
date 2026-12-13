"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { JS_LABS, type JsLab } from "@/data/javascript-labs";
import { useStore, type JsProgress } from "@/lib/store";
import { Badge, Loading, ProgressBar } from "@/components/ui";

type Row = { passed: boolean; actual: string; error: string };
type Result = { rows: Row[] } | { error: string };
type Pending = { id: string; code: string };
export default function JavaScriptLab() {
 const {state,ready,update}=useStore();
 const [selected,setSelected]=useState<string|null>(null);
 if (!ready) return <Loading />;
 const lab=JS_LABS.find(l=>l.id===selected) ?? JS_LABS.find(l=>!state.javascript[l.id]?.passed) ?? JS_LABS[0];
 const passed=JS_LABS.filter(l=>state.javascript[l.id]?.passed).length;
 return <div className="space-y-5">
  <section className="rounded-2xl bg-ink-900 p-5 text-white sm:p-7">
   <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Programming laboratory / JavaScript</p>
   <h1 className="mt-2 font-serif text-3xl font-semibold">Learn JavaScript by writing it.</h1>
   <p className="mt-2 max-w-2xl text-ink-100">Sixteen sequential labs, from values to asynchronous functions and checkout logic. No installation required. Code runs on your device.</p>
   <p className="mb-2 mt-5 text-sm">{passed}/{JS_LABS.length} labs passed</p><ProgressBar value={passed/JS_LABS.length*100} label="JavaScript labs passed" />
   <Link href="/coding-lab" className="mt-4 inline-block text-sm underline">Return to Python laboratory</Link>
  </section>
  <div className="grid min-w-0 gap-4 xl:grid-cols-[250px_minmax(0,1fr)]">
   <nav className="card self-start" aria-label="JavaScript labs"><h2 className="h3 mb-3">Lab sequence</h2><label className="block xl:hidden"><span className="sr-only">Choose a JavaScript lab</span><select className="input" value={lab.id} onChange={e=>setSelected(e.target.value)}>{JS_LABS.map(l=><option key={l.id} value={l.id}>{l.title}{state.javascript[l.id]?.passed?" (passed)":""}</option>)}</select></label><ol className="hidden space-y-2 xl:block">{JS_LABS.map(l=><li key={l.id}><button type="button" aria-current={l.id===lab.id?"step":undefined} onClick={()=>setSelected(l.id)} className={`w-full rounded-lg border p-3 text-left text-sm ${l.id===lab.id?"border-gold-500 bg-gold-50":"border-ink-100 hover:bg-ink-50"}`}><span className="block font-medium">{l.title}</span><span className="text-xs text-ink-500">{state.javascript[l.id]?.passed?"Passed":state.javascript[l.id]?.attempts?"Attempted":"Not attempted"}</span></button></li>)}</ol></nav>
   <Lab key={lab.id} lab={lab} saved={state.javascript[lab.id]} onSave={change=>{setSelected(lab.id);update(s=>({...s,javascript:{...s.javascript,[lab.id]:{...(s.javascript[lab.id]??{code:lab.starter,attempts:0,best:0,passed:false}),...change}}}));}} onNext={()=>{setSelected(JS_LABS[JS_LABS.indexOf(lab)+1]?.id??lab.id);window.scrollTo({top:0,behavior:"auto"});}} />
  </div>
  <p className="muted">Results are formative, client-scored and not independently certified. Additional cases are hidden from the interface, not from the source code. Never enter credentials or personal information. Browser worker support is required.</p>
 </div>;
}
function Lab({lab,saved,onSave,onNext}:{lab:JsLab;saved?:JsProgress;onSave:(p:Partial<JsProgress>)=>void;onNext:()=>void}) {
 const [code,setCode]=useState(saved?.code??lab.starter);
 const [pending,setPending]=useState<Pending|null>(null);
 const [result,setResult]=useState<Result|null>(null);
 const [hints,setHints]=useState(0);
 const [showSolution,setShowSolution]=useState(false);
 const frame=useRef<HTMLIFrameElement>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const active=useRef<string|null>(null);
 const finishRef=useRef<(r:Result)=>void>(()=>{});
 const finish=(r:Result)=>{
   if(!active.current)return;
   active.current=null;
   if(timer.current)clearTimeout(timer.current);
   setPending(null);setResult(r);
   if("rows" in r){
     const score=r.rows.filter(row=>row.passed).length;
     onSave({code,attempts:(saved?.attempts??0)+1,best:Math.max(saved?.best??0,score),passed:!!saved?.passed||score===lab.tests.length});
   }
 };
 finishRef.current=finish;
 useEffect(()=>{
  const listener=(event:MessageEvent)=>{
    if(event.source!==frame.current?.contentWindow||event.origin!=="null"||!active.current)return;
    const data=event.data;
    if(!data||data.kind!=="lordic-js-result"||data.id!==active.current)return;
    if(typeof data.error==="string"){finishRef.current({error:data.error.slice(0,500)});return;}
    if(!Array.isArray(data.rows)||data.rows.length!==lab.tests.length||!data.rows.every((r:unknown)=>!!r&&typeof r==="object"&&typeof (r as Row).passed==="boolean"&&typeof (r as Row).actual==="string"&&typeof (r as Row).error==="string")){finishRef.current({error:"Invalid runner response."});return;}
    finishRef.current({rows:data.rows.map((r:Row)=>({passed:r.passed,actual:r.actual.slice(0,500),error:r.error.slice(0,500)}))});
  };
  window.addEventListener("message",listener);
  return()=>{window.removeEventListener("message",listener);active.current=null;if(timer.current)clearTimeout(timer.current);};
 },[lab.tests.length]);
 const run=()=>{
  if(active.current||!code.trim()||code.length>20000)return;
  const id=crypto.randomUUID();
  active.current=id;setResult(null);setPending({id,code});
  timer.current=setTimeout(()=>finishRef.current({error:"The runner did not respond. Check browser support or retry."}),8000);
 };
 return <article className="min-w-0 space-y-4">
  <section className="card">
   <div className="flex flex-wrap items-center gap-2"><Badge tone="gold">JavaScript</Badge>{saved?.passed&&<Badge tone="green">Passed</Badge>}</div>
   <h2 className="h2 mt-3">{lab.title}</h2><p className="mt-3 leading-7">{lab.lesson}</p>
   <h3 className="h3 mt-5">Example</h3><pre className="code"><code>{lab.example}</code></pre>
   <h3 className="h3 mt-5">Your challenge</h3><p className="mt-2 leading-6">{lab.prompt}</p>
   <div className="mt-4 space-y-2">{lab.tests.filter(t=>!t.hidden).map((t,i)=><div key={i} className="rounded-lg bg-ink-50 p-3 text-sm"><p className="break-all font-mono">{lab.fn}({t.args.map(a=>JSON.stringify(a)).join(", ")})</p><p className="mt-1 break-all font-mono">Expected: {JSON.stringify(t.expected)}</p></div>)}</div>
  </section>
  <section className="card">
   <label htmlFor="js-code" className="h3">Your code</label>
   <textarea id="js-code" className="editor mt-3 min-h-56 rounded-xl" value={code} disabled={!!pending} maxLength={20000} spellCheck={false} autoCapitalize="off" autoCorrect="off" onChange={e=>{setCode(e.target.value);setResult(null);}} />
   <div className="mt-3 flex flex-wrap gap-2"><button className="btn btn-gold" disabled={!!pending||!code.trim()} onClick={run}>{pending?"Running…":"Run tests"}</button><button className="btn" disabled={!!pending} onClick={()=>onSave({code})}>Save draft</button><button className="btn" disabled={!!pending} onClick={()=>{setCode(lab.starter);setResult(null);}}>Reset editor</button>{pending&&<button className="btn" onClick={()=>finish({error:"Execution cancelled."})}>Stop</button>}</div>
   {pending&&<iframe key={pending.id} ref={frame} title="Isolated JavaScript runner" sandbox="allow-scripts" src="/javascript-sandbox.html" className="hidden" onLoad={()=>frame.current?.contentWindow?.postMessage({kind:"lordic-js-run",id:pending.id,code:pending.code,fn:lab.fn,tests:lab.tests},"*")} />}
   <div aria-live="polite" className="mt-4">{result&&("error" in result?<p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{result.error}</p>:<><p className="font-semibold">{result.rows.filter(r=>r.passed).length}/{lab.tests.length} tests passed</p><ol className="mt-2 space-y-2">{result.rows.map((r,i)=><li key={i} className={`rounded-lg border p-3 text-sm ${r.passed?"border-emerald-200 bg-emerald-50":"border-red-200 bg-red-50"}`}><strong>Case {i+1}{lab.tests[i].hidden?" (additional)":""}: {r.passed?"Passed":"Failed"}</strong>{!lab.tests[i].hidden&&r.actual&&<p className="mt-1 break-all font-mono">Received: {r.actual}</p>}{r.error&&<p className="mt-1 break-words">{r.error}</p>}</li>)}</ol></>)}</div>
   <p className="muted mt-3">Attempts: {saved?.attempts??0} · Best: {saved?.best??0}/{lab.tests.length}</p>
  </section>
  <section className="card"><h3 className="h3">Stuck? Get a hint.</h3><div className="mt-3 space-y-2">{lab.hints.slice(0,hints).map(h=><p className="rounded-lg bg-gold-50 p-3 text-sm" key={h}>{h}</p>)}</div><div className="mt-3 flex flex-wrap gap-2"><button className="btn" disabled={hints>=lab.hints.length} onClick={()=>setHints(h=>h+1)}>Show next hint</button><button className="btn" disabled={showSolution||hints<lab.hints.length} onClick={()=>setShowSolution(true)}>Reveal reference solution</button></div>{showSolution&&<pre className="code"><code>{lab.solution}</code></pre>}</section>
  {JS_LABS.indexOf(lab)<JS_LABS.length-1&&<button className="btn btn-primary" onClick={onNext}>Next lab →</button>}
 </article>;
}

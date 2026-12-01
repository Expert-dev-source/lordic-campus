"use client";
import {useEffect,useRef,useState} from "react";
import type {TypeDiagnostic} from "@/lib/typescript-check";
type Result={diagnostics:TypeDiagnostic[];javascript:string}|{error:string};
export default function TypeScriptChecker({source}:{source:string}){
 const worker=useRef<Worker|null>(null);
 const timer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const [result,setResult]=useState<Result|null>(null);
 const [busy,setBusy]=useState(false);
 const stop=()=>{if(timer.current)clearTimeout(timer.current);worker.current?.terminate();worker.current=null;};
 useEffect(()=>()=>stop(),[]);
 useEffect(()=>{stop();setResult(null);setBusy(false);},[source]);
 function run(){
  stop();setResult(null);setBusy(true);
  try{
   const w=new Worker(new URL("../lib/typescript-check.worker.ts",import.meta.url));worker.current=w;
   const finish=(r:Result)=>{if(worker.current!==w)return;stop();setResult(r);setBusy(false);};
   w.onmessage=e=>finish(e.data);w.onerror=()=>finish({error:"TypeScript worker could not start."});
   timer.current=setTimeout(()=>finish({error:"Type checking timed out. Try a shorter program."}),30000);
   w.postMessage({id:1,source});
  }catch{stop();setBusy(false);setResult({error:"This browser could not load the type checker."});}
 }
 return <div className="mt-4 space-y-3"><button type="button" className="btn btn-gold" disabled={busy||!source.trim()} onClick={run}>{busy?"Checking types…":"Type-check implementation"}</button><p className="muted">Strict TypeScript checking runs locally in a worker using a small built-in teaching library. Imports, DOM and Node APIs are not supported. The emitted JavaScript is shown but never executed.</p>{result&&<div role="status" className="space-y-2">{'error' in result?<p className="text-red-700 text-sm">{result.error}</p>:<><p className="font-medium">{result.diagnostics.length?result.diagnostics.length+" reported type errors":"No type errors in the supported environment."}</p>{result.diagnostics.map((d,i)=><p key={i} className="rounded-lg bg-red-50 p-3 text-sm break-words">Line {d.line}, column {d.column} · TS{d.code}: {d.message}</p>)}{!result.diagnostics.length&&<details><summary className="cursor-pointer text-sm">View emitted JavaScript</summary><pre className="code"><code>{result.javascript}</code></pre></details>}</>}</div>}</div>;
}

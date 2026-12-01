import type { PyTest } from "./types";
export type TestResult = { expr:string; expected:string; hidden:boolean; got:string|null; pass:boolean; error:string|null };
export type RunResult = { stdout:string; error:string|null; results:TestResult[]|null; timedOut?:boolean };
let busy=false;
let counter=0;
const failed=(error:string,timedOut=false):RunResult=>({stdout:"",error,results:null,timedOut});
export async function runPython(code:string,opts:{stdin?:string;tests?:PyTest[]}={}):Promise<RunResult>{
 if(typeof document==="undefined")return failed("Python requires a browser.");
 if(busy)return failed("Another Python run is in progress.");
 if(code.length>60000||(opts.stdin?.length??0)>20000||(opts.tests?.length??0)>100)return failed("Input exceeds runner limits.");
 busy=true;
 return new Promise(resolve=>{
  const frame=document.createElement("iframe");const id=++counter;
  frame.title="Isolated Python execution";frame.hidden=true;frame.setAttribute("sandbox","allow-scripts");frame.referrerPolicy="no-referrer";
  let settled=false,timer:ReturnType<typeof setTimeout>;
  function finish(result:RunResult){if(settled)return;settled=true;clearTimeout(timer);window.removeEventListener("message",message);frame.remove();busy=false;resolve(result);}
  function message(e:MessageEvent){
   if(e.source!==frame.contentWindow||e.origin!=="null"||e.data?.kind!=="campus-python-result"||e.data.id!==id)return;
   const d=e.data;
   if(d.type==="started"){clearTimeout(timer);timer=setTimeout(()=>finish(failed("Python exceeded its execution limit.",true)),12000);return;}
   if(d.type!=="result")return;
   const rows=Array.isArray(d.results)?d.results.slice(0,100):null;
   if(rows&&!rows.every((x:unknown)=>!!x&&typeof x==="object"&&typeof (x as TestResult).pass==="boolean"&&typeof (x as TestResult).expr==="string"))return finish(failed("Invalid runner response."));
   finish({stdout:typeof d.stdout==="string"?d.stdout.slice(0,20000):"",error:typeof d.error==="string"?d.error.slice(0,4000):null,results:rows,timedOut:d.timedOut===true});
  }
  window.addEventListener("message",message);
  timer=setTimeout(()=>finish(failed("Python runtime could not load. Reconnect and retry.")),75000);
  frame.onload=()=>frame.contentWindow?.postMessage({kind:"campus-python-run",id,code,stdin:opts.stdin??"",tests:opts.tests},"*");
  frame.onerror=()=>finish(failed("Python sandbox could not load."));
  try{frame.src="/runner/python";document.body.appendChild(frame);}catch{finish(failed("Python sandbox unavailable."));}
 });
}

import {NextResponse} from "next/server";
export const dynamic="force-dynamic";
export async function GET(request:Request){
 const origin=new URL(request.url).origin;
 if(!/^https?:\/\/[a-zA-Z0-9.:[\]-]+$/.test(origin))return new NextResponse("Invalid runner origin",{status:400});
 const runtime=origin+"/pyodide/";
 const workerUrl=origin+"/pyodide-worker.mjs";
 const csp=["sandbox allow-scripts","default-src 'none'","script-src 'unsafe-inline' 'unsafe-eval' blob: "+runtime,"worker-src blob:","connect-src "+runtime+" "+workerUrl,"object-src 'none'","base-uri 'none'","form-action 'none'","frame-ancestors 'self'"].join("; ");
 const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Isolated Python runner</title></head><body><script>
 "use strict";
 const runtime=${JSON.stringify(runtime)}, workerUrl=${JSON.stringify(workerUrl)};
 let used=false, worker, url, timeout;
 addEventListener("message",async ({source,data})=>{
  if(source!==parent||used||!data||data.kind!=="campus-python-run")return;
  used=true;
  const {id,code,stdin,tests}=data;
  const send=(payload)=>parent.postMessage({kind:"campus-python-result",id,...payload},"*");
  const finish=(payload)=>{clearTimeout(timeout);if(worker)worker.terminate();if(url)URL.revokeObjectURL(url);send({type:"result",...payload});};
  if(typeof code!=="string"||code.length>60000||typeof stdin!=="string"||stdin.length>20000||(tests!==undefined&&(!Array.isArray(tests)||tests.length>100))){finish({stdout:"",error:"Input exceeds runner limits.",results:null});return;}
  timeout=setTimeout(()=>finish({stdout:"",error:"Python runtime could not load in 60 seconds.",results:null}),60000);
  try{
   const res=await fetch(workerUrl,{credentials:"omit",redirect:"error"});
   if(!res.ok)throw Error("Worker unavailable");
   const source=(await res.text()).replace('"/pyodide/pyodide.mjs"',JSON.stringify(runtime+"pyodide.mjs")).replace('"/pyodide/"',JSON.stringify(runtime));
   url=URL.createObjectURL(new Blob([source],{type:"text/javascript"}));
   worker=new Worker(url,{type:"module"});
   worker.onmessage=({data:message})=>{
    if(!message||message.id!==id)return;
    if(message.type==="started"){clearTimeout(timeout);timeout=setTimeout(()=>finish({stdout:"",error:"Execution exceeded 10 seconds.",results:null,timedOut:true}),10000);send({type:"started"});}
    else if(message.type==="result")finish({stdout:message.stdout,error:message.error,results:message.results});
   };
   worker.onerror=()=>finish({stdout:"",error:"The isolated Python runtime failed to initialize.",results:null});
   worker.postMessage({id,code,stdin,tests});
  }catch{finish({stdout:"",error:"The isolated Python runtime is unavailable.",results:null});}
 },{once:false});
 </script></body></html>`;
 return new NextResponse(html,{headers:{"Content-Type":"text/html; charset=utf-8","Content-Security-Policy":csp,"Referrer-Policy":"no-referrer","Cache-Control":"public, max-age=0, must-revalidate","X-Content-Type-Options":"nosniff"}});
}

export type SqlTable={columns:string[];rows:(string|number|null)[][]};
export type SqlResult={table:SqlTable;cases:{passed:boolean;error:string}[];expected?:SqlTable}|{error:string};
type Payload={schema:string;seeds:string[];sql:string;solution?:string};
export class SqlRunner {
 private worker:Worker|null=null;
 private cancel:((message:string)=>void)|null=null;
 private counter=0;
 run(payload:Payload,onStarted:()=>void):Promise<SqlResult>{
  if(this.cancel)return Promise.resolve({error:"A query is already running."});
  return new Promise(resolve=>{
   let worker:Worker;
   try{worker=this.worker??new Worker("/sql-worker.mjs",{type:"module"});this.worker=worker;}
   catch{return resolve({error:"This browser could not start SQLite."});}
   const id=++this.counter;
   let timer:ReturnType<typeof setTimeout>;
   const finish=(result:SqlResult,discard=false)=>{
    clearTimeout(timer);worker.removeEventListener("message",message);worker.removeEventListener("error",error);
    worker.removeEventListener("messageerror",error);this.cancel=null;
    if(discard){worker.terminate();this.worker=null;}
    resolve(result);
   };
   const error=()=>finish({error:"SQL runtime failed. Reconnect and try again."},true);
   const message=(event:MessageEvent)=>{
    if(event.data?.id!==id)return;
    if(event.data.type==="started"){clearTimeout(timer);timer=setTimeout(()=>finish({error:"Query exceeded the execution limit."},true),5000);onStarted();}
    if(event.data.type==="result")finish(event.data.result);
   };
   this.cancel=msg=>finish({error:msg},true);
   timer=setTimeout(()=>finish({error:"SQLite could not load within 60 seconds. Check your connection."},true),60000);
   worker.addEventListener("message",message);worker.addEventListener("error",error);worker.addEventListener("messageerror",error);
   try{worker.postMessage({id,payload});}catch{error();}
  });
 }
 stop(){this.cancel?.("Query stopped.");}
 dispose(){this.stop();this.worker?.terminate();this.worker=null;}
}

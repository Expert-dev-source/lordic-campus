import { loadPyodide } from "/pyodide/pyodide.mjs";
let runtime;
async function boot(){
 if(!runtime)runtime=(async()=>{
  const py=await loadPyodide({indexURL:"/pyodide/"});
  const response=await fetch("/sql-engine.py");
  if(!response.ok)throw new Error("SQL engine could not be loaded.");
  py.runPython(await response.text());
  return py;
 })();
 return runtime;
}
let busy=false;
self.onmessage=async ({data})=>{
 if(busy)return;
 busy=true;
 const {id,payload}=data??{};
 try{
  const py=await boot();
  self.postMessage({id,type:"started"});
  py.globals.set("_sql_payload",JSON.stringify(payload));
  try{
   const result=py.runPython("execute_json(_sql_payload)");
   self.postMessage({id,type:"result",result:JSON.parse(result)});
  }finally{py.globals.delete("_sql_payload");}
 }catch(e){self.postMessage({id,type:"result",result:{error:String(e?.message??e).slice(0,500)}});}
 finally{busy=false;}
};

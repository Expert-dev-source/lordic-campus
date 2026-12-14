import {checkTypeScript} from "./typescript-check";
let library:Promise<string>|undefined;
self.onmessage=async({data})=>{
 try{
  if(typeof data?.source!=="string"||data.source.length>12000)throw Error("Enter at most 12,000 characters.");
  library??=fetch("/typescript-lib.d.ts").then(r=>{if(!r.ok)throw Error("TypeScript library unavailable.");return r.text();});
  self.postMessage({id:data.id,...checkTypeScript(data.source,await library,!!data.jsx)});
 }catch(e){self.postMessage({id:data?.id,error:e instanceof Error?e.message:"Type checker unavailable."});library=undefined;}
};

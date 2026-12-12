import "server-only";
import {NextResponse} from "next/server";

export function reply(data:unknown,status=200){
 return NextResponse.json(data,{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
}
export function sameOrigin(request:Request){
 const origin=request.headers.get("origin");
 return !!origin&&origin===new URL(request.url).origin;
}
export async function readJson(request:Request,maxBytes:number){
 const reader=request.body?.getReader();
 if(!reader)throw new Error("Empty request");
 const decoder=new TextDecoder("utf-8",{fatal:true});
 let size=0,raw="";
 try{
  while(true){
   const {done,value}=await reader.read();
   if(done)break;
   size+=value.byteLength;
   if(size>maxBytes){await reader.cancel();throw new Error("Request too large");}
   raw+=decoder.decode(value,{stream:true});
  }
  raw+=decoder.decode();
  return JSON.parse(raw) as unknown;
 }finally{reader.releaseLock();}
}
export const isObject=(v:unknown):v is Record<string,unknown>=>!!v&&typeof v==="object"&&!Array.isArray(v);

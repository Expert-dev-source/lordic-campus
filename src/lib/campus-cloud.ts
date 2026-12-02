import {ACCESS_COOKIE} from "./access-policy";
import "server-only";
import { NextResponse } from "next/server";

export function config() {
  const url=process.env.SUPABASE_URL?.replace(/\/$/,"");
  const key=process.env.SUPABASE_PUBLISHABLE_KEY;
  // Browser integration fixture runs only in GitHub Actions against a loopback HTTP service.
  if(process.env.GITHUB_ACTIONS==="true"&&!process.env.VERCEL&&url==="http://127.0.0.1:3101"&&key==="sb_publishable_campus_ci_fixture")return {url,key};
  if (!url || !key || !/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url) || !key.startsWith("sb_publishable_")) return null;
  return {url,key};
}
export function reply(data:unknown,status=200) {
  return NextResponse.json(data,{status,headers:{"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
}
export function sameOrigin(request:Request) {
  const origin=request.headers.get("origin");
  return !!origin && origin===new URL(request.url).origin;
}
export function tokenFrom(request:Request) {
  const token=request.headers.get("authorization")?.match(/^Bearer ([A-Za-z0-9._-]{20,6000})$/)?.[1];
  if(token)return token;
  const cookie=request.headers.get("cookie")?.split(";").map(v=>v.trim()).find(v=>v.startsWith(ACCESS_COOKIE+"="))?.slice(ACCESS_COOKIE.length+1);
  if(!cookie||!/^[A-Za-z0-9._-]{20,6000}$/.test(cookie))return null;
  // Cookie sessions are bound to the expected workspace in account APIs.
  return cookie;
}
export async function cloudFetch(path:string, options:RequestInit={}, token?:string) {
  const cfg=config();
  if(!cfg) throw new Error("Cloud not configured");
  return fetch(cfg.url+path,{...options,cache:"no-store",redirect:"error",signal:AbortSignal.timeout(12000),headers:{"apikey":cfg.key,"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{}),...options.headers}});
}
export async function readJson(request:Request,maxBytes:number) {
  const reader=request.body?.getReader();
  if(!reader) throw new Error("Empty request");
  const decoder=new TextDecoder("utf-8",{fatal:true});
  let size=0,raw="";
  try {
    while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>maxBytes){await reader.cancel();throw new Error("Request too large");}raw+=decoder.decode(value,{stream:true});}
    raw+=decoder.decode();
    return JSON.parse(raw) as unknown;
  } finally {reader.releaseLock();}
}
export const isObject=(v:unknown):v is Record<string,unknown> => !!v && typeof v==="object" && !Array.isArray(v);
export async function authenticatedUser(token:string) {
  const res=await cloudFetch("/auth/v1/user",{},token);
  if(res.status>=500||res.status===429)throw new Error("Identity service unavailable");
  if(!res.ok)return null;
  const user=await res.json();
  if(!user||typeof user.id!=="string"||user.is_anonymous===true||!user.email_confirmed_at)return null;
  return {id:user.id,email:typeof user.email==="string"?user.email:""};
}

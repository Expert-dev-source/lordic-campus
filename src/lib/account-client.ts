"use client";
export type AccountUser={id:string;email:string};
export type Session={token:string;refreshToken:string;expiresAt:number;user:AccountUser};
export class AccountError extends Error { constructor(message:string,public status:number){super(message);} }
const KEY="lordic-campus-session-v2";
let current:Session|null=null;
let initialized=false;
let pending:Promise<Session|null>|null=null;
let generation=0;
const listeners=new Set<()=>void>();
let channel:BroadcastChannel|null=null;
function authChannel(){if(typeof window==="undefined"||typeof BroadcastChannel==="undefined")return null;if(!channel){channel=new BroadcastChannel("campus-auth-change");channel.onmessage=()=>{generation++;publish(null);window.location.reload();};}return channel;}
function valid(s:unknown):s is Session {
 if(!s||typeof s!=="object")return false;
 const v=s as Session;
 return typeof v.token==="string"&&typeof v.refreshToken==="string"&&Number.isFinite(v.expiresAt)&&typeof v.user?.id==="string"&&/^[0-9a-f-]{36}$/i.test(v.user.id)&&typeof v.user.email==="string";
}
export function getSession(){
 if(!initialized&&typeof window!=="undefined"){
  initialized=true;
  try{const raw=JSON.parse(sessionStorage.getItem(KEY)??"null");if(valid(raw))current=raw;sessionStorage.removeItem("lordic-campus-account-token");}catch{}
 }
 return current;
}
function publish(s:Session|null){
 current=s;initialized=true;
 try{sessionStorage.removeItem(KEY);}catch{}
 listeners.forEach(fn=>fn());
}
export function subscribeSession(fn:()=>void){authChannel();listeners.add(fn);return()=>{listeners.delete(fn);};}
export async function rawAccount(path:string,method="GET",body?:unknown,token?:string,expectedUser?:string){
 const r=await fetch("/api/account/"+path,{method,cache:"no-store",signal:AbortSignal.timeout(40000),headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{}),...(expectedUser?{"X-Campus-User":expectedUser}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const data=await r.json();
 if(!r.ok)throw new AccountError(data.error??"Account request failed.",r.status);
 return data;
}
function decode(d:Record<string,unknown>):Session {
 const s={token:d.token,refreshToken:d.refreshToken,expiresAt:Date.now()+Number(d.expiresIn)*1000,user:d.user};
 if(!valid(s)||s.expiresAt<=Date.now())throw new Error("Invalid session received.");
 return s;
}
export function acceptSession(d:Record<string,unknown>){
 generation++;publish(decode(d));authChannel()?.postMessage("changed");
}
export async function signIn(email:string,password:string){
 const d=await locked(()=>rawAccount("session","POST",{action:"login",email,password}));
 acceptSession(d);
}
export async function signOut(){
 await locked(()=>rawAccount("session","POST",{action:"logout"}));generation++;publish(null);authChannel()?.postMessage("changed");
}
let boot:Promise<Session|null>|null=null;
export async function locked<T>(fn:()=>Promise<T>):Promise<T>{
 if(typeof navigator==="undefined"||!navigator.locks)return fn();
 let started=false;
 try{
  return await navigator.locks.request("campus-auth-v3",{signal:AbortSignal.timeout(3000)},async()=>{started=true;return fn();});
 }catch(e){
  // A hung tab must not block sign-in forever. If the lock was never
  // granted, run without it; generation checks still guard session state.
  if(!started&&e instanceof Error&&e.name==="AbortError")return fn();
  throw e;
 }
}
export function resumeSession():Promise<Session|null>{
 if(boot)return boot;
 const old=getSession();const start=generation;
 boot=locked(async()=>{
  try{const d=await rawAccount("session","POST",{action:"resume"});if(start!==generation)return getSession();const next=decode(d);publish(next);return next;}
  catch(e){if(start===generation)publish(null);if(e instanceof AccountError&&(e.status===401||e.status===503))return null;throw e;}
 }).finally(()=>{boot=null;});
 return boot;
}
export async function freshSession(force=false):Promise<Session|null>{
 const s=getSession();if(!s)return null;
 if(!force&&s.expiresAt>Date.now()+60000)return s;
 if(pending){const result=await pending;return result?.user.id===s.user.id&&getSession()?.user.id===s.user.id?result:getSession()?.user.id===s.user.id?getSession():null;}
 const start=generation;
 pending=locked(async()=>{
  try{
   const d=await rawAccount("session","POST",{action:"resume"});
   if(start!==generation)return null;
   const next=decode(d);if(next.user.id!==s.user.id)throw new AccountError("Account changed.",401);
   publish(next);return next;
  }catch(e){if(start===generation&&e instanceof AccountError&&e.status===401){generation++;publish(null);}throw e;}
 });
 try{return await pending;}finally{pending=null;}
}
export async function accountRequest(path:string,method="GET",body?:unknown,expectedUser?:string){
 const s=await freshSession();if(!s||expectedUser&&s.user.id!==expectedUser)throw new AccountError("Sign in again.",401);
 try{return await rawAccount(path,method,body,undefined,s.user.id);}
 catch(e){
  if(!(e instanceof AccountError)||e.status!==401)throw e;
  const current=getSession();if(current?.user.id!==s.user.id)throw e;
  // Another request may already have rotated the token. Reuse its fresh session.
  const next=current.expiresAt!==s.expiresAt?await freshSession():await freshSession(true);
  if(!next||next.user.id!==s.user.id)throw e;
  return rawAccount(path,method,body,undefined,s.user.id);
 }
}

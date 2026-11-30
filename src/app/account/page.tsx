"use client";
import { useEffect,useRef,useState } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { PageHeader,Loading } from "@/components/ui";
import { validateWorkspace } from "@/lib/workspace-validation";
type User={id:string;email:string};
type Backup={workspace:unknown;revision:number;updated_at:string};
const KEY="lordic-campus-account-token";
async function api(path:string,token:string,method="GET",body?:unknown){
 const response=await fetch("/api/account/"+path,{method,cache:"no-store",headers:{"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{})},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const data=await response.json();
 if(!response.ok)throw new Error(data.error??"Request failed.");
 return data;
}
export default function AccountPage(){
 const {ready,exportJson,importJson}=useStore();
 const [configured,setConfigured]=useState<boolean|null>(null);
 const [user,setUser]=useState<User|null>(null);
 const [token,setToken]=useState("");
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [mode,setMode]=useState<"login"|"signup">("login");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [backup,setBackup]=useState<Backup|null>(null);
 const [loaded,setLoaded]=useState(false);
 const [confirmAction,setConfirmAction]=useState<"save"|"restore"|"delete"|null>(null);
 const mounted=useRef(false);
 useEffect(()=>{
  mounted.current=true;
  // Never consume credentials from an email redirect fragment; sign in explicitly.
  if(window.location.hash.includes("access_token=")||window.location.hash.includes("error="))window.history.replaceState(null,"",window.location.pathname);
  let saved="";try{saved=sessionStorage.getItem(KEY)??"";}catch{}
  // Status request is public and uncached. Invalid tokens are discarded.
  fetch("/api/account/session",{cache:"no-store",headers:saved?{Authorization:"Bearer "+saved}:{}}).then(async r=>{
   const d=await r.json();if(!mounted.current)return;
   setConfigured(d.configured===true);
   if(d.user&&saved){setUser(d.user);setToken(saved);}else if(saved){try{sessionStorage.removeItem(KEY);}catch{}}
  }).catch(()=>{if(mounted.current){setConfigured(false);setMessage("Could not reach the account service.");}});
  return()=>{mounted.current=false;};
 },[]);
 useEffect(()=>{
  if(!user||!token)return;
  let cancelled=false;setLoaded(false);setBackup(null);
  api("workspace",token).then(d=>{if(!cancelled){setBackup(d.backup);setLoaded(true);}}).catch(e=>{if(!cancelled)setMessage(e.message);});
  return()=>{cancelled=true;};
 },[user,token]);
 const run=async(fn:()=>Promise<void>)=>{
  setBusy(true);setMessage("");
  try{await fn();}catch(e){setMessage(e instanceof Error?e.message:"Request failed.");}finally{setBusy(false);setConfirmAction(null);}
 };
 const signIn=()=>run(async()=>{
  const d=await api("session","","POST",{action:mode,email:email.trim(),password});
  setPassword("");
  if(mode==="signup"){setMessage(d.message);setMode("login");return;}
  setToken(d.token);setUser(d.user);
  try{sessionStorage.setItem(KEY,d.token);}catch{}
  setMessage("Signed in. Your local work has not been uploaded.");
 });
 const signOut=()=>run(async()=>{
  try{await api("session",token,"POST",{action:"logout"});}finally{
   try{sessionStorage.removeItem(KEY);}catch{}
   setToken("");setUser(null);setBackup(null);setLoaded(false);setMessage("Signed out. Local progress remains on this browser.");
  }
 });
 const refresh=()=>run(async()=>{setLoaded(false);const d=await api("workspace",token);setBackup(d.backup);setLoaded(true);setMessage("Cloud backup refreshed.");});
 const execute=()=>run(async()=>{
  if(confirmAction==="save"){
   const workspace=JSON.parse(exportJson());
   if(!validateWorkspace(workspace))throw new Error("Local workspace cannot be safely backed up.");
   const d=await api("workspace",token,"PUT",{workspace,revision:backup?.revision??0});setBackup(d.backup);setLoaded(true);setMessage("Cloud backup saved.");
  }else if(confirmAction==="restore"&&backup){
   if(!validateWorkspace(backup.workspace))throw new Error("This backup has an unsupported format.");
   const err=importJson(JSON.stringify(backup.workspace));if(err)throw new Error(err);
   setMessage("Restored cloud backup to this browser.");
  }else if(confirmAction==="delete"&&backup){
   await api("workspace",token,"DELETE",{revision:backup.revision});setBackup(null);setLoaded(true);setMessage("Cloud backup deleted. Local progress is unchanged.");
  }
 });
 if(!ready||configured===null)return <Loading/>;
 return <div className="mx-auto max-w-3xl space-y-5">
  <PageHeader title="Student account" subtitle="Keep a private copy of your learning workspace and move it between devices."/>
  {!configured?<section className="card"><h2 className="h2">Cloud accounts unavailable</h2><p className="mt-2 text-sm">The account service is not configured or is temporarily offline. You can still use all existing offline learning features.</p><Link href="/settings" className="btn mt-4">Local backup and settings</Link></section>:!user?<section className="card">
   <div className="flex gap-2"><button type="button" className={mode==="login"?"btn btn-primary":"btn"} onClick={()=>setMode("login")}>Sign in</button><button type="button" className={mode==="signup"?"btn btn-primary":"btn"} onClick={()=>setMode("signup")}>Create account</button></div>
   <form className="mt-5 space-y-4" onSubmit={e=>{e.preventDefault();void signIn();}}>
    <div><label className="label" htmlFor="account-email">Email</label><input id="account-email" className="input" type="email" required maxLength={254} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
    <div><label className="label" htmlFor="account-password">Password</label><input id="account-password" className="input" type="password" required minLength={mode==="signup"?10:1} maxLength={128} autoComplete={mode==="signup"?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)}/></div>
    <button type="submit" className="btn btn-gold" disabled={busy}>{busy?"Working…":mode==="signup"?"Register":"Sign in"}</button>
    <p className="muted">New accounts require email confirmation. Cloud backup is optional; you can study without an account.</p>
   </form>
  </section>:<>
   <section className="card flex flex-wrap items-center justify-between gap-3"><div><p className="h3">Signed in</p><p className="mt-1 break-all font-medium">{user.email}</p></div><button className="btn" disabled={busy} onClick={signOut}>Sign out</button></section>
   <section className="card">
    <h2 className="h2">Private cloud backup</h2><p className="mt-2 text-sm">Save only when you want to upload your current local progress, including notes, code drafts, practice answers and settings. Restore replaces this browser's learning workspace. Backups are not certified grades.</p>
    <p className="muted mt-4">{!loaded?"Cloud status not loaded":backup?"Last saved: "+new Date(backup.updated_at).toLocaleString()+" · Revision "+backup.revision:"No cloud backup yet."}</p>
    <div className="mt-4 flex flex-wrap gap-2"><button className="btn" disabled={busy} onClick={refresh}>Refresh status</button><button className="btn btn-gold" disabled={busy||!loaded} onClick={()=>setConfirmAction("save")}>Save to cloud</button><button className="btn" disabled={busy||!loaded||!backup} onClick={()=>setConfirmAction("restore")}>Restore to this device</button><button className="btn border-red-300 text-red-700" disabled={busy||!loaded||!backup} onClick={()=>setConfirmAction("delete")}>Delete cloud backup</button></div>
    {confirmAction&&<div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4"><p className="text-sm">{confirmAction==="save"?"Upload this browser's entire workspace to your account? This replaces the existing cloud backup.":confirmAction==="restore"?"Replace your local learning workspace with this cloud backup? Export your current progress in Settings first if needed.":"Permanently delete your cloud backup? Your local workspace will remain."}</p><div className="mt-3 flex gap-2"><button className="btn btn-primary" disabled={busy} onClick={execute}>Confirm</button><button className="btn" disabled={busy} onClick={()=>setConfirmAction(null)}>Cancel</button></div></div>}
   </section>
  </>}
  {message&&<p className="card text-sm" role="status">{message}</p>}
  <section className="card"><h2 className="h2">Using a shared device?</h2><p className="mt-2 text-sm">This release keeps guest progress locally, even after sign-out. Export or save it, then clear the local workspace in Settings before another student uses this browser. Never save someone else's local work into your account. Sessions expire and may require signing in again.</p><Link className="btn mt-3" href="/settings">Manage local data</Link></section>
 </div>;
}

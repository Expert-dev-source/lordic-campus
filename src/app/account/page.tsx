"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useStore,GUEST_KEY} from "@/lib/store";
import {useCloudSync} from "@/lib/cloud-sync";
import {getSession,rawAccount,signIn,signOut} from "@/lib/account-client";
import {PageHeader} from "@/components/ui";

export default function AccountPage(){
 const {ownerId,importJson,storageWarning}=useStore();
 const sync=useCloudSync();
 const user=getSession()?.user;
 const [configured,setConfigured]=useState<boolean|null>(null);
 const [email,setEmail]=useState("");
 const [password,setPassword]=useState("");
 const [mode,setMode]=useState<"login"|"signup"|"recover">("login");
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [action,setAction]=useState<"save"|"restore"|"delete"|"guest"|"logout"|null>(null);
 useEffect(()=>{
  let live=true;
  if(new URLSearchParams(window.location.search).get("reset")==="success"){setMessage("Password updated. Sign in with your new password.");window.history.replaceState(null,"",window.location.pathname);}
  if(window.location.hash.includes("access_token=")||window.location.hash.includes("error="))window.history.replaceState(null,"",window.location.pathname);
  fetch("/api/account/session",{cache:"no-store"}).then(async r=>{const d=await r.json();if(live)setConfigured(d.configured===true);}).catch(()=>{if(live)setConfigured(false);});
  return()=>{live=false;};
 },[]);
 async function submit(){
  setBusy(true);setMessage("");
  try{
   if(mode==="recover"){const d=await rawAccount("session","POST",{action:"recover",email:email.trim()});setMessage(d.message);return;}
   if(mode==="signup"){const d=await rawAccount("session","POST",{action:"signup",email:email.trim(),password});setMessage(d.message);setMode("login");setPassword("");}
   else{await signIn(email.trim(),password);setPassword("");}
  }catch(e){setMessage(e instanceof Error?e.message:"Account operation failed.");}finally{setBusy(false);}
 }
 async function confirm(){
  setBusy(true);setMessage("");
  try{
   if(action==="save")await sync.save();
   if(action==="restore")await sync.restore();
   if(action==="delete")await sync.remove();
   if(action==="logout")await signOut();
   if(action==="guest"){
    const raw=localStorage.getItem(GUEST_KEY);
    if(!raw)throw new Error("No guest workspace on this browser.");
    const error=importJson(raw);if(error)throw new Error(error);
    sync.forgetLocal();
    setMessage("Guest work copied to your account workspace. The original guest workspace is unchanged.");
   }
  }catch(e){setMessage(e instanceof Error?e.message:"Account operation failed.");}finally{setBusy(false);setAction(null);}
 }
 const disabled=busy||sync.busy;
 return <div className="mx-auto max-w-3xl space-y-5">
  <PageHeader title="Student account" subtitle="Your own workspace, private backups and optional automatic synchronization."/>
  {!ownerId?<section className="card">
   {configured===false?<p className="text-sm">Account service unavailable. You can continue studying as a guest.</p>:<>
   <div className="flex flex-wrap gap-2"><button type="button" disabled={busy} className={mode==="login"?"btn btn-primary":"btn"} onClick={()=>setMode("login")}>Sign in</button><button type="button" disabled={busy} className={mode==="signup"?"btn btn-primary":"btn"} onClick={()=>setMode("signup")}>Create account</button><button type="button" disabled={busy} className={mode==="recover"?"btn btn-primary":"btn"} onClick={()=>{setMode("recover");setPassword("");}}>Forgot password</button></div>
   <form className="mt-5 space-y-4" onSubmit={e=>{e.preventDefault();void submit();}}>
    <div><label className="label" htmlFor="account-email">Email</label><input id="account-email" className="input" type="email" required maxLength={254} autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></div>
    {mode!=="recover"&&<div><label className="label" htmlFor="account-password">Password</label><input id="account-password" className="input" type="password" required minLength={mode==="signup"?10:1} maxLength={128} autoComplete={mode==="signup"?"new-password":"current-password"} value={password} onChange={e=>setPassword(e.target.value)}/></div>}
    <button type="submit" className="btn btn-gold" disabled={busy||configured!==true}>{busy?"Working…":mode==="recover"?"Send recovery link":mode==="signup"?"Register":"Sign in"}</button>
    <p className="muted">New accounts require email confirmation. Guest progress is kept separately and is never uploaded automatically.</p>
   </form></>}
  </section>:<>
   <section className="card flex flex-wrap items-center justify-between gap-3"><div><p className="h3">Student workspace</p><p className="mt-1 break-all font-medium">{user?.email}</p></div><button className="btn" disabled={disabled} onClick={()=>setAction("logout")}>Sign out</button></section>
   <section className="card space-y-4">
    <h2 className="h2">Cloud synchronization</h2>
    <p className="text-sm">Save or restore a backup first, then enable automatic sync if desired. When this app is open and visible, it checks for changes every 45–60 seconds; offline edits remain local. A newer cloud copy or conflicting edits pause synchronization for review instead of replacing work in an open editor.</p>
    <label className="flex items-center gap-3 rounded-xl border border-ink-100 p-4 text-sm font-medium"><input type="checkbox" checked={sync.enabled} disabled={disabled||!sync.loaded||!!storageWarning} onChange={e=>sync.toggle(e.target.checked)}/>Automatically synchronize learning progress</label>
    <p className="muted" role="status">Status: {sync.status} · {!sync.loaded?"Checking cloud":sync.backup?"Revision "+sync.backup.revision+" · "+new Date(sync.backup.updated_at).toLocaleString():"No cloud backup"}</p>
    {sync.message&&<p role="status" className="rounded-lg bg-ink-50 p-3 text-sm">{sync.message}</p>}
    <div className="flex flex-wrap gap-2"><button className="btn" disabled={disabled} onClick={()=>void sync.refresh()}>Refresh</button><button className="btn btn-gold" disabled={disabled||!sync.loaded||!!storageWarning} onClick={()=>setAction("save")}>Save local to cloud</button><button className="btn" disabled={disabled||!sync.loaded||!sync.backup||!!storageWarning} onClick={()=>setAction("restore")}>Restore cloud copy</button><button className="btn border-red-300 text-red-700" disabled={disabled||!sync.loaded||!sync.backup} onClick={()=>setAction("delete")}>Delete cloud copy</button></div>
   </section>
   <section className="card"><h2 className="h2">Import guest progress</h2><p className="muted mt-2">Copy the guest workspace on this device into your student workspace. Export existing student work first if you want to keep it.</p><button className="btn mt-3" disabled={disabled||!!storageWarning} onClick={()=>setAction("guest")}>Copy guest workspace</button></section>
  </>}
  {action&&<section className="card border-amber-300 bg-amber-50" role="alert"><p className="text-sm">{action==="save"?"Replace your cloud backup with this student workspace?":action==="restore"?"Replace this student's local workspace with the cloud backup? Export current work first.":action==="delete"?"Delete the cloud backup and pause sync? Local work is retained.":action==="guest"?"Replace this student workspace with the guest workspace and pause sync?":"Sign out and return to the separate guest workspace? Unsynced student work remains stored on this device."}</p><div className="mt-3 flex gap-2"><button className="btn btn-primary" disabled={disabled} onClick={()=>void confirm()}>Confirm</button><button className="btn" disabled={disabled} onClick={()=>setAction(null)}>Cancel</button></div></section>}
  {message&&<p className="card text-sm" role="status">{message}</p>}
  <section className="card"><h2 className="h2">Privacy and shared devices</h2><p className="mt-2 text-sm">Guest and student workspaces are separated in the app. Local browser storage is not encrypted; anyone with access to the browser profile or developer tools may still access stored files. Export and clear local student data before using a public device, and sign out when finished. Cloud grades are practice records, not independently verified qualifications.</p><Link className="btn mt-3" href="/settings">Manage local data</Link></section>
 </div>;
}

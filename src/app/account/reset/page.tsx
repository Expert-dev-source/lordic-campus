"use client";
import {useState} from "react";
import Link from "next/link";
import {acceptSession,rawAccount} from "@/lib/account-client";
import {PageHeader} from "@/components/ui";
export default function ResetPassword(){
 const [email,setEmail]=useState(""),[code,setCode]=useState(""),[password,setPassword]=useState(""),[repeat,setRepeat]=useState("");
 const [busy,setBusy]=useState(false),[msg,setMsg]=useState(""),[newCode,setNewCode]=useState(""),[saved,setSaved]=useState(false);
 async function submit(){
  if(password!==repeat){setMsg("Passwords do not match.");return;}
  setBusy(true);setMsg("");
  try{
   const d=await rawAccount("session","POST",{action:"recover",email:email.trim(),recoveryCode:code.trim(),password});
   acceptSession(d);setNewCode(d.recoveryCode);setPassword("");setRepeat("");setCode("");
  }catch(e){setMsg(e instanceof Error?e.message:"Could not reset password.");}finally{setBusy(false);}
 }
 return <div className="mx-auto max-w-lg space-y-5"><PageHeader title="Reset password" subtitle="Use the recovery code shown when you created your account. Lordic Campus does not send email, so there is no reset link."/>
 <section className="card">
 {newCode?<>
  <p className="text-sm leading-6">Password updated and you are signed in. Save your new recovery code now. It is shown once, is never sent to you, and your old code no longer works.</p>
  <p className="mt-3 select-all break-all rounded-lg bg-slate-50 p-3 text-center font-mono text-lg font-semibold tracking-wider">{newCode}</p>
  <div className="mt-3 flex flex-wrap items-center gap-3">
   <button type="button" className="btn" onClick={()=>{void navigator.clipboard?.writeText(newCode).then(()=>setMsg("Recovery code copied.")).catch(()=>setMsg("Copy failed. Write the code down instead."));}}>Copy code</button>
   <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4" checked={saved} onChange={e=>setSaved(e.target.checked)}/>I have saved this code</label>
   <Link className={"btn btn-gold"+(saved?"":" pointer-events-none opacity-50")} href="/dashboard" aria-disabled={!saved}>Continue</Link>
  </div>
 </>:<form className="space-y-4" onSubmit={e=>{e.preventDefault();void submit();}}>
  <label className="block text-sm">Email<input className="input mt-1" type="email" autoComplete="email" maxLength={254} required value={email} onChange={e=>setEmail(e.target.value)}/></label>
  <label className="block text-sm">Recovery code<input className="input mt-1 font-mono" autoComplete="off" maxLength={64} required placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" value={code} onChange={e=>setCode(e.target.value)}/></label>
  <label className="block text-sm">New password<input className="input mt-1" type="password" autoComplete="new-password" minLength={10} maxLength={128} required aria-describedby="reset-rules" value={password} onChange={e=>setPassword(e.target.value)}/><span id="reset-rules" className="muted mt-1 block">At least 10 characters.</span></label>
  <label className="block text-sm">Confirm new password<input className="input mt-1" type="password" autoComplete="new-password" required value={repeat} onChange={e=>setRepeat(e.target.value)}/></label>
  <button className="btn btn-primary" disabled={busy||!/^\S+@\S+\.\S+$/.test(email.trim())||!code.trim()||password.length<10||password!==repeat}>{busy?"Working…":"Reset password"}</button>
 </form>}
 {msg&&<p className="mt-4 text-sm" role="status">{msg}</p>}
 </section></div>;
}

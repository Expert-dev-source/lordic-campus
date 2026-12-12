"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {rawAccount,signOut} from "@/lib/account-client";
import {PageHeader} from "@/components/ui";
export default function ResetPassword(){
 const token=useRef("");
 const initialized=useRef(false);
 const [ready,setReady]=useState(false),[password,setPassword]=useState(""),[repeat,setRepeat]=useState(""),[busy,setBusy]=useState(false),[msg,setMsg]=useState(""),[complete,setComplete]=useState(false);
 useEffect(()=>{
  if(initialized.current)return;initialized.current=true;
  const p=new URLSearchParams(window.location.hash.slice(1));
  if(p.get("type")==="recovery")token.current=p.get("access_token")??"";
  window.history.replaceState(null,"",window.location.pathname);
  setReady(true);
 },[]);
 async function submit(){
  if(password!==repeat){setMsg("Passwords do not match.");return;}
  setBusy(true);setMsg("");
  try{await rawAccount("session","POST",{action:"reset",password},token.current);token.current="";setPassword("");setRepeat("");setComplete(true);await signOut();window.location.replace("/account?reset=success");}
  catch(e){setMsg(e instanceof Error?e.message:"Could not reset password.");}finally{setBusy(false);}
 }
 return <div className="mx-auto max-w-lg"><PageHeader title="Reset password"/><section className="card">
 {complete?<><p>Your password was updated. Sign in again.</p><Link className="btn btn-primary mt-4" href="/account">Sign in</Link></>:!ready?<p>Checking recovery link…</p>:!token.current?<><p>This reset link is missing or expired. Request a new link from the account page; it will arrive by email.</p><Link className="btn mt-4" href="/account">Return to account</Link></>:<form className="space-y-4" onSubmit={e=>{e.preventDefault();void submit();}}><label className="block text-sm">New password<input className="input mt-1" type="password" autoComplete="new-password" minLength={10} maxLength={128} required aria-describedby="reset-rules" value={password} onChange={e=>setPassword(e.target.value)}/><span id="reset-rules" className="muted mt-1 block">At least 10 characters.</span></label><label className="block text-sm">Confirm new password<input className="input mt-1" type="password" autoComplete="new-password" required value={repeat} onChange={e=>setRepeat(e.target.value)}/></label><button className="btn btn-primary" disabled={busy||password.length<10||password!==repeat}>Update password</button></form>}
 {msg&&<p className="mt-4 text-sm" role="status">{msg}</p>}</section></div>;
}

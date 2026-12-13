"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {safeReturn} from "@/lib/access-policy";
import {useStore,GUEST_KEY} from "@/lib/store";
import {useCloudSync} from "@/lib/cloud-sync";
import {acceptSession,getSession,rawAccount,signIn,signOut,resumeSession} from "@/lib/account-client";
import {PageHeader} from "@/components/ui";
import {registeredBeforeRecoveryFix} from "@/lib/recovery-cohort";
import {COURSE_BY_ID} from "@/data/courses";

// Accepting a session changes the workspace owner, which remounts this page
// and wipes component state. Stash the one-time recovery code first so the
// student actually sees it after registering.
const CODE_KEY="lordic-campus-recovery-code";
function stashRecoveryCode(code:string){try{sessionStorage.setItem(CODE_KEY,code);}catch{}}
function readRecoveryCode(){try{return sessionStorage.getItem(CODE_KEY)??"";}catch{return "";}}
function clearRecoveryCode(){try{sessionStorage.removeItem(CODE_KEY);}catch{}}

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
 const [consent,setConsent]=useState(false);
 const [recoveryCode,setRecoveryCode]=useState("");
 const [savedCode,setSavedCode]=useState(false);
 const [codeInput,setCodeInput]=useState("");
 const [currentPassword,setCurrentPassword]=useState("");
 const [newPassword,setNewPassword]=useState("");
 const [nextCourse,setNextCourse]=useState<string|null>(null);
 const [accountInfo,setAccountInfo]=useState<{createdAt?:string;mustChangePassword?:boolean}|null>(null);
 const [showPassword,setShowPassword]=useState(false);
 const [cohortDismissed,setCohortDismissed]=useState(false);
 const confirmDialog=useRef<HTMLDialogElement>(null);
 const [action,setAction]=useState<"save"|"restore"|"delete"|"guest"|"logout"|null>(null);
 useEffect(()=>{
  let live=true;
  const stashed=readRecoveryCode();if(stashed)setRecoveryCode(stashed);
  const params=new URLSearchParams(window.location.search);if(params.get("mode")==="signup")setMode("signup");
  const next=params.get("next")??"";const courseMatch=next.match(/^\/courses\/([^/?#]+)/);const academicMatch=next.match(/^\/academic\/([^/?#]+)/);
  if(courseMatch&&COURSE_BY_ID[courseMatch[1]])setNextCourse(COURSE_BY_ID[courseMatch[1]].title);
  else if(academicMatch)setNextCourse("your lesson");
  if(ownerId&&params.has("next")){void resumeSession().then(s=>{if(live&&s)window.location.replace(safeReturn(params.get("next")));}).catch(()=>{if(live)setMessage("Unable to refresh your session. Try signing in again.");});return()=>{live=false;};}
  fetch("/api/account/session",{cache:"no-store"}).then(async r=>{const d=await r.json();if(live){setConfigured(d.configured===true);if(d.user)setAccountInfo({createdAt:d.user.createdAt,mustChangePassword:d.user.mustChangePassword===true});}}).catch(()=>{if(live)setConfigured(false);});
  try{setCohortDismissed(localStorage.getItem("lordic-campus-recovery-prompt-dismissed")==="1");}catch{}
  return()=>{live=false;};
 },[ownerId]);
 useEffect(()=>{const d=confirmDialog.current;if(action&&!d?.open)d?.showModal();else if(!action&&d?.open)d.close();},[action]);
 async function submit(form:HTMLFormElement){
  // Read the submitted values from the form itself. Browser autofill can
  // fill the inputs without updating React state, which used to leave the
  // submit button silently disabled with filled-looking fields.
  const data=new FormData(form);
  const emailValue=String(data.get("email")??"").trim();
  const passwordValue=String(data.get("password")??"");
  const codeValue=String(data.get("recoveryCode")??"").trim();
  const consentValue=data.get("consent")==="on";
  const confirmValue=String(data.get("confirmPassword")??"");
  setEmail(emailValue);setPassword(passwordValue);setCodeInput(codeValue);setConsent(consentValue);
  if(!/^\S+@\S+\.\S+$/.test(emailValue)){setMessage("Enter a valid email address.");return;}
  if(mode==="login"&&!passwordValue){setMessage("Enter your password.");return;}
  if(mode!=="login"&&passwordValue.length<10){setMessage("Use a password of at least 10 characters. A short phrase you can remember works well.");return;}
  if(mode==="signup"&&!consentValue){setMessage("Tick the box to agree to the terms of use and privacy notice, then create your account.");return;}
  if(mode==="recover"&&!codeValue){setMessage("Enter the recovery code shown when you created your account.");return;}
  if(mode!=="login"&&confirmValue!==passwordValue){setMessage("The two passwords do not match. Type the same password in both boxes. Use Show password to check what you typed.");return;}
  setBusy(true);setMessage("");
  try{
   if(configured!==true){
    const r=await fetch("/api/account/session",{cache:"no-store"});
    const d=await r.json().catch(()=>({}));
    setConfigured(d.configured===true);
    if(d.configured!==true){setMessage("Account service is unavailable right now. Wait a moment and try again, or tell us through Help and support.");return;}
   }
   if(mode==="recover"){
    const d=await rawAccount("session","POST",{action:"recover",email:emailValue,recoveryCode:codeValue,password:passwordValue});
    stashRecoveryCode(d.recoveryCode);acceptSession(d);setAccountInfo({createdAt:d.user?.createdAt,mustChangePassword:false});setRecoveryCode(d.recoveryCode);setSavedCode(false);setPassword("");setCodeInput("");
    setMessage("Password updated and you are signed in. Save your new recovery code below. Your old code no longer works.");
    return;
   }
   if(mode==="signup"){
    const d=await rawAccount("session","POST",{action:"signup",email:emailValue,password:passwordValue});
    stashRecoveryCode(d.recoveryCode);acceptSession(d);setAccountInfo({createdAt:d.user?.createdAt,mustChangePassword:false});setRecoveryCode(d.recoveryCode);setSavedCode(false);setPassword("");
    setMessage("Account created and you are signed in. Save your recovery code below before you continue.");
    return;
   }
   await signIn(emailValue,passwordValue);setPassword("");
   setMessage("Signed in. Taking you to your workspace…");
   window.location.replace(safeReturn(new URLSearchParams(window.location.search).get("next")));
  }catch(e){setMessage(e instanceof Error?e.message:"Account operation failed.");}finally{setBusy(false);}
 }
 async function changePassword(){
  setBusy(true);setMessage("");
  try{
   const d=await rawAccount("session","POST",{action:"change",currentPassword,password:newPassword});
   stashRecoveryCode(d.recoveryCode);setRecoveryCode(d.recoveryCode);setSavedCode(false);setCurrentPassword("");setNewPassword("");
   setAccountInfo(info=>info?{...info,mustChangePassword:false}:info);setMessage("Password changed. Other sessions were signed out. Save your new recovery code below.");
  }catch(e){setMessage(e instanceof Error?e.message:"Password change failed.");}finally{setBusy(false);}
 }
 async function confirm(){
  setBusy(true);setMessage("");
  try{
   if(action==="save")await sync.save();
   if(action==="restore")await sync.restore();
   if(action==="delete")await sync.remove();
   if(action==="logout"){clearRecoveryCode();await signOut();window.location.replace("/");}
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
  <PageHeader title={ownerId?"Student account":nextCourse?"Sign in to study "+nextCourse:"Student account"} subtitle={ownerId?"Manage your profile and saved progress.":nextCourse?"A free account opens the lessons, practice and progress tracking. The syllabus stays free to read without one.":"Free to use. Browse courses and syllabuses without an account; sign in to study."}/>
  {message&&<p className="card text-sm" role="alert">{message}</p>}
  {ownerId&&accountInfo?.mustChangePassword&&<section className="card border-amber-300 bg-amber-50"><h2 className="text-lg font-semibold tracking-tight">Change your temporary password now</h2><p className="mt-1 text-sm leading-6">An operator reset this account and gave you a one-time temporary password. Open Change password below, set your own password, and save the new recovery code shown. Lessons stay locked until you do this, so nobody else can use the temporary password.</p></section>}
  {ownerId&&!accountInfo?.mustChangePassword&&registeredBeforeRecoveryFix(accountInfo?.createdAt)&&!cohortDismissed&&<section className="card border-amber-300 bg-amber-50"><h2 className="text-lg font-semibold tracking-tight">Did you miss your recovery code?</h2><p className="mt-1 text-sm leading-6">Accounts created on 13 December 2026 before about 1:36am WAT were not shown their recovery code because of a bug on our side. Sorry about that. While you are signed in, open Change password below and set a password, even the same one, to get a fresh recovery code, then save it somewhere safe. Without a code, a forgotten password cannot be reset by you.</p><button type="button" className="btn mt-3" onClick={()=>{try{localStorage.setItem("lordic-campus-recovery-prompt-dismissed","1");}catch{}setCohortDismissed(true);}}>I have saved a recovery code</button></section>}
  {recoveryCode&&<section className="card border-amber-300 bg-amber-50">
   <h2 className="text-lg font-semibold tracking-tight">Save your recovery code</h2>
   <p className="mt-1 text-sm leading-6">This code is shown once and is never sent to you. It is the only way to reset your password if you forget it, because Lordic Campus does not send email. Write it down or save it in a password manager. Anyone with this code can reset your password, so keep it private.</p>
   <p className="mt-3 select-all break-all rounded-lg bg-white p-3 text-center font-mono text-lg font-semibold tracking-wider">{recoveryCode}</p>
   <div className="mt-3 flex flex-wrap items-center gap-3">
    <button type="button" className="btn" onClick={()=>{void navigator.clipboard?.writeText(recoveryCode).then(()=>setMessage("Recovery code copied.")).catch(()=>setMessage("Copy failed. Write the code down instead."));}}>Copy code</button>
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4" checked={savedCode} onChange={e=>setSavedCode(e.target.checked)}/>I have saved this code</label>
    <button type="button" className="btn btn-gold" disabled={!savedCode} onClick={()=>{clearRecoveryCode();window.location.replace(safeReturn(new URLSearchParams(window.location.search).get("next")));}}>Continue</button>
   </div>
  </section>}
  {!ownerId&&!recoveryCode?<section className="card">
   {configured===false?<div className="text-sm leading-6"><p>Account service is unavailable right now, so sign-in and registration are paused.</p><p className="mt-2">You can still browse the <Link href="/courses" className="underline">course catalogue</Link>, read syllabuses and try the <Link href="/preview" className="underline">sample lesson</Link>. If this keeps happening, tell us through <Link href="/help" className="underline">Help and support</Link>.</p></div>:<>
   <div className="flex flex-wrap gap-2"><button type="button" disabled={busy} className={mode==="login"?"btn btn-primary":"btn"} onClick={()=>setMode("login")}>Sign in</button><button type="button" disabled={busy} className={mode==="signup"?"btn btn-primary":"btn"} onClick={()=>setMode("signup")}>Create account</button><button type="button" disabled={busy} className={mode==="recover"?"btn btn-primary":"btn"} onClick={()=>{setMode("recover");setPassword("");setCodeInput("");}}>Forgot password</button></div>
   {(mode==="login"||mode==="recover")&&<div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm leading-6"><p className="font-semibold">Created your account on 13 December 2026 and never saw a recovery code?</p><p className="mt-1">That was our bug, not yours. Accounts made before about 1:36am WAT that day were not shown their code, so Forgot password cannot work for them. If your password is not accepted, do not keep guessing. Contact Student Help on the <Link href="/help" className="underline">Help page</Link> and tell us the email you registered with and roughly when. Never send your password. An operator will verify you, reset the account, and give you a one-time temporary password through a private channel. You will set your own password and save a fresh recovery code at sign-in.</p></div>}
   <form className="mt-5 space-y-4" noValidate onSubmit={e=>{e.preventDefault();void submit(e.currentTarget);}}>
    <div><label className="label" htmlFor="account-email">Email</label><input id="account-email" name="email" className="input" type="email" maxLength={254} autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} value={email} onChange={e=>setEmail(e.target.value)}/></div>
    {<div><label className="label" htmlFor="account-password">{mode==="recover"?"New password":"Password"}</label><div className="flex gap-2"><input id="account-password" name="password" className="input flex-1" type={showPassword?"text":"password"} maxLength={128} autoComplete={mode==="login"?"current-password":"new-password"} autoCapitalize="none" autoCorrect="off" spellCheck={false} aria-describedby={mode!=="login"?"password-rules":undefined} value={password} onChange={e=>setPassword(e.target.value)}/><button type="button" className="btn shrink-0" aria-pressed={showPassword} onClick={()=>setShowPassword(v=>!v)}>{showPassword?"Hide":"Show"}</button></div>{mode!=="login"&&<p id="password-rules" className="muted mt-1">At least 10 characters. A short phrase you can remember works well.{mode==="signup"?" Your account opens straight away. No email is sent and there is no confirmation step.":""}</p>}</div>}
    {mode!=="login"&&<div><label className="label" htmlFor="account-confirm">Type the password again</label><input id="account-confirm" name="confirmPassword" className="input" type={showPassword?"text":"password"} maxLength={128} autoComplete="new-password" autoCapitalize="none" autoCorrect="off" spellCheck={false}/></div>}
    {mode==="recover"&&<><div><label className="label" htmlFor="account-recovery">Recovery code</label><input id="account-recovery" name="recoveryCode" className="input font-mono" maxLength={64} autoComplete="off" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX" value={codeInput} onChange={e=>setCodeInput(e.target.value)}/></div>
    <p className="muted">Enter the recovery code shown when you created your account, then choose a new password. Lordic Campus does not send email, so there is no reset link. Without the code, use the Student Help route explained above.</p></>}
    {mode==="signup"&&<label className="flex items-start gap-3 text-sm leading-6"><input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0" checked={consent} onChange={e=>setConsent(e.target.checked)}/><span>I agree to the <Link href="/terms" className="underline">terms of use</Link> and have read the <Link href="/privacy" className="underline">privacy notice</Link>.</span></label>}
    <button type="submit" className="btn btn-gold" disabled={busy}>{busy?"Working…":configured===null?"Checking account service…":mode==="recover"?"Reset password":mode==="signup"?"Create free account":"Sign in"}</button>
    <p className="muted">Your workspace saves on this device by default. Cloud backup is optional and only starts when you create one. <Link href="/privacy" className="underline">How your data is handled</Link></p>
   </form></>}
  </section>:<>
   <section className="card flex items-center gap-3"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink-900 text-base font-semibold text-white">{user?.email?.[0]?.toUpperCase()??"S"}</div><div className="min-w-0 flex-1"><p className="text-xs text-slate-500">Signed in as</p><p className="truncate text-sm font-semibold" title={user?.email}>{user?.email}</p></div><button className="btn btn-sm shrink-0" disabled={disabled} onClick={()=>setAction("logout")}>Sign out</button></section>
   <section className="card space-y-4">
    <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h2 className="text-lg font-semibold tracking-tight">Cloud backup</h2><p className="mt-1 text-sm text-slate-500">Keep your progress across devices.</p></div><span className={"shrink-0 rounded-full px-2.5 py-1 text-xs font-medium "+(sync.status==="conflict"||sync.status==="error"?"bg-amber-100 text-amber-900":sync.enabled?"bg-emerald-50 text-emerald-800":"bg-slate-100 text-slate-600")}>{sync.status==="conflict"?"Review required":sync.status==="error"?"Needs attention":sync.enabled?"Auto-sync on":sync.backup?"Manual":"Not enabled"}</span></div>
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-white text-ink-700"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 18H6a4 4 0 0 1-.6-7.95A6 6 0 0 1 17 8a5 5 0 0 1 1 10h-1M12 20v-8m-3 3 3-3 3 3"/></svg></span><div className="min-w-0"><p className="text-sm font-semibold">{!sync.loaded?"Checking your backup…":sync.backup?"Backup available":"No backup yet"}</p><p className="mt-0.5 text-xs leading-5 text-slate-500">{sync.backup?"Last saved "+new Date(sync.backup.updated_at).toLocaleString():"Your work is still on this device."}</p></div></div>
    {sync.backup&&<label className="flex cursor-pointer items-center gap-3 border-b border-slate-100 pb-3"><div className="min-w-0 flex-1"><span className="block text-sm font-medium">Automatic sync</span><span className="mt-0.5 block text-xs text-slate-500">Save progress while you study online.</span></div><input type="checkbox" role="switch" aria-label="Automatically synchronize learning progress" className="peer sr-only" checked={sync.enabled} disabled={disabled||!sync.loaded||!!storageWarning} onChange={e=>sync.toggle(e.target.checked)}/><span aria-hidden="true" className="relative h-7 w-12 shrink-0 rounded-full bg-slate-300 transition after:absolute after:left-1 after:top-1 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow-sm after:transition peer-checked:bg-emerald-600 peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-ink-500 peer-disabled:opacity-40"/></label>}
    {sync.message&&<p role="status" className="rounded-lg bg-slate-50 p-3 text-xs leading-5 text-slate-700">{sync.message}</p>}
    <div className="flex gap-2"><button className="btn btn-primary flex-1" disabled={disabled||!sync.loaded||!!storageWarning} onClick={()=>{if(sync.backup)setAction("save");else void sync.save();}}>{sync.busy?"Working…":sync.backup?"Back up now":"Create cloud backup"}</button><button className="btn shrink-0" aria-label="Refresh cloud backup" disabled={disabled} onClick={()=>void sync.refresh()}>Refresh</button></div>
    {sync.backup&&<details className="rounded-lg border border-slate-200 p-3"><summary className="cursor-pointer text-sm font-medium">Manage backup</summary><div className="mt-3 grid gap-2 sm:grid-cols-2"><button className="btn" disabled={disabled||!sync.loaded||!!storageWarning} onClick={()=>setAction("restore")}>Restore cloud copy</button><button className="btn border-red-200 text-red-700" disabled={disabled||!sync.loaded} onClick={()=>setAction("delete")}>Delete cloud copy</button></div></details>}
    <details className="text-xs leading-5 text-slate-500"><summary className="cursor-pointer">How synchronization works</summary><p className="mt-2">After creating or restoring your first backup, you can enable automatic sync. While the app is open, it checks for changes every 45–60 seconds. Offline edits remain local. Conflicting changes pause sync instead of replacing your work.</p></details>
   </section>
   <details className="card" open={accountInfo?.mustChangePassword===true}><summary className="cursor-pointer text-sm font-semibold">Change password</summary>
    <form className="mt-3 space-y-3" onSubmit={e=>{e.preventDefault();void changePassword();}}>
     <div><label className="label" htmlFor="current-password">Current password</label><input id="current-password" className="input" type="password" required maxLength={128} autoComplete="current-password" value={currentPassword} onChange={e=>setCurrentPassword(e.target.value)}/></div>
     <div><label className="label" htmlFor="new-password">New password</label><input id="new-password" className="input" type="password" required minLength={10} maxLength={128} autoComplete="new-password" value={newPassword} onChange={e=>setNewPassword(e.target.value)}/><p className="muted mt-1">At least 10 characters. Changing it signs out your other sessions and gives you a new recovery code.</p></div>
     <button type="submit" className="btn btn-primary" disabled={disabled||!currentPassword||newPassword.length<10}>Change password</button>
    </form>
   </details>
   <details className="card"><summary className="cursor-pointer text-sm font-semibold">Import guest progress</summary><p className="muted mt-2">Copy work from your guest workspace on this device. Export your student workspace first if you need to keep it.</p><button className="btn mt-3" disabled={disabled||!!storageWarning} onClick={()=>setAction("guest")}>Copy guest workspace</button></details>
  </>}
  <dialog ref={confirmDialog} aria-label="Confirm account action" onCancel={e=>{if(disabled)e.preventDefault();else setAction(null);}} className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-xl backdrop:bg-black/50"><h2 className="mb-3 text-lg font-semibold">Confirm action</h2><p className="text-sm leading-6">{action==="save"?"Replace your cloud backup with this student workspace?":action==="restore"?"Replace this student's local workspace with the cloud backup? Export current work first.":action==="delete"?"Delete the cloud backup and pause sync? Local work is retained.":action==="guest"?"Replace this student workspace with the guest workspace and pause sync?":"Sign out and return to the public homepage? Unsynced student work remains stored on this device."}</p><div className="mt-3 flex gap-2"><button className="btn btn-primary" disabled={disabled} onClick={()=>void confirm()}>Confirm</button><button className="btn" disabled={disabled} onClick={()=>setAction(null)}>Cancel</button></div></dialog>
  <details className="card"><summary className="cursor-pointer text-sm font-semibold">Privacy and shared devices</summary><p className="mt-2 text-sm leading-6">Guest and student workspaces are separated in the app. Local browser storage is not encrypted; anyone with access to the browser profile or developer tools may still access stored files. Export and clear local student data before using a public device, and sign out when finished. Cloud grades are practice records, not independently verified qualifications.</p><span className="mt-3 flex flex-wrap gap-2"><Link className="btn" href="/privacy">Read the privacy notice</Link>{ownerId&&<Link className="btn" href="/settings">Manage local data</Link>}</span></details>
 </div>;
}

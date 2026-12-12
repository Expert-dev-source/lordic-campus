"use client";
import Link from "next/link";
import { accountRequest } from "@/lib/account-client";
import { useRef, useState } from "react";
import { PageHeader } from "@/components/ui";
import { useCloudSync } from "@/lib/cloud-sync";
import { uid, useStore } from "@/lib/store";

export default function Settings() {
  const { state, update, reset, exportJson, importJson, recoverRaw, ownerId } = useStore();
  const sync=useCloudSync();
  const [msg, setMsg] = useState<string | null>(null);
  const [rep, setRep] = useState({ where: "", text: "" });
  const [reportBusy,setReportBusy]=useState(false);
  const [reportMessage,setReportMessage]=useState("");
  const file = useRef<HTMLInputElement>(null);
  const download = () => { const blob = new Blob([exportJson()], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `lordic-campus-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000); };
  return (
    <div className="max-w-3xl space-y-6">
      <PageHeader title="Settings" />
      <section className="card"><h2 className="h2">Student account and cloud backup</h2><p className="muted mt-2">Optional private backups let you move your workspace between devices. Save manually or turn on automatic synchronization.</p><Link href="/account" className="btn btn-primary mt-3">Manage student account</Link></section>
      <section className="card"><h2 className="h2 mb-3">Profile and study goals</h2>
        <div className="grid gap-3 sm:grid-cols-2"><div><label className="label" htmlFor="nm">Your name</label><input id="nm" className="input" value={state.profile.name} onChange={(e) => update((s) => ({ ...s, profile: { ...s.profile, name: e.target.value } }))} /></div><div><label className="label" htmlFor="in">Institution (optional)</label><input id="in" className="input" value={state.profile.institution} onChange={(e) => update((s) => ({ ...s, profile: { ...s.profile, institution: e.target.value } }))} placeholder="Used to remind you to verify the curriculum" /></div>
          <div><label className="label" htmlFor="dm">Available study minutes per day</label><input id="dm" type="number" min={10} max={600} className="input" value={state.profile.dailyMinutes} onChange={(e) => update((s) => ({ ...s, profile: { ...s.profile, dailyMinutes: Math.max(10, Math.min(600, Number(e.target.value) || 60)) } }))} /></div></div></section>
      <section className="card"><h2 className="h2 mb-2">Your data and privacy</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm"><li><strong>What is stored:</strong> your progress, answers, notes, bookmarks, plans and settings. Web projects and code drafts are also included.</li><li><strong>Where:</strong> in this browser (local storage) by default. If you save a cloud backup or enable automatic sync, your workspace is also stored in your Lordic Campus account. Exam answers are sent to the app server for marking.</li><li><strong>Code you run</strong> executes inside your browser in an isolated worker. Code runs locally; saved code drafts may be included in manual or enabled automatic cloud backups.</li><li><strong>AI:</strong> if the optional lecturer is enabled, only the question you explicitly submit is sent to the configured provider.</li><li><strong>Monitoring:</strong> there is no webcam, screen or keystroke monitoring.</li></ul>
        <div className="mt-4 flex flex-wrap gap-2"><button className="btn" onClick={download}>Export my data (JSON)</button>{recoverRaw()!==null&&<button className="btn border-amber-300" onClick={()=>{const raw=recoverRaw();if(raw===null)return;const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([raw],{type:"application/json"}));a.download="lordic-campus-original-storage.json";a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);}}>Recover original storage</button>}<button className="btn" onClick={() => file.current?.click()}>Import a backup</button><input ref={file} type="file" accept="application/json,.json" hidden onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; try { if(f.size>5*1024*1024)throw new Error("Backup exceeds 5 MiB."); if(sync.busy)throw new Error("Wait for the current cloud operation to finish."); if(!confirm("Replace the current local workspace with this file? Export existing work first."))return; const err=importJson(await f.text()); if(!err)sync.forgetLocal(); setMsg(err??"Backup restored. Automatic sync is paused; review your cloud copy before saving."); }catch(e){setMsg(e instanceof Error?e.message:"Could not read backup.");}finally{e.target.value="";} }} />
          <button className="btn border-red-300 text-red-700" disabled={sync.busy} onClick={() => { if (confirm("Delete ALL your progress, notes and settings from this browser? This cannot be undone. Export a backup first if unsure.")) { sync.forgetLocal(); reset(); setMsg("Current local workspace cleared; cloud backup unchanged."); } }}>Delete local data</button></div>
        {msg && <p role="status" className="mt-2 rounded-lg bg-ink-50 p-2 text-sm">{msg}</p>}
        <p className="muted mt-3">Local data stays until you delete it or clear browser storage. Cloud backups are managed separately on the Student account page.</p></section>
      <section className="card"><h2 className="h2 mb-2">Report a content problem</h2>
        <form className="space-y-2" onSubmit={async (e) => { e.preventDefault(); if (!rep.text.trim()||reportBusy) return; setReportBusy(true);setReportMessage("");try{if(ownerId){await accountRequest("operator","POST",{action:"report",location:rep.where,description:rep.text},ownerId);setReportMessage("Report submitted to the Campus operator.");}else{update(s=>({...s,reports:[{id:uid("r"),at:Date.now(),where:rep.where,text:rep.text},...s.reports]}));setReportMessage("Report saved locally. Sign in to submit reports to the operator.");}setRep({where:"",text:""});}catch(e){setReportMessage(e instanceof Error?e.message:"Report could not be sent.");}finally{setReportBusy(false);}}}>
          <div><label className="label" htmlFor="rw">Where (lesson, exercise, link…)</label><input id="rw" maxLength={200} className="input" value={rep.where} onChange={(e) => setRep({ ...rep, where: e.target.value })} /></div>
          <div><label className="label" htmlFor="rt">What is wrong?</label><textarea id="rt" maxLength={2000} required className="input" rows={3} value={rep.text} onChange={(e) => setRep({ ...rep, text: e.target.value })} /></div>
          <button className="btn" type="submit" disabled={reportBusy}>{reportBusy?"Submitting…":ownerId?"Submit report":"Save locally"}</button>{reportMessage&&<p role="status" className="muted">{reportMessage}</p>}</form></section>
    </div>
  );
}

"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {accountRequest,AccountError} from "@/lib/account-client";
import {useStore} from "@/lib/store";
import {PageHeader,Stat} from "@/components/ui";
import {ACADEMIC_LESSONS} from "@/data/academic-lessons";
import {COURSES} from "@/data/courses";
type Overview={students:number;workspaces:number;assessments:number;contentReports:{id:string;location:string;description:string;created_at:string}[];peerReports:{report_id:string;created_at:string;snapshot:Record<string,unknown>}[]};
export default function Admin(){
 const {ownerId}=useStore();
 const [data,setData]=useState<Overview|null>(null),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 const load=async()=>{if(!ownerId)return;setBusy(true);setMessage("");try{const r=await accountRequest("operator","GET",undefined,ownerId);setData(r.data);}catch(e){setData(null);setMessage(e instanceof AccountError&&e.status===403?"Operator access required.":e instanceof Error?e.message:"Unable to load.");}finally{setBusy(false);}};
 useEffect(()=>{setData(null);if(ownerId)void load();},[ownerId]);
 async function resolve(kind:"content"|"peer",id:string){if(!ownerId||!window.confirm("Mark this report resolved? This does not remove user content."))return;setBusy(true);try{await accountRequest("operator","POST",{action:"resolve",kind,id},ownerId);await load();}catch(e){setMessage(e instanceof Error?e.message:"Unable to resolve report.");}finally{setBusy(false);}}
 return <div className="space-y-5"><PageHeader title="Campus operations" subtitle="Restricted platform metrics and report triage."/>
 {!ownerId?<section className="card"><p>Sign in with an authorized operator account.</p><Link className="btn btn-primary mt-3" href="/account">Sign in</Link></section>:!data?<section className="card"><p role="status">{busy?"Checking authorization…":message||"Operator access required."}</p><button className="btn mt-3" disabled={busy} onClick={()=>void load()}>Retry</button></section>:<>
 <Link href="/admin/community" className="btn btn-primary">Community moderation</Link><div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Stat label="Student accounts" value={data.students}/><Stat label="Cloud workspaces" value={data.workspaces}/><Stat label="Recorded assessments" value={data.assessments}/><Stat label="Guided modules" value={ACADEMIC_LESSONS.length}/></div>
 <section className="card"><h2 className="h2">Content coverage</h2><p className="mt-2 text-sm">{COURSES.filter(c=>c.hasContent||ACADEMIC_LESSONS.some(l=>l.courseId===c.id)).length}/{COURSES.length} catalogue entries contain teaching content.</p><p className="muted mt-2">Course content is version-controlled and reviewed through the repository; this console does not edit curriculum files.</p></section>
 <section className="card"><div className="flex flex-wrap justify-between gap-2"><h2 className="h2">Content reports</h2><button className="btn" disabled={busy} onClick={()=>void load()}>Refresh</button></div>{data.contentReports.length?data.contentReports.map(r=><article className="mt-3 rounded-lg border p-3" key={r.id}><h3 className="font-semibold break-words">{r.location||"General"}</h3><p className="mt-2 whitespace-pre-wrap break-words text-sm">{r.description}</p><button className="btn mt-3" disabled={busy} onClick={()=>void resolve("content",r.id)}>Mark resolved</button></article>):<p className="muted mt-3">No unresolved content reports.</p>}</section>
 <section className="card"><h2 className="h2">Peer review reports</h2><p className="muted mt-2">Reported evidence is retained for authorized triage, even if the original review is removed. Resolve after investigating; resolution itself does not suspend an account or remove content.</p>{data.peerReports.length?data.peerReports.map(r=><article className="mt-3 rounded-lg border p-3" key={r.report_id}>{Object.entries(r.snapshot).map(([k,v])=><p key={k} className="mt-2 whitespace-pre-wrap break-all text-sm"><strong>{k}: </strong>{String(v??"")}</p>)}<button className="btn mt-3" disabled={busy} onClick={()=>void resolve("peer",r.report_id)}>Mark resolved</button></article>):<p className="muted mt-3">No unresolved peer reports.</p>}</section>{message&&<p role="status" className="card">{message}</p>}</>}
 </div>;
}

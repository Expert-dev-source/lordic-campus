"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useStore} from "@/lib/store";
import {accountRequest} from "@/lib/account-client";
type Report={id:string;post_id:string;reason:string;snapshot:string;created_at:string};
export default function Moderation(){const {ownerId}=useStore();const [reports,setReports]=useState<Report[]>([]),[busy,setBusy]=useState(false),[message,setMessage]=useState("");
 async function run(fn:()=>Promise<void>){setBusy(true);setMessage("");try{await fn();}catch(e){setMessage(e instanceof Error?e.message:"Request failed.");}finally{setBusy(false);}}
 async function load(){const r=await accountRequest("community","POST",{action:"reports",payload:{}},ownerId!);setReports(r.data.reports);}
 useEffect(()=>{if(ownerId)void run(load);},[ownerId]);
 return <div className="space-y-4"><header className="flex flex-wrap items-center justify-between gap-2"><h1 className="h1">Community moderation</h1><Link className="btn" href="/admin">Operations</Link></header><button className="btn" disabled={busy} onClick={()=>void run(load)}>Refresh</button>{reports.map(r=><article key={r.id} className="card space-y-3"><p className="text-xs text-slate-500">{new Date(r.created_at).toLocaleString()}</p><h2 className="font-semibold">Reported content</h2><p className="whitespace-pre-wrap break-words text-sm">{r.snapshot}</p><p className="text-sm"><strong>Reason:</strong> {r.reason}</p><div className="flex flex-wrap gap-2">{[false,true].map(hide=><button key={String(hide)} className={hide?"btn text-red-700":"btn"} disabled={busy} onClick={()=>{if(window.confirm(hide?"Hide content and resolve?":"Resolve without hiding?"))void run(async()=>{await accountRequest("community","POST",{action:"resolve",payload:{id:r.id,hide}},ownerId!);await load();});}}>{hide?"Hide & resolve":"Resolve"}</button>)}</div></article>)}{!busy&&!message&&!reports.length&&<p className="card">No unresolved reports.</p>}{message&&<p role="alert" className="card">{message}</p>}</div>;
}
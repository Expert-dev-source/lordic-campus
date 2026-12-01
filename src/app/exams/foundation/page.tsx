"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {useStore} from "@/lib/store";
import {accountRequest} from "@/lib/account-client";
import {PageHeader} from "@/components/ui";
type Attempt={id:string;expiresAt:string;questions:{id:number;prompt:string;options:string[]}[]};
type History={id:string;startedAt:string;status:string;score:number|null;total:number};
export default function FoundationExam(){
 const {ownerId}=useStore();
 const [attempt,setAttempt]=useState<Attempt|null>(null),[answers,setAnswers]=useState<Record<string,number>>({}),[history,setHistory]=useState<History[]>([]),[busy,setBusy]=useState(false),[msg,setMsg]=useState(""),[now,setNow]=useState(Date.now());
 const key=(id:string)=>"campus-exam:"+ownerId+":"+id;
 async function load(){const r=await accountRequest("foundation-exam","GET",undefined,ownerId!);setHistory(r.data);}
 async function run(fn:()=>Promise<void>){setBusy(true);setMsg("");try{await fn();}catch(e){setMsg(e instanceof Error?e.message:"Request failed.");}finally{setBusy(false);}}
 useEffect(()=>{if(ownerId)void run(load);},[ownerId]);
 useEffect(()=>{if(!attempt)return;const t=window.setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t);},[attempt]);
 const remaining=attempt?Math.max(0,Math.ceil((Date.parse(attempt.expiresAt)-now)/1000)):0;
 async function start(){const r=await accountRequest("foundation-exam","POST",{action:"start"},ownerId!);const a=r.data as Attempt;let draft={};try{draft=JSON.parse(sessionStorage.getItem(key(a.id))??"{}");}catch{}setAnswers(draft);setAttempt(a);setNow(Date.now());}
 async function submit(){if(!attempt)return;const r=await accountRequest("foundation-exam","POST",{action:"submit",id:attempt.id,answers},ownerId!);try{sessionStorage.removeItem(key(attempt.id));}catch{}setAttempt(null);setMsg(r.data.status==="expired"?"Time expired. No grade was recorded.":"Result: "+r.data.score+"/"+r.data.total+" recorded securely.");await load();}
 return <div className="space-y-5"><PageHeader title="Engineering foundation assessment" subtitle="Server-recorded, timed practice. Eight randomized questions, 15 minutes, three attempts per UTC day." actions={<Link className="btn" href="/exams">Exam centre</Link>}/>
 {!ownerId?<section className="card"><p>Sign in to record an assessment result.</p><Link className="btn btn-primary mt-3" href="/account">Student account</Link></section>:<>
 {!attempt?<section className="card"><h2 className="h2">Start or resume</h2><p className="muted mt-2">The database determines the deadline and score. Question answers are not sent to the browser. This is practice, not an invigilated university qualification.</p><button className="btn btn-gold mt-4" disabled={busy} onClick={()=>void run(start)}>Start / resume assessment</button></section>:<section className="card space-y-5"><div className="sticky top-16 z-10 flex flex-wrap justify-between gap-2 rounded-lg bg-ink-900 p-3 text-white"><span>{Object.keys(answers).length}/{attempt.questions.length} answered</span><span className="font-mono">{Math.floor(remaining/60)}:{String(remaining%60).padStart(2,"0")}</span></div>{attempt.questions.map((q,i)=><fieldset key={q.id} className="space-y-2" disabled={busy||remaining===0}><legend className="font-semibold">{i+1}. {q.prompt}</legend>{q.options.map((o,j)=><label key={j} className="flex gap-3 rounded-lg border p-3 text-sm"><input type="radio" name={"question-"+q.id} checked={answers[q.id]===j} onChange={()=>{const next={...answers,[q.id]:j};setAnswers(next);try{sessionStorage.setItem(key(attempt.id),JSON.stringify(next));}catch{}}}/>{o}</label>)}</fieldset>)}<button className="btn btn-primary" disabled={busy} onClick={()=>{if(remaining===0||window.confirm("Submit your answers? Unanswered questions receive zero."))void run(submit);}}>{remaining===0?"Close expired attempt":"Submit assessment"}</button></section>}
 <section className="card"><h2 className="h2">Recorded results</h2>{history.length?history.map(h=><div key={h.id} className="flex flex-wrap justify-between gap-2 border-b py-3 text-sm"><span>{new Date(h.startedAt).toLocaleString()}</span><span>{h.status==="submitted"?h.score+"/"+h.total:h.status}</span></div>):<p className="muted mt-2">No recorded attempts.</p>}</section></>}
 {msg&&<p role="status" className="card">{msg}</p>}</div>;
}

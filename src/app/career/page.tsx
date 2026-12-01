"use client";
import {useState} from "react";
import Link from "next/link";
import {useStore} from "@/lib/store";
import {PageHeader,ProgressBar} from "@/components/ui";
const ITEMS=[
 {id:"career-portfolio",title:"Portfolio evidence",task:"Select two independently built projects. For each, explain the problem, users, architecture, tests, deployment and limitations. Include a repository or working demo and reproducible setup instructions."},
 {id:"career-code-review",title:"Code review practice",task:"Review a small project you own or have permission to review. Identify correctness, security, readability and testing issues. Record actionable feedback and the evidence for each finding."},
 {id:"career-interview",title:"Technical interview practice",task:"Solve a search or counting problem without copying a solution. Explain the input contract, baseline algorithm, complexity, edge cases and tests. Compare against an alternative."},
 {id:"career-design",title:"System design interview",task:"Design a student course portal for an interviewer. Clarify scope, identify data and access boundaries, explain scaling constraints, and describe failure recovery."},
 {id:"career-cv",title:"Engineering CV",task:"Write three truthful project accomplishment statements. Describe your contribution, the method, and a measured result only if you have evidence. Include relevant skills and public project links."},
 {id:"career-application",title:"Job application preparation",task:"Choose one real internship or junior role. Map its requirements to your evidence, identify gaps, and draft a short tailored application. Do not claim qualifications you do not have."}
];
export default function Career(){
 const {state,update}=useStore();
 const [id,setId]=useState(ITEMS[0].id);
 const item=ITEMS.find(x=>x.id===id)!;
 const done=ITEMS.filter(x=>state.workshop[x.id]?.passed).length;
 return <div className="space-y-5"><PageHeader title="Career and portfolio workshop" subtitle="Translate your skills into credible engineering evidence."/><section className="card"><p className="font-medium">{done}/{ITEMS.length} activities self-reviewed</p><div className="mt-3"><ProgressBar value={done/ITEMS.length*100}/></div><label className="label mt-4" htmlFor="career-task">Choose activity</label><select className="input" id="career-task" value={id} onChange={e=>setId(e.target.value)}>{ITEMS.map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select></section><Activity key={id} item={item} initial={state.workshop[id]?.evidence??""} save={(evidence,passed)=>update(s=>({...s,workshop:{...s.workshop,[id]:{evidence,passed}}}))}/><section className="card flex flex-wrap gap-2"><Link href="/projects" className="btn">Project workshop</Link><Link href="/peer-review" className="btn">Request peer feedback</Link><Link href="/coding-lab/algorithms" className="btn">Algorithm practice</Link><Link href="/coding-lab/design" className="btn">System design</Link></section><p className="muted">Completion is self-reviewed. This workshop does not certify employability, verify portfolio claims or guarantee jobs.</p></div>;
}
function Activity({item,initial,save}:{item:typeof ITEMS[number];initial:string;save:(evidence:string,passed:boolean)=>void}){
 const [draft,setDraft]=useState(initial),[reviewed,setReviewed]=useState(false),[msg,setMsg]=useState("");
 return <section className="card"><h2 className="h2">{item.title}</h2><p className="mt-3 leading-7">{item.task}</p><label className="label mt-4" htmlFor="career-evidence">Evidence and reflection</label><textarea id="career-evidence" className="input" rows={10} maxLength={10000} value={draft} onChange={e=>{setDraft(e.target.value);setReviewed(false);setMsg("");}}/><label className="mt-3 flex gap-2 text-sm"><input type="checkbox" checked={reviewed} onChange={e=>setReviewed(e.target.checked)}/>I have checked the work against the task and can explain my decisions independently.</label><div className="mt-4 flex gap-2"><button className="btn" onClick={()=>{save(draft,false);setMsg("Draft saved.");}}>Save draft</button><button className="btn btn-primary" disabled={!reviewed||!draft.trim()} onClick={()=>{save(draft,true);setMsg("Marked self-reviewed.");}}>Mark reviewed</button></div>{msg&&<p className="muted mt-2" role="status">{msg}</p>}</section>;
}

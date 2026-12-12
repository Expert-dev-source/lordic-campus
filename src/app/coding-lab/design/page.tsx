"use client";
import {useState} from "react";
import Link from "next/link";
import {DESIGN_LESSONS,type DesignLesson} from "@/data/design-workshop";
import {useStore,type WorkshopProgress} from "@/lib/store";
import {PageHeader,Badge,ProgressBar} from "@/components/ui";
export default function DesignWorkshop(){
 const {state,update}=useStore();
 const [id,setId]=useState("");
 const lesson=DESIGN_LESSONS.find(l=>l.id===id)??DESIGN_LESSONS.find(l=>!state.workshop[l.id]?.passed)??DESIGN_LESSONS[0];
 const done=DESIGN_LESSONS.filter(l=>state.workshop[l.id]?.passed).length;
 return <div className="space-y-5"><PageHeader title="System design workshop" subtitle="Make engineering decisions under real constraints, then document your reasoning." actions={<Link href="/coding-lab" className="btn">All labs</Link>}/>
 <section className="card"><div className="flex justify-between gap-3"><h2 className="h3">Design scenarios</h2><Badge tone="gold">{done}/{DESIGN_LESSONS.length} checks passed</Badge></div><div className="mt-3"><ProgressBar value={done/DESIGN_LESSONS.length*100}/></div><label htmlFor="design-unit" className="label mt-4">Choose scenario</label><select id="design-unit" className="input" value={lesson.id} onChange={e=>setId(e.target.value)}>{DESIGN_LESSONS.map((l,i)=><option value={l.id} key={l.id}>{i+1}. {l.title}</option>)}</select></section>
 <Scenario key={lesson.id} lesson={lesson} saved={state.workshop[lesson.id]} save={patch=>{setId(lesson.id);update(s=>({...s,workshop:{...s.workshop,[lesson.id]:{...(s.workshop[lesson.id]??{passed:false,evidence:""}),...patch}}}));}}/>
 {DESIGN_LESSONS.indexOf(lesson)<DESIGN_LESSONS.length-1&&<button className="btn btn-primary" onClick={()=>{setId(DESIGN_LESSONS[DESIGN_LESSONS.indexOf(lesson)+1].id);window.scrollTo({top:0});}}>Next scenario →</button>}
 <p className="muted">Decision checks are formative. Written designs require independent review and are not automatically graded.</p></div>;
}
function Scenario({lesson,saved,save}:{lesson:DesignLesson;saved?:WorkshopProgress;save:(p:Partial<WorkshopProgress>)=>void}){
 const [answer,setAnswer]=useState<number|null>(null),[checked,setChecked]=useState(false),[evidence,setEvidence]=useState(saved?.evidence??""),[notice,setNotice]=useState("");
 return <article className="space-y-4"><section className="card"><h2 className="h2">{lesson.title}</h2><p className="mt-3 leading-7">{lesson.scenario}</p><fieldset className="mt-5 space-y-2"><legend className="font-semibold">{lesson.prompt}</legend>{lesson.options.map((o,i)=><label className="flex gap-3 rounded-lg border border-ink-100 p-3 text-sm" key={i}><input type="radio" name="design-answer" checked={answer===i} onChange={()=>{setAnswer(i);setChecked(false);}}/>{o}</label>)}</fieldset><button className="btn btn-gold mt-4" disabled={answer===null} onClick={()=>{setChecked(true);if(answer===lesson.answer)save({passed:true});}}>Evaluate decision</button>{checked&&<p role="status" className="mt-3 rounded-lg bg-ink-50 p-3 text-sm">{answer===lesson.answer?"Correct. ":"Review: "+lesson.options[lesson.answer]+". "}{lesson.why}</p>}</section>
 <section className="card"><h3 className="h3">Create design evidence</h3><p className="mt-3">{lesson.task}</p><p className="muted mt-2">Include assumptions, trade-offs, acceptance criteria and failure behaviour. Use synthetic data, not real student records.</p><label htmlFor="design-evidence" className="label mt-4">Your proposal</label><textarea id="design-evidence" rows={10} className="input" maxLength={12000} value={evidence} onChange={e=>{setEvidence(e.target.value);setNotice("");}}/><button className="btn btn-primary mt-3" onClick={()=>{save({evidence});setNotice("Design evidence saved.");}}>Save proposal</button>{notice&&<p role="status" className="muted mt-2">{notice}</p>}</section></article>;
}

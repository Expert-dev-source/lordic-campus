"use client";
import TypeScriptChecker from "@/components/TypeScriptChecker";
import {useState} from "react";
import Link from "next/link";
import {TS_LESSONS,type TypeScriptLesson} from "@/data/typescript-workshop";
import {useStore,type WorkshopProgress} from "@/lib/store";
import {PageHeader,Badge,ProgressBar} from "@/components/ui";
import ExpertLabs from "@/components/ExpertLabs";
export default function TypeScriptWorkshop(){
 const {state,update}=useStore();
 const [selected,setSelected]=useState("");
 const lesson=TS_LESSONS.find(l=>l.id===selected)??TS_LESSONS.find(l=>!state.workshop[l.id]?.passed)??TS_LESSONS[0];
 const done=TS_LESSONS.filter(l=>state.workshop[l.id]?.passed).length;
 return <div className="space-y-8"><ExpertLabs track="typescript"/><div className="space-y-5"><PageHeader title="TypeScript workshop" subtitle="Learn to reason about types and build reliable contracts before using a framework." actions={<Link className="btn" href="/coding-lab">All labs</Link>}/>
 <section className="card"><div className="flex justify-between gap-2"><h2 className="h3">Type-safe programming</h2><Badge tone="gold">{done}/{TS_LESSONS.length} checks passed</Badge></div><div className="mt-3"><ProgressBar value={done/TS_LESSONS.length*100}/></div><label htmlFor="ts-unit" className="label mt-4">Select lesson</label><select id="ts-unit" className="input" value={lesson.id} onChange={e=>setSelected(e.target.value)}>{TS_LESSONS.map((l,i)=><option key={l.id} value={l.id}>{i+1}. {l.title}</option>)}</select></section>
 <Unit key={lesson.id} lesson={lesson} saved={state.workshop[lesson.id]} save={patch=>{setSelected(lesson.id);update(s=>({...s,workshop:{...s.workshop,[lesson.id]:{...(s.workshop[lesson.id]??{passed:false,evidence:""}),...patch}}}));}}/>
 {TS_LESSONS.indexOf(lesson)<TS_LESSONS.length-1&&<button className="btn btn-primary" onClick={()=>{setSelected(TS_LESSONS[TS_LESSONS.indexOf(lesson)+1].id);window.scrollTo({top:0});}}>Next lesson →</button>}
 <p className="muted">Type reasoning checks are scored locally. The embedded checker supports a limited teaching library; for full standard-library and browser APIs, use a local compiler or the official <a className="underline" href="https://www.typescriptlang.org/play/" target="_blank" rel="noopener noreferrer">TypeScript Playground</a> to verify your implementation.</p></div></div>;
}
function Unit({lesson,saved,save}:{lesson:TypeScriptLesson;saved?:WorkshopProgress;save:(p:Partial<WorkshopProgress>)=>void}){
 const [answer,setAnswer]=useState<number|null>(null),[checked,setChecked]=useState(false),[evidence,setEvidence]=useState(saved?.evidence??""),[notice,setNotice]=useState("");
 return <article className="space-y-4"><section className="card"><h2 className="h2">{lesson.title}</h2><p className="mt-3 leading-7">{lesson.lesson}</p><pre className="code"><code>{lesson.example}</code></pre></section><section className="card"><h3 className="h3">Predict the compiler's behaviour</h3><fieldset className="mt-3 space-y-2"><legend className="font-medium">{lesson.prompt}</legend>{lesson.options.map((o,i)=><label key={i} className="flex gap-3 rounded-lg border border-ink-100 p-3 text-sm"><input type="radio" name="ts-answer" checked={answer===i} onChange={()=>{setAnswer(i);setChecked(false);}}/>{o}</label>)}</fieldset><button className="btn btn-gold mt-3" disabled={answer===null} onClick={()=>{setChecked(true);if(answer===lesson.answer)save({passed:true});}}>Check answer</button>{checked&&<p role="status" className="mt-3 rounded-lg bg-ink-50 p-3 text-sm">{answer===lesson.answer?"Correct. ":"Review: "+lesson.options[lesson.answer]+". "}{lesson.why}</p>}</section><section className="card"><h3 className="h3">Apply the concept</h3><p className="mt-2">{lesson.task}</p><label htmlFor="ts-evidence" className="label mt-3">Your TypeScript implementation</label><textarea id="ts-evidence" className="editor min-h-40 rounded-xl" maxLength={8000} value={evidence} spellCheck={false} onChange={e=>{setEvidence(e.target.value);setNotice("");}}/><TypeScriptChecker source={evidence}/><button className="btn mt-3" onClick={()=>{save({evidence});setNotice("Practice notes saved.");}}>Save notes</button>{notice&&<p className="muted mt-2" role="status">{notice}</p>}</section></article>;
}

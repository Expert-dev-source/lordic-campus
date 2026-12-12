"use client";
import {useState} from "react";
import Link from "next/link";
import {COURSES as CATALOG} from "@/data/courses";
import {ACADEMIC_LESSONS} from "@/data/academic-lessons";
import {useStore} from "@/lib/store";
import {PageHeader,Badge} from "@/components/ui";
const COURSES=CATALOG.filter(c=>ACADEMIC_LESSONS.some(l=>l.courseId===c.id)).map(c=>[c.id,c.title] as const);
export default function GuidedAssessment(){
 const {state,update}=useStore();
 const [course,setCourse]=useState<string>(COURSES[0]?.[0]??"intro-se");
 const [mode,setMode]=useState<"all"|"revision">("all");
 const [started,setStarted]=useState(false);
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [submitted,setSubmitted]=useState(false);
 const [items,setItems]=useState<{id:string;title:string;prompt:string;options:readonly string[];answer:number;why:string}[]>([]);
 const start=()=>{let lessons=ACADEMIC_LESSONS.filter(l=>l.courseId===course);if(mode==="revision"){const weak=lessons.filter(l=>state.academic[l.id]?.best!==l.questions.length);if(weak.length)lessons=weak;}
 setItems(lessons.flatMap(l=>l.questions.map(q=>({id:l.id,title:l.title,...q}))));setAnswers({});setSubmitted(false);setStarted(true);window.scrollTo({top:0});};
 const score=items.filter((q,i)=>answers[i]===q.answer).length;
 const submit=()=>{if(submitted||!items.length||items.some((_,i)=>answers[i]===undefined))return;setSubmitted(true);const key="assessment-"+course;const evidence=JSON.stringify({score,total:items.length,mode,at:Date.now()});update(s=>({...s,workshop:{...s.workshop,[key]:{passed:score/items.length>=0.8,evidence}}}));};
 return <div className="space-y-5"><PageHeader title="Engineering knowledge assessments" subtitle="Consolidate course concepts and focus revision on unfinished knowledge checks." actions={<Link href="/exams" className="btn">Existing exams</Link>}/>
 {!started?<section className="card space-y-3"><label className="label" htmlFor="assessment-course">Subject</label><select id="assessment-course" className="input" value={course} onChange={e=>setCourse(e.target.value)}>{COURSES.map(([id,title])=><option value={id} key={id}>{title}</option>)}</select><label className="label" htmlFor="assessment-mode">Practice mode</label><select className="input" id="assessment-mode" value={mode} onChange={e=>setMode(e.target.value as typeof mode)}><option value="all">All module questions</option><option value="revision">Focus on modules without a passed knowledge check</option></select><p className="muted">Questions reuse the guided lesson bank. If every module is passed, revision mode uses all modules. Results are untimed formative practice, not university grades.</p><button className="btn btn-gold" onClick={start}>Start assessment</button></section>:<><section className="card"><div className="flex flex-wrap justify-between gap-2"><Badge tone="gold">{Object.keys(answers).length}/{items.length} answered</Badge><button className="btn btn-sm" onClick={()=>{if(submitted||window.confirm("Leave this attempt? Unsaved answers will be lost."))setStarted(false);}}>Exit assessment</button></div>{submitted&&<div className="mt-4"><h2 className="h2">{score}/{items.length} correct</h2><p className="mt-2 text-sm">{score/items.length>=0.8?"Practice target reached.":"Review incorrect answers, then retry."} Latest result saved.</p></div>}</section><section className="card space-y-6">{items.map((q,i)=><fieldset key={i} className="space-y-2" disabled={submitted}><legend className="font-semibold text-sm">{i+1}. {q.prompt}</legend>{q.options.map((o,j)=><label key={j} className="flex gap-3 rounded-lg border border-ink-100 p-3 text-sm"><input type="radio" name={"assessment-"+i} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/>{o}</label>)}{submitted&&<p className="text-sm"><strong>{answers[i]===q.answer?"Correct: ":"Review: "}</strong>{answers[i]!==q.answer&&<span className="font-medium">Correct answer: {q.options[q.answer]}. </span>}{q.why} <Link className="underline" href={"/academic/"+q.id}>{q.title}</Link></p>}</fieldset>)}{!submitted&&<button className="btn btn-primary" disabled={items.some((_,i)=>answers[i]===undefined)} onClick={submit}>Submit answers</button>}</section></>}
 <p className="muted">The question bank and answers are present in the browser. This assessment is not secure examination infrastructure and does not update the existing Programming I gradebook.</p></div>;
}

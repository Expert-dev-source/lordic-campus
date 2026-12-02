"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {academicLessons} from "@/data/academic-lessons";
import {COURSES,LEVELS} from "@/data/courses";
import {PageHeader,ProgressBar,Badge,Empty} from "@/components/ui";
import {useStore} from "@/lib/store";
import {courseProgress} from "@/lib/mastery";
export default function CourseLibrary(){
 const {state,update,ownerId}=useStore();
 const [query,setQuery]=useState(""),[level,setLevel]=useState("all"),[filter,setFilter]=useState("available");
 const rows=useMemo(()=>COURSES.map(c=>({c,guided:academicLessons(c.id)})),[]);
 const visible=rows.filter(({c,guided})=>{
  const available=c.hasContent||guided.length>0;
  const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return (level==="all"||String(c.level)===level)&&(filter==="all"||filter==="available"&&available||filter==="saved"&&state.enrolled[c.id])&&words.every(w=>(c.title+" "+c.purpose+" "+c.modules.join(" ")).toLowerCase().includes(w));
 });
 return <div className="space-y-5"><PageHeader title="Course library" subtitle="Find the next subject, track your knowledge checks and save courses to your study list." actions={<Link href={ownerId?"/curriculum":"/preview"} className="btn">{ownerId?"Programme map":"Sample lesson"}</Link>}/>
 <section className="rounded-2xl bg-ink-900 p-5 text-white sm:p-7"><p className="text-xs uppercase tracking-widest text-gold-300">Learning catalogue</p><h2 className="mt-2 font-serif text-2xl font-semibold">{rows.filter(x=>x.c.hasContent||x.guided.length).length} subjects available to study</h2><p className="mt-2 text-sm text-ink-100">Start with computing foundations, then programming, data and engineering. Guided lessons are not the same as independently graded university courses.</p></section>
 <section className="card"><div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_160px]"><div><label className="label" htmlFor="course-search">Search subjects and topics</label><input id="course-search" className="input" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. web, testing, recursion"/></div><div><label className="label" htmlFor="course-level">Academic level</label><select className="input" id="course-level" value={level} onChange={e=>setLevel(e.target.value)}><option value="all">All levels</option>{LEVELS.map(l=><option value={l.level} key={l.level}>Level {l.level}</option>)}</select></div></div><div className="mt-4 flex flex-wrap gap-2">{[["available","Available now"],["saved","My study list"],["all","All outlines"]].filter(([key])=>ownerId||key!=="saved").map(([key,label])=><button key={key} className={filter===key?"btn btn-primary":"btn"} aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label}</button>)}</div><p className="muted mt-3" role="status">{visible.length} matching subjects</p></section>
 {!visible.length&&<Empty title="No matching courses"><button className="btn mt-2" onClick={()=>{setQuery("");setLevel("all");setFilter("available");}}>Clear filters</button></Empty>}
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visible.map(({c,guided})=>{
  const p=courseProgress(state,c.id),passed=guided.filter(l=>(state.academic[l.id]?.best??0)>=l.questions.length).length;
  const available=c.hasContent||guided.length>0;
  const total=c.hasContent?p.total:guided.length,done=c.hasContent?p.done:passed;
  const resume=c.hasContent?"/courses/"+c.id:guided.length?"/academic/"+(guided.find(l=>(state.academic[l.id]?.best??0)<l.questions.length)??guided[0]).id:"/courses/"+c.id;
  return <article key={c.id} className="card flex flex-col gap-3"><div className="flex flex-wrap items-center gap-2"><Badge tone="gold">Level {c.level}</Badge><Badge tone={c.hasContent?"green":guided.length?"blue":"neutral"}>{c.hasContent?"Full course":guided.length?"Guided lessons":"Outline"}</Badge></div><div className="flex-1"><Link href={ownerId?"/courses/"+c.id:"/account?next="+encodeURIComponent("/courses/"+c.id)} className="font-serif text-xl font-semibold hover:underline">{c.title}</Link><p className="muted mt-2">{c.purpose}</p></div>{ownerId&&available&&<div><p className="mb-2 text-xs text-ink-500">{done}/{total} {c.hasContent?"lessons completed":"knowledge checks passed"}</p><ProgressBar value={total?done/total*100:0}/></div>}<div className="flex flex-wrap gap-2"><Link href={ownerId?resume:"/account?next="+encodeURIComponent(resume)} className={available?"btn btn-primary":"btn"}>{!ownerId?"Sign in to study":available?done?"Continue":"Start learning":"View outline"}</Link>{ownerId&&<><Link href={"/courses/"+c.id} className="btn">Details</Link><button className="btn" aria-pressed={!!state.enrolled[c.id]} onClick={()=>update(s=>({...s,enrolled:{...s.enrolled,[c.id]:!s.enrolled[c.id]}}))}>{state.enrolled[c.id]?"Saved":"Save"}</button></>}</div></article>;
 })}</div></div>;
}

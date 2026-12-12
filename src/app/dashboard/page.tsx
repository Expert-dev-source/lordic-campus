"use client";
import Link from "next/link";
import {useStore} from "@/lib/store";
import {LESSONS} from "@/data/lessons";
import {ACADEMIC_LESSONS} from "@/data/academic-lessons";
import {COURSES,COURSE_BY_ID} from "@/data/courses";
import {UNITS} from "@/data/engineering-path";
import {EXERCISES} from "@/data/exercises";
import {PROJECTS} from "@/data/projects";
import {ProgressBar} from "@/components/ui";
import {recommendations} from "@/lib/recommend";
import {isoDate,suggestPlan} from "@/lib/planner";

const TOOLS=[{href:"/courses",title:"Course library",description:"Browse subjects and lessons",icon:"book"},{href:"/ide",title:"Campus Code",description:"Build and preview a website",icon:"code"},{href:"/coding-lab",title:"Practice labs",description:"Run code and solve exercises",icon:"terminal"},{href:"/projects",title:"Projects",description:"Build portfolio-ready work",icon:"folder"},{href:"/revision",title:"Revision",description:"Review mistakes and flashcards",icon:"repeat"},{href:"/exams",title:"Assessments",description:"Test your understanding",icon:"check"}];
const icons:Record<string,string>={book:"M12 6c-3-2-6-2-9-1v15c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1v15",code:"m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18",terminal:"M3 4h18v16H3zM7 8l4 4-4 4m6 0h4",folder:"M3 6h7l2 2h9v12H3z",repeat:"M4 9h15l-4-4m4 4-4 4M20 15H5l4-4m-4 4 4 4",check:"M4 12l5 5L20 6"};
function Icon({name}:{name:string}){return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>;}
export default function Dashboard(){
 const {state,update}=useStore();
 const date=isoDate(new Date());
 const today=state.plan.filter(p=>p.date===date);
 const finished=today.filter(p=>p.done);
 const used=finished.reduce((n,p)=>n+p.minutes,0);
 const academicPassed=ACADEMIC_LESSONS.filter(l=>(state.academic[l.id]?.best??0)>=l.questions.length).length;
 const programmingPassed=LESSONS.filter(l=>!!state.done[l.id]).length;
 const total=ACADEMIC_LESSONS.length+LESSONS.length;
 const complete=academicPassed+programmingPassed;
 const unitsDone=UNITS.filter(u=>state.engineering[u.id]?.passed&&state.engineering[u.id]?.reviewed&&state.engineering[u.id]?.evidence.trim()).length;
 const nextUnit=UNITS.find(u=>!state.engineering[u.id]?.passed||!state.engineering[u.id]?.reviewed||!state.engineering[u.id]?.evidence.trim());
 const nextLesson=LESSONS.find(l=>!state.done[l.id]);
 const nextAcademic=[...ACADEMIC_LESSONS].sort((a,b)=>(COURSE_BY_ID[a.courseId]?.number??999)-(COURSE_BY_ID[b.courseId]?.number??999)||a.module-b.module).find(l=>(state.academic[l.id]?.best??0)<l.questions.length);
 const savedCourses=COURSES.filter(c=>state.enrolled[c.id]);
 const weak=recommendations(state).filter(r=>r.href!=="/lessons/"+nextLesson?.id).slice(0,2);
 const projectsDone=PROJECTS.filter(p=>p.milestones.every(m=>state.projects[p.id]?.[m])).length;
 const exercisesDone=EXERCISES.filter(e=>state.exercises[e.id]?.passed).length;
 const primary=nextUnit?{title:nextUnit.title,href:"/engineering",label:"Engineering journey",description:"Learn a concept, practise it, and record your work.",minutes:nextUnit.minutes}:nextLesson?{title:nextLesson.title,href:"/lessons/"+nextLesson.id,label:"Programming I",description:"Continue your Python lessons and exercises.",minutes:nextLesson.minutes}:nextAcademic?{title:nextAcademic.title,href:"/academic/"+nextAcademic.id,label:COURSE_BY_ID[nextAcademic.courseId]?.title??"Academic study",description:"Study the worked example and check your understanding.",minutes:nextAcademic.minutes}:{title:"Build your next project",href:"/projects",label:"Portfolio",description:"Apply your knowledge to a practical challenge.",minutes:30};
 const suggested=suggestPlan(state,date);
 return <div className="space-y-6">
  <div className="flex flex-wrap items-end justify-between gap-3"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">{new Date().toLocaleDateString(undefined,{weekday:"long",month:"long",day:"numeric"})}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink-950 sm:text-3xl">{state.profile.name?"Welcome back, "+state.profile.name:"Your learning workspace"}</h1><p className="mt-1 text-sm text-slate-600">Learn, practise, build. One step at a time.</p></div><Link href="/schedule" className="btn">Study planner</Link></div>
  <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
   <section className="relative overflow-hidden rounded-2xl bg-ink-900 p-5 text-white sm:p-6">
    <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[32px] border-white/5"/>
    <div className="relative"><span className="inline-flex rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-gold-200">Continue learning</span><p className="mt-4 text-xs font-medium text-slate-300">{primary.label} · {primary.minutes} min</p><h2 className="mt-1 max-w-lg text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{primary.title}</h2><p className="mt-2 max-w-md text-sm leading-6 text-slate-300">{primary.description}</p><Link href={primary.href} className="btn btn-gold mt-5">Continue <span aria-hidden="true">→</span></Link></div>
    <div className="relative mt-5 border-t border-white/15 pt-3"><div className="mb-2 flex justify-between text-xs text-slate-300"><span>Engineering journey</span><span>{unitsDone}/{UNITS.length} units</span></div><div className="h-1.5 overflow-hidden rounded-full bg-white/15" role="progressbar" aria-label="Engineering journey completion" aria-valuenow={Math.round(unitsDone/UNITS.length*100)}><div className="h-full rounded-full bg-gold-400" style={{width:unitsDone/UNITS.length*100+"%"}}/></div></div>
   </section>
   <section className="card flex flex-col"><div className="flex items-center justify-between gap-2"><div><h2 className="text-base font-semibold">Today's plan</h2><p className="mt-1 text-xs text-slate-500">{used}/{state.profile.dailyMinutes} minutes completed</p></div><Link href="/schedule" className="text-sm font-medium text-ink-700 underline decoration-ink-200 underline-offset-4">View plan</Link></div><div className="mt-4"><ProgressBar value={used/state.profile.dailyMinutes*100}/></div>
   {today.length?<div className="mt-3 flex-1 space-y-1">{today.slice(0,4).map(p=><div key={p.id} className="flex min-w-0 items-center gap-3 border-b border-slate-100 py-2 last:border-0"><input type="checkbox" className="h-5 w-5 shrink-0 accent-ink-800" aria-label={"Mark "+p.title+" complete"} checked={p.done} onChange={()=>update(s=>({...s,plan:s.plan.map(x=>x.id===p.id?{...x,done:!x.done}:x)}))}/><div className="min-w-0 flex-1"><Link href={p.link??"/schedule"} className={"block truncate text-sm font-medium "+(p.done?"text-slate-500 line-through":"text-ink-900")}>{p.title}</Link><p className="text-xs text-slate-500">{p.subject}</p></div><span className="shrink-0 text-xs tabular-nums text-slate-500">{p.minutes}m</span></div>)}{today.length>4&&<Link className="block py-2 text-xs underline" href="/schedule">See all {today.length} activities</Link>}</div>:<div className="flex flex-1 flex-col justify-center py-5"><p className="text-sm font-medium">No activities planned yet.</p><p className="mt-1 text-sm text-slate-500">Create a plan that fits your available time.</p><button disabled={!suggested.length} className="btn btn-primary mt-4 self-start" onClick={()=>update(s=>({...s,plan:[...s.plan,...suggestPlan(s,date)]}))}>Build today's plan</button></div>}</section>
  </div>
  <section aria-label="Learning progress" className="grid grid-cols-2 gap-3 lg:grid-cols-4">{[["Learning progress",complete+"/"+total,"Lessons and checks"],["Coding exercises",exercisesDone+"/"+EXERCISES.length,"Exercises passed"],["Projects",String(projectsDone),"Milestones completed"],["Study list",String(savedCourses.length),"Saved subjects"]].map(([label,value,desc])=><Link key={label} href={label==="Study list"?"/courses":label==="Projects"?"/projects":label==="Coding exercises"?"/coding-lab":"/progress"} className="card p-4 transition hover:border-ink-300"><p className="text-xs font-medium text-slate-600">{label}</p><p className="mt-2 text-2xl font-semibold tabular-nums tracking-tight">{value}</p><p className="mt-1 text-xs text-slate-500">{desc}</p></Link>)}</section>
  <section><div className="mb-3 flex items-center justify-between gap-2"><h2 className="text-lg font-semibold tracking-tight">Explore your campus</h2><Link href="/engineering" className="text-sm text-ink-700 underline">Learning path</Link></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{TOOLS.map(t=><Link key={t.href} href={t.href} className="group flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 transition hover:border-ink-300 hover:shadow-sm sm:p-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ink-50 text-ink-700"><Icon name={t.icon}/></span><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{t.title}</span><span className="mt-0.5 block text-xs leading-5 text-slate-500">{t.description}</span></span><span className="text-slate-400" aria-hidden="true">›</span></Link>)}</div></section>
  {nextAcademic&&<section className="card flex flex-wrap items-center justify-between gap-4"><div className="min-w-0"><p className="text-xs font-medium text-slate-500">Academic study · {COURSE_BY_ID[nextAcademic.courseId]?.title}</p><h2 className="mt-1 text-base font-semibold">{nextAcademic.title}</h2><p className="mt-1 text-xs text-slate-500">{academicPassed}/{ACADEMIC_LESSONS.length} knowledge checks passed</p></div><Link href={"/academic/"+nextAcademic.id} className="btn btn-primary">Open lesson</Link></section>}
  {!!weak.length&&<section><h2 className="mb-3 text-lg font-semibold">Recommended revision</h2><div className="space-y-2">{weak.map((r,i)=><div key={i} className="card flex flex-wrap items-center justify-between gap-3 p-4"><p className="min-w-0 flex-1 text-sm">{r.text}</p><Link href={r.href} className="btn btn-sm">{r.label}</Link></div>)}</div></section>}
 </div>;
}

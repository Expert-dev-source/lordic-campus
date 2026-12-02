"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ACADEMIC_LESSONS, academicLessons, academicScore, type AcademicLesson } from "@/data/academic-lessons";
import { COURSE_BY_ID } from "@/data/courses";
import { actions,useStore } from "@/lib/store";
import { Badge, Empty, Loading, PageHeader, ProgressBar } from "@/components/ui";

export default function AcademicLessonPage() {
  const { id } = useParams<{id:string}>();
  const { state, ready, update } = useStore();
  const lesson = ACADEMIC_LESSONS.find(l=>l.id===id);
  if (!lesson) return <Empty title="Lesson not found" href="/curriculum" cta="Browse curriculum" />;
  if (!ready) return <Loading />;
  const course = COURSE_BY_ID[lesson.courseId];
  if (!course) return <Empty title="Course not found" href="/curriculum" cta="Browse curriculum" />;
  const units = academicLessons(course.id);
  const practiceHref=course.id==="web-db"||course.id==="intro-computing"?"/ide":course.id==="dbms"?"/coding-lab/sql":course.id==="algorithms"?"/coding-lab/algorithms":course.id==="data-structures"?"/coding-lab/structures":course.id==="testing-qa"?"/projects":"/coding-lab";
  const bookmarked=state.bookmarks.some(b=>b.id==="academic-"+id);
  const completed = units.filter(l=>state.academic[l.id]?.best===l.questions.length).length;
  return <div className="space-y-5">
    <p className="text-sm"><Link className="underline" href="/curriculum">Curriculum</Link> / <Link className="underline" href={`/courses/${course.id}`}>{course.title}</Link></p>
    <PageHeader title={lesson.title} subtitle={`Module ${lesson.module} · ${lesson.minutes} minutes · Guided foundation lesson`} />
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-2"><p className="font-semibold">{course.title}</p><Badge tone="gold">{completed}/{units.length} checks passed</Badge></div>
      <div className="mt-3"><ProgressBar value={completed/units.length*100} label="Course knowledge checks passed" /></div>
      <div className="mt-3 flex flex-wrap gap-2"><Link href={`/courses/${course.id}`} className="btn btn-sm">All modules</Link><Link href={practiceHref} className="btn btn-sm">Related practice</Link><button className="btn btn-sm" aria-pressed={bookmarked} onClick={()=>update(actions.toggleBookmark({id:"academic-"+id,kind:"lesson",ref:id,label:lesson.title}))}>{bookmarked?"Saved":"Bookmark"}</button></div>
    </section>
    <LessonView key={id} lesson={lesson} saved={state.academic[id]} onMistakes={answers=>update(s=>lesson.questions.reduce((acc,q,i)=>answers[i]===q.answer?acc:actions.addMistake({kind:"check",question:q.prompt,submitted:q.options[answers[i]]??"Unanswered",correct:q.options[q.answer],explanation:q.why,lessonId:id})(acc),s))} onSave={change=>update(s=>({...s,academic:{...s.academic,[id]:{...(s.academic[id]??{best:0,attempts:0,evidence:""}),...change}}}))} />
    <div className="flex flex-wrap gap-2">
      {units.find(l=>l.module===lesson.module-1)&&<Link className="btn" href={`/academic/${units.find(l=>l.module===lesson.module-1)!.id}`}>← Previous module</Link>}
      {units.find(l=>l.module===lesson.module+1)&&<Link className="btn btn-primary" href={`/academic/${units.find(l=>l.module===lesson.module+1)!.id}`}>Next module →</Link>}
      {!units.find(l=>l.module===lesson.module+1)&&<Link className="btn btn-primary" href={`/courses/${course.id}`}>Review course →</Link>}
      <Link className="btn" href="/assessments">Course assessments</Link>
    </div>
    <p className="muted">These guided foundation lessons supplement your university course. Knowledge checks are browser-scored; practical work is recorded by you, not independently marked. These results do not change the Programming I gradebook.</p>
  </div>;
}

type Saved={best:number;attempts:number;evidence:string};
function LessonView({lesson,saved,onSave,onMistakes}:{lesson:AcademicLesson;saved?:Saved;onSave:(p:Partial<Saved>)=>void;onMistakes:(answers:Record<number,number>)=>void}){
 const [answers,setAnswers]=useState<Record<number,number>>({});
 const [result,setResult]=useState<Record<number,number>|null>(null);
 const [evidence,setEvidence]=useState(saved?.evidence??"");
 const [notice,setNotice]=useState(false);
 const answered=lesson.questions.every((_,i)=>answers[i]!==undefined);
 return <>
  <section className="card">
    <p className="h3">01 / Learn</p><h2 className="h2 mt-2">{lesson.outcome}</h2>
    <p className="mt-4 leading-7">{lesson.lesson}</p>
    <h3 className="h3 mt-6">Worked example</h3><div className="mt-2 whitespace-pre-wrap break-words rounded-xl bg-ink-50 p-4 text-sm leading-7">{lesson.example}</div>
    {!!lesson.terms.length&&<p className="mt-4 text-sm"><strong>Key terms:</strong> {lesson.terms.join(" · ")}</p>}
  </section>
  <section className="card">
    <h2 className="h3">02 / Check understanding</h2>
    <form onSubmit={e=>{e.preventDefault();if(!answered)return;const score=academicScore(lesson,answers);setResult({...answers});onMistakes(answers);onSave({best:Math.max(saved?.best??0,score),attempts:(saved?.attempts??0)+1});}}>
    {lesson.questions.map((q,i)=><fieldset key={i} className="mt-5 space-y-2"><legend className="text-sm font-semibold">{i+1}. {q.prompt}</legend>{q.options.map((o,j)=><label key={j} className="flex cursor-pointer gap-3 rounded-lg border border-ink-100 p-3 text-sm hover:bg-ink-50"><input type="radio" className="mt-0.5" name={`question-${i}`} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setResult(null);}} />{o}</label>)}{result&&<p className={`text-sm ${result[i]===q.answer?"text-emerald-700":"text-red-700"}`}>{result[i]===q.answer?"Correct. ":"Correct answer: "+q.options[q.answer]+". "}{q.why}</p>}</fieldset>)}
    <button className="btn btn-primary mt-4" type="submit" disabled={!answered}>Check answers</button>
    {result&&<p className="mt-3 font-medium text-sm" role="status">{academicScore(lesson,result)}/{lesson.questions.length} correct. {academicScore(lesson,result)===lesson.questions.length?"Passed.":"Review and retry."}</p>}
    <p className="muted mt-2">Best: {saved?.best??0}/{lesson.questions.length} · Attempts: {saved?.attempts??0}</p>
    </form>
  </section>
  <section className="card">
    <h2 className="h3">03 / Apply independently</h2>
    <p className="mt-3 leading-7">{lesson.task}</p>
    <label htmlFor="academic-evidence" className="label mt-5">Your work and reasoning</label>
    <textarea id="academic-evidence" rows={7} className="input" maxLength={8000} value={evidence} onChange={e=>{setEvidence(e.target.value);setNotice(false);}} placeholder="Write your answer, test results or a public repository reference. Never include secrets." />
    <button type="button" className="btn btn-gold mt-3" onClick={()=>{onSave({evidence:evidence.trim()});setNotice(true);}}>Save practice notes</button>
    {notice&&<p className="muted mt-2" role="status">Saved on this device.</p>}
  </section>
 </>;
}

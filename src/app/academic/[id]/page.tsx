"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ACADEMIC_LESSONS, academicLessons, academicScore, type AcademicLesson } from "@/data/academic-lessons";
import { COURSE_BY_ID } from "@/data/courses";
import { watchFurtherFor } from "@/data/watch-further";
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
  const practiceHref=["elementary-maths","calculus","stats-probability"].includes(course.id)?"/math-lab":["web-db","intro-computing","website-building","game-development","html","css","javascript","react"].includes(course.id)?"/ide":course.id==="backend-apis"||course.id==="git-github"?"/projects":course.id==="cybersecurity-advanced"||course.id==="cybersecurity"?"/coding-lab":course.id==="ai-ml"?"/coding-lab":course.id==="dbms"?"/coding-lab/sql":course.id==="algorithms"?"/coding-lab/algorithms":course.id==="data-structures"?"/coding-lab/structures":course.id==="testing-qa"?"/projects":"/coding-lab";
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
 const deep=lesson.deep;
 return <>
  <section className="card">
    <div className="flex flex-wrap items-center justify-between gap-2"><p className="h3">01 / Learn</p><Badge tone={deep?"green":"gold"}>{deep?"Expanded beginner lesson":"Guided lesson · depth expansion pending"}</Badge></div>
    <h2 className="h2 mt-2">{lesson.outcome}</h2>
    <p className="mt-4 leading-7">{lesson.lesson}</p>
    {deep ? <DeepTeaching lesson={deep} /> : <>
      <h3 className="h3 mt-6">Worked example</h3><div className="mt-2 whitespace-pre-wrap break-words rounded-xl bg-ink-50 p-4 text-sm leading-7">{lesson.example}</div>
      <p className="mt-4 rounded-xl border border-gold-300 bg-gold-50 p-4 text-sm leading-6"><strong>This lesson is still in the guided-summary format.</strong> Its in-depth beginner rewrite has not been completed yet. The overview and practice below are supplementary, not a claim that this module alone teaches the topic fully.</p>
    </>}
    {!!lesson.terms.length&&<p className="mt-4 text-sm"><strong>Key terms:</strong> {lesson.terms.join(" · ")}</p>}
    {!!watchFurtherFor(lesson.courseId).length&&<div className="mt-5 rounded-xl border border-ink-100 p-4"><h3 className="font-semibold">Watch further</h3><ul className="mt-2 space-y-3">{watchFurtherFor(lesson.courseId).map(v=><li key={v.url} className="text-sm leading-6"><a className="font-medium underline" href={v.url} target="_blank" rel="noopener noreferrer">{v.title}</a><span className="block text-ink-500">{v.channel}. {v.note}</span></li>)}</ul></div>}
  </section>
  <section className="card">
    <h2 className="h3">02 / Check understanding</h2>
    <p className="muted mt-2">Use these questions to retrieve ideas from the explanation. If one is difficult, return to the relevant section before guessing.</p>
    <form onSubmit={e=>{e.preventDefault();if(!answered)return;const score=academicScore(lesson,answers);setResult({...answers});onMistakes(answers);onSave({best:Math.max(saved?.best??0,score),attempts:(saved?.attempts??0)+1});}}>
    {lesson.questions.map((q,i)=><fieldset key={i} className="mt-5 space-y-2"><legend className="text-sm font-semibold">{i+1}. {q.prompt}</legend>{q.options.map((o,j)=><label key={j} className="flex cursor-pointer gap-3 rounded-lg border border-ink-100 p-3 text-sm hover:bg-ink-50"><input type="radio" className="mt-0.5" name={`question-${i}`} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setResult(null);}} />{o}</label>)}{result&&<p className={`text-sm ${result[i]===q.answer?"text-emerald-700":"text-red-700"}`}>{result[i]===q.answer?"Correct. ":"Correct answer: "+q.options[q.answer]+". "}{q.why}</p>}</fieldset>)}
    <button className="btn btn-primary mt-4" type="submit" disabled={!answered}>Check answers</button>
    {result&&<p className="mt-3 font-medium text-sm" role="status">{academicScore(lesson,result)}/{lesson.questions.length} correct. {academicScore(lesson,result)===lesson.questions.length?"Passed.":"Review and retry."}</p>}
    <p className="muted mt-2">Best: {saved?.best??0}/{lesson.questions.length} · Attempts: {saved?.attempts??0}</p>
    </form>
  </section>
  <section className="card">
    <h2 className="h3">03 / Apply independently</h2>
    <p className="mt-3 leading-7">{deep?deep.transfer:lesson.task}</p>
    <label htmlFor="academic-evidence" className="label mt-5">Your work and reasoning</label>
    <textarea id="academic-evidence" rows={7} className="input" maxLength={8000} value={evidence} onChange={e=>{setEvidence(e.target.value);setNotice(false);}} placeholder="Write your answer, test results or a public repository reference. Never include secrets." />
    <button type="button" className="btn btn-gold mt-3" onClick={()=>{onSave({evidence:evidence.trim()});setNotice(true);}}>Save practice notes</button>
    {notice&&<p className="muted mt-2" role="status">Saved on this device.</p>}
  </section>
 </>;
}

function DeepTeaching({lesson}:{lesson:NonNullable<AcademicLesson["deep"]>}) {
 return <div className="mt-6 space-y-6 border-t border-ink-100 pt-5">
  <div className="rounded-xl bg-ink-50 p-4"><h3 className="font-semibold">Before you begin</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{lesson.prerequisites.map(x=><li key={x}>{x}</li>)}</ul></div>
  <div><h3 className="h3">Build the idea step by step</h3><div className="mt-3 space-y-5">{lesson.sections.map((section,i)=><section key={section.heading} className="rounded-xl border border-ink-100 p-4"><h4 className="font-semibold">{i+1}. {section.heading}</h4><p className="mt-2 leading-7">{section.explanation}</p>{section.code&&<pre className="code whitespace-pre-wrap"><code>{section.code}</code></pre>}{section.output&&<p className="mt-2 rounded-lg bg-ink-50 p-3 font-mono text-sm">{section.output}</p>}{section.checkpoint&&<p className="mt-3 border-l-4 border-gold-400 pl-3 text-sm leading-6"><strong>Pause and think:</strong> {section.checkpoint}</p>}</section>)}</div></div>
  <div><h3 className="h3">Worked examples · follow the reasoning</h3><div className="mt-3 space-y-4">{lesson.workedExamples.map((example,i)=><article key={example.title} className="rounded-xl border border-ink-100 p-4"><h4 className="font-semibold">Example {i+1}: {example.title}</h4><p className="mt-3 text-sm leading-6"><strong>Problem:</strong> {example.prompt}</p><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6">{example.reasoning.map(step=><li key={step}>{step}</li>)}</ol><details className="mt-3 rounded-lg bg-ink-50 p-3"><summary className="cursor-pointer font-medium">Show worked response</summary><p className="mt-3 text-sm leading-6"><strong>Solution:</strong> {example.solution}</p><p className="mt-2 text-sm leading-6"><strong>Result:</strong> {example.result}</p><p className="mt-2 text-sm leading-6"><strong>Why:</strong> {example.whyItWorks}</p></details></article>)}</div></div>
  {!!lesson.practice?.length&&<div><h3 className="h3">Exam-style practice · attempt first, then check</h3><p className="muted mt-2">Work each problem on paper before opening its solution. The solutions show every step, including where marks are earned.</p><div className="mt-3 space-y-3">{lesson.practice.map((problem,i)=><article key={i} className="rounded-xl border border-ink-100 p-4"><p className="text-sm font-medium leading-6">{i+1}. {problem.prompt}</p><details className="mt-3 rounded-lg bg-ink-50 p-3"><summary className="cursor-pointer font-medium">Show full solution</summary><p className="mt-2 whitespace-pre-wrap text-sm leading-6">{problem.solution}</p></details></article>)}</div>{lesson.labTool&&<p className="mt-3 text-sm">Check your working with the {lesson.labTool}: <Link className="underline" href="/math-lab">open the Mathematics Laboratory</Link>.</p>}</div>}
  <div className="rounded-xl border border-gold-300 bg-gold-50 p-4"><h3 className="font-semibold">Common misconceptions</h3><ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-6">{lesson.misconceptions.map(x=><li key={x}>{x}</li>)}</ul></div>
  <div><h3 className="h3">04 / Try it with support</h3><article className="mt-3 rounded-xl border border-ink-100 p-4"><p className="font-medium leading-6">{lesson.guided[0].prompt}</p><details className="mt-3 rounded-lg bg-ink-50 p-3"><summary className="cursor-pointer font-medium">Reveal a hint</summary><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-6">{lesson.guided[0].hints.map(x=><li key={x}>{x}</li>)}</ol></details><details className="mt-2 rounded-lg bg-ink-50 p-3"><summary className="cursor-pointer font-medium">Show one worked answer and explanation</summary><p className="mt-2 text-sm leading-6">{lesson.guided[0].solution}</p><p className="mt-2 text-sm leading-6">{lesson.guided[0].explanation}</p></details></article></div>
  <div><h3 className="h3">Remember</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6">{lesson.recap.map(x=><li key={x}>{x}</li>)}</ul></div>
 </div>;
}

"use client";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { COURSE_BY_ID } from "@/data/courses";
import { academicLessons } from "@/data/academic-lessons";
import { LESSONS } from "@/data/lessons";
import { EXERCISES } from "@/data/exercises";
import { CLASSWORK, classworkMarks } from "@/data/classwork";
import { ASSIGNMENTS } from "@/data/assignments";
import { EXAMS } from "@/data/exams-meta";
import { examItemsFor, mockFor } from "@/data/exam-practice";
import { PageHeader, Badge, ProgressBar } from "@/components/ui";
import { VerificationBadge } from "@/components/VerificationBadge";
import { useStore } from "@/lib/store";
import { courseProgress, lessonMastery, MASTERY_LABEL } from "@/lib/mastery";
import { PROG1_MODULES } from "@/data/lessons";
import { mappedCourse } from "@/lib/semester";

export default function CoursePage() {
  const { id } = useParams<{ id: string }>();
  const { state, ownerId } = useStore();
  const course = COURSE_BY_ID[id];
  if (!course) notFound();
  const p = courseProgress(state, course.id);
  const lessons = LESSONS.filter((l) => l.courseId === course.id);
  const guided = academicLessons(course.id);
  const checksPassed = guided.filter(l=>state.academic[l.id]?.best===l.questions.length).length;
  const expandedLessons = guided.filter(l=>l.deep).length;
  const outcomes = guided.length?guided.map(l=>l.outcome):course.modules.map(m=>`Study: ${m.toLowerCase()}`);
  const available = course.hasContent || guided.length > 0;
  const minutes = guided.reduce((sum, l) => sum + l.minutes, 0) + lessons.reduce((sum, l) => sum + l.minutes, 0);
  const mine = mappedCourse(state, course.id);
  const labLink: Record<string, [string, string, string]> = {
    react: ["/coding-lab/react", "React laboratory", "15 graded component challenges rendered with real React in an isolated sandbox, DOM-tested with hidden cases."],
    "backend-apis": ["/coding-lab/node", "Node.js laboratory", "15 graded API challenges with mock requests, middleware, auth and CRUD."],
    typescript: ["/coding-lab/typescript", "TypeScript laboratory", "12 graded challenges checked by the strict TypeScript compiler plus runtime tests."],
    tailwind: ["/coding-lab/tailwind", "Tailwind laboratory", "12 graded layout challenges with computed-style feedback at phone and desktop widths."],
    "saas-building": ["/coding-lab/saas", "SaaS laboratory", "8 graded SaaS logic challenges: tenancy, roles, billing webhooks, limits and metering."],
    "mcp-server": ["/coding-lab/mcp", "MCP laboratory", "8 graded MCP logic challenges: validation, scopes, redaction, JSON-RPC and rate limits."],
    "company-server-devops": ["/coding-lab/devops", "DevOps laboratory", "8 graded server logic challenges: env, health, retries, redaction, cache and alerts."],
  };
  const lab = labLink[course.id];
  const studyHref = course.hasContent ? `/courses/${course.id}` : guided.length ? `/academic/${guided[0].id}` : `/courses/${course.id}`;

  return (
    <div>
      <p className="mb-2 text-sm"><Link className="underline" href="/courses">Course library</Link> / Level {course.level}</p>
      <PageHeader title={course.title} subtitle={course.purpose} />
      {examItemsFor(course.id).length > 0 && <section className="card mb-6"><h2 className="h3">Exam practice with model answers</h2><p className="muted mt-2">{examItemsFor(course.id).length} original questions: multiple choice, written answers and worked problems with marking points, plus a {mockFor(course.id).durationMin}-minute timed mock ({mockFor(course.id).totalMarks} marks). Attempt first, then reveal and self-mark.</p><Link className="btn btn-gold mt-3" href={`/exams/practice/${course.id}`}>Start exam practice</Link></section>}
      {!ownerId && (
        <section className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink-950 p-5 text-white">
          <div>
            <h2 className="font-semibold">{available ? `Sign in to study ${course.title}` : "This subject is an outline for now"}</h2>
            <p className="mt-1 text-sm text-slate-300">{available ? "The syllabus below is free to read. A free account opens the lessons, practice and progress tracking." : "Its lessons are not written yet. Browse the subjects available now, or read the outline below."}</p>
          </div>
          {available
            ? <Link href={"/account?next=" + encodeURIComponent(studyHref)} className="btn btn-gold">Sign in to study</Link>
            : <Link href="/courses" className="btn btn-gold">Subjects available now</Link>}
        </section>
      )}
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="card-tight"><p className="label">My course code</p><p className="text-sm">{mine?.code || course.code || "Not set: add it in My semester"}{mine ? ` · ${mine.credits} credit units${mine.examDate ? " · exam " + mine.examDate : ""}` : ""}</p>{ownerId && <Link className="mt-1 inline-block text-sm underline" href="/semester">{mine ? "Edit in My semester" : "Add to my semester"}</Link>}</div>
        <div className="card-tight"><p className="label">Academic level</p><p className="text-sm">{course.level}</p></div>
        <div className="card-tight"><p className="label">Semester</p><p className="text-sm">{mine && state.semester.term ? "My semester " + state.semester.term + (state.semester.level ? ", " + state.semester.level + " level" : "") : course.semester ?? "To be confirmed"}</p></div>
        <div className="card-tight"><p className="label">Verification</p><VerificationBadge v={course.status} /></div>
        <div className="card-tight"><p className="label">Price</p><p className="text-sm">Free</p></div>
        <div className="card-tight"><p className="label">Study load</p><p className="text-sm">{course.modules.length} modules{lessons.length ? ` · ${lessons.length} lessons` : ""}{guided.length ? ` · ${guided.length} guided lessons` : ""}{minutes ? ` · about ${minutes} minutes of lesson reading` : ""}</p></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="card"><h2 className="h3">Description</h2><p className="mt-2">{course.purpose}</p>
            <h3 className="h3 mt-5">Learning outcomes</h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{(course.hasContent ? ["Write, run, test and debug Python programs", "Use variables, operators, conditions, loops and functions", "Work with strings, lists and dictionaries", "Read and write files and handle errors", "Implement and compare basic search and sort algorithms", "Model data and behaviour with classes", "Plan, test and document a small software project"] : outcomes).map((o) => <li key={o}>{o}</li>)}</ul>
            <h3 className="h3 mt-5">Prerequisites</h3><p className="mt-1 text-sm">{course.prerequisites.length ? course.prerequisites.join("; ") : "None listed. Start from the first module."}</p>
            <h3 className="h3 mt-5">Practical requirements</h3><p className="mt-1 text-sm">{guided.length&&course.practical.startsWith("Practical work to be defined")?"Complete each lesson’s independent practice, document the result and compare it with the worked example.":course.practical}</p>
            <h3 className="h3 mt-5">Assessment structure</h3><p className="mt-1 text-sm">{guided.length?"Formative lesson checks and course revision assessments; independent practice is self-reviewed.":course.assessment}</p>
          </section>

          <section className="card"><h2 className="h3">Modules and lessons</h2>
            <ol className="mt-3 space-y-3">
              {course.modules.map((m, i) => {
                const mls = lessons.filter((l) => l.moduleNo === i + 1);
                const supplemental = guided.find(l=>l.module===i+1);
                return (
                  <li key={m} className="rounded-xl border border-ink-100 p-3">
                    <p className="font-semibold">Module {i + 1}: {course.hasContent ? PROG1_MODULES[i] ?? m : m}</p>
                    {mls.length ? (
                      <ul className="mt-2 space-y-1">{mls.map((l) => (<li key={l.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">{ownerId ? <Link className="underline" href={`/lessons/${l.id}`}>{l.title}</Link> : <span>{l.title}</span>}<span className="flex items-center gap-2"><Badge>{l.minutes} min</Badge>{ownerId && state.done[l.id] && <Badge tone="green">Completed</Badge>}{ownerId && <Badge>{MASTERY_LABEL[lessonMastery(state, l.id)]}</Badge>}</span></li>))}</ul>
                    ) : supplemental ? (<div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-sm">{ownerId ? <Link className="underline" href={`/academic/${supplemental.id}`}>{supplemental.title}</Link> : <span>{supplemental.title}</span>}<span className="flex flex-wrap gap-2"><Badge>{supplemental.minutes} min</Badge>{ownerId && state.academic[supplemental.id]?.best===supplemental.questions.length&&<Badge tone="green">Check passed</Badge>}<Badge tone={supplemental.deep?"green":"gold"}>{supplemental.deep?"Expanded teaching":"Guided summary"}</Badge></span></div>) : (<p className="mt-1 text-sm text-ink-500">Teaching content not yet available.</p>)}
                  </li>
                );
              })}
            </ol>
          </section>
        </div>

        <aside className="space-y-6">
          {course.hasContent && (
            <>
              {ownerId && <section className="card"><h2 className="h3">Progress</h2><p className="mt-2 font-serif text-3xl font-semibold">{p.percent}%</p><ProgressBar value={p.percent} /><p className="muted mt-1">{p.done} of {p.total} lessons completed</p></section>}
              <section className="card"><h2 className="h3">What is in this course</h2>
                <ul className="mt-2 space-y-1.5 text-sm">
                  <li>{ownerId ? <Link className="underline" href="/lessons">{lessons.length} lessons</Link> : <>{lessons.length} lessons</>}</li>
                  <li>{ownerId ? <Link className="underline" href="/coding-lab">{EXERCISES.length} coding exercises</Link> : <>{EXERCISES.length} coding exercises</>}</li>
                  <li>{ownerId ? <Link className="underline" href="/classwork">{CLASSWORK.length} classwork sets ({CLASSWORK.reduce((a, c) => a + classworkMarks(c), 0)} marks)</Link> : <>{CLASSWORK.length} classwork sets ({CLASSWORK.reduce((a, c) => a + classworkMarks(c), 0)} marks)</>}</li>
                  <li>{ownerId ? <Link className="underline" href="/assignments">{ASSIGNMENTS.filter((a) => a.courseId === "prog1").length} assignments</Link> : <>{ASSIGNMENTS.filter((a) => a.courseId === "prog1").length} assignments</>}</li>
                  <li>{ownerId ? <Link className="underline" href="/exams">{EXAMS.length} examinations</Link> : <>{EXAMS.length} examinations</>}</li>
                  <li>{ownerId ? <Link className="underline" href="/projects">Guided projects</Link> : <>Guided projects</>}</li>
                </ul>
              </section>
              <section className="card"><h2 className="h3">Completion criteria</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-sm"><li>Complete every lesson</li><li>Pass every coding exercise</li><li>Submit all assignments</li><li>Score at least 50% on the Full Mock Examination</li></ul></section>
            </>
          )}
          {lab&&<section className="card"><h2 className="h3">Coding practice</h2><p className="muted mt-2">{lab[2]}</p>{ownerId ? <Link href={lab[0]} className="btn btn-gold mt-3">Open {lab[1]}</Link> : <Link href={"/account?next=" + encodeURIComponent(lab[0])} className="btn btn-gold mt-3">Sign in to practise</Link>}</section>}
          {["dbms","web-db","adv-db"].includes(course.id)&&<section className="card"><h2 className="h3">Database practice</h2><p className="muted mt-2">Write real SQL queries against two sample datasets, with automated feedback.</p>{ownerId ? <Link href="/coding-lab/sql" className="btn btn-gold mt-3">Open SQL laboratory</Link> : <Link href={"/account?next=" + encodeURIComponent("/coding-lab/sql")} className="btn btn-gold mt-3">Sign in to practise SQL</Link>}</section>}
          {guided.length>0 && <section className="card"><h2 className="h3">Guided foundation lessons</h2>{ownerId && <><p className="mt-2 text-2xl font-semibold">{checksPassed}/{guided.length}</p><ProgressBar value={checksPassed/guided.length*100} label="Knowledge checks passed" /></>}<p className="muted mt-2">Expanded beginner teaching: {expandedLessons}/{guided.length} modules, every module taught in depth with worked examples and guided practice. Practical work is self-reviewed; full graded assessments are not yet available.</p>{ownerId ? <Link className="btn btn-gold mt-4" href={`/academic/${(guided.find(l=>state.academic[l.id]?.best!==l.questions.length)??guided[0]).id}`}>Continue learning</Link> : <Link className="btn btn-gold mt-4" href={"/account?next=" + encodeURIComponent(`/academic/${guided[0].id}`)}>Sign in to study {course.title}</Link>}</section>}
          {!course.hasContent && !guided.length && <section className="card border-dashed"><h2 className="h3">Status</h2><p className="mt-2 text-sm">This course is outlined but its lessons, classwork and assessments have not been written yet. Outline pages are shown so the whole programme is visible; a course is only counted as complete when it has real teaching content.</p></section>}
        </aside>
      </div>
    </div>
  );
}

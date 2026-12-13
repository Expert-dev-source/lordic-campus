"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { COURSES } from "@/data/courses";
import { academicLessons } from "@/data/academic-lessons";
import { PageHeader, Badge, Empty } from "@/components/ui";
import { uid, useStore, type SemesterCourse } from "@/lib/store";
import { generateSemesterPlan, typicalPreset } from "@/lib/semester";
import { isoDate } from "@/lib/planner";

export default function SemesterPage() {
  const { state, update } = useStore();
  const sem = state.semester;
  const [pick, setPick] = useState("");
  const [custom, setCustom] = useState({ code: "", title: "", credits: 2, lecturer: "", examDate: "" });
  const [notice, setNotice] = useState("");
  const teachable = useMemo(() => COURSES.filter((c) => c.hasContent || academicLessons(c.id).length), []);
  const totalUnits = sem.courses.reduce((n, c) => n + c.credits, 0);

  const setSem = (patch: Partial<typeof sem>) => update((s) => ({ ...s, semester: { ...s.semester, ...patch } }));
  const patchCourse = (id: string, patch: Partial<SemesterCourse>) =>
    update((s) => ({ ...s, semester: { ...s.semester, courses: s.semester.courses.map((c) => (c.id === id ? { ...c, ...patch } : c)) } }));
  const move = (id: string, dir: -1 | 1) =>
    update((s) => {
      const list = [...s.semester.courses];
      const i = list.findIndex((c) => c.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= list.length) return s;
      [list[i], list[j]] = [list[j], list[i]];
      return { ...s, semester: { ...s.semester, courses: list } };
    });

  return (
    <div className="space-y-5">
      <PageHeader title="My semester" subtitle="Map your real university courses to Campus subjects. Your codes, credit units and exam dates stay in your private workspace and cloud backup, never shared." />
      {notice && <p className="card border-emerald-200 bg-emerald-50 text-sm" role="status">{notice}</p>}

      <section className="card">
        <h2 className="h3">Semester details</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="sem-level">Level</label>
            <select id="sem-level" className="input" value={sem.level ?? ""} onChange={(e) => setSem({ level: e.target.value ? Number(e.target.value) : null })}>
              <option value="">Choose level</option>
              {[100, 200, 300, 400, 500].map((l) => <option key={l} value={l}>{l} level</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="sem-term">Semester</label>
            <select id="sem-term" className="input" value={sem.term ?? ""} onChange={(e) => setSem({ term: e.target.value ? (Number(e.target.value) as 1 | 2) : null })}>
              <option value="">Choose semester</option>
              <option value="1">First semester</option>
              <option value="2">Second semester</option>
            </select>
          </div>
          <div>
            <label className="label" htmlFor="sem-uni">University (optional)</label>
            <input id="sem-uni" className="input" value={sem.university} maxLength={160} onChange={(e) => setSem({ university: e.target.value })} placeholder="e.g. Adekunle Ajasin University" />
          </div>
        </div>
        {!sem.courses.length && (
          <div className="mt-4 rounded-xl border border-dashed border-ink-200 p-4">
            <p className="text-sm font-medium">Start from a typical 100 level first semester</p>
            <p className="muted mt-1">A typical Nigerian software engineering first semester, mapped to Campus subjects. This is a starting point, not an official list for any university. Edit every code, title and credit unit to match your own registration.</p>
            <button className="btn btn-gold mt-3" onClick={() => { update((s) => ({ ...s, semester: { ...typicalPreset(), university: s.semester.university } })); setNotice("Typical preset added. Edit codes, units and exam dates to match your registration."); }}>Use typical 100 level preset</button>
          </div>
        )}
      </section>

      <section className="card">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="h3">My courses ({sem.courses.length})</h2>
          <Badge tone="gold">{totalUnits} credit units total</Badge>
        </div>
        {!sem.courses.length ? (
          <div className="mt-3"><Empty title="No courses yet">Use the preset above, add Campus subjects below, or add a custom course with your own code.</Empty></div>
        ) : (
          <ul className="mt-3 space-y-3">
            {sem.courses.map((c, i) => (
              <li key={c.id} className="rounded-xl border border-ink-100 p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{c.code ? c.code + " · " : ""}{c.title}</span>
                  {c.campusId ? <Badge tone="blue">Campus subject</Badge> : <Badge>Custom course</Badge>}
                  <span className="ml-auto flex gap-1">
                    <button className="btn btn-sm" aria-label={`Move ${c.title} up`} disabled={i === 0} onClick={() => move(c.id, -1)}>↑</button>
                    <button className="btn btn-sm" aria-label={`Move ${c.title} down`} disabled={i === sem.courses.length - 1} onClick={() => move(c.id, 1)}>↓</button>
                    <button className="btn btn-sm" aria-label={`Remove ${c.title}`} onClick={() => patchCourseRemove(c.id)}>Remove</button>
                  </span>
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  <div><label className="label" htmlFor={`code-${c.id}`}>Course code</label><input id={`code-${c.id}`} className="input" value={c.code} maxLength={24} onChange={(e) => patchCourse(c.id, { code: e.target.value.toUpperCase() })} placeholder="CSC 101" /></div>
                  <div className="sm:col-span-2 lg:col-span-1"><label className="label" htmlFor={`title-${c.id}`}>Title</label><input id={`title-${c.id}`} className="input" value={c.title} maxLength={160} onChange={(e) => patchCourse(c.id, { title: e.target.value })} /></div>
                  <div><label className="label" htmlFor={`credits-${c.id}`}>Credit units</label><input id={`credits-${c.id}`} className="input" type="number" min={0} max={12} step={0.5} value={c.credits} onChange={(e) => patchCourse(c.id, { credits: Math.min(12, Math.max(0, Number(e.target.value) || 0)) })} /></div>
                  <div><label className="label" htmlFor={`lecturer-${c.id}`}>Lecturer (optional)</label><input id={`lecturer-${c.id}`} className="input" value={c.lecturer} maxLength={120} onChange={(e) => patchCourse(c.id, { lecturer: e.target.value })} /></div>
                  <div><label className="label" htmlFor={`exam-${c.id}`}>Exam date</label><input id={`exam-${c.id}`} className="input" type="date" value={c.examDate} onChange={(e) => patchCourse(c.id, { examDate: e.target.value })} /></div>
                </div>
                {c.campusId && <p className="mt-2 text-sm"><Link className="underline" href={"/courses/" + c.campusId}>Open syllabus</Link> · <Link className="underline" href={"/exams/practice/" + c.campusId}>Exam practice</Link></p>}
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className="card">
          <h2 className="h3">Add a Campus subject</h2>
          <form className="mt-3 space-y-3" onSubmit={(e) => {
            e.preventDefault();
            const course = teachable.find((c) => c.id === pick);
            if (!course || sem.courses.some((c) => c.campusId === course.id)) return;
            update((s) => ({ ...s, semester: { ...s.semester, courses: [...s.semester.courses, { id: uid("sem"), campusId: course.id, code: "", title: course.title, credits: 2, lecturer: "", examDate: "" }] } }));
            setPick(""); setNotice(course.title + " added. Set its code, units and exam date above.");
          }}>
            <div>
              <label className="label" htmlFor="pick-subject">Campus subject</label>
              <select id="pick-subject" className="input" value={pick} onChange={(e) => setPick(e.target.value)} required>
                <option value="">Choose a subject</option>
                {teachable.filter((c) => !sem.courses.some((x) => x.campusId === c.id)).map((c) => <option key={c.id} value={c.id}>Level {c.level} · {c.title}</option>)}
              </select>
            </div>
            <button className="btn btn-primary" type="submit">Add subject</button>
          </form>
        </section>

        <section className="card">
          <h2 className="h3">Add a custom course</h2>
          <p className="muted mt-1">For courses Campus does not teach yet. It still counts in your planner and exam countdown.</p>
          <form className="mt-3 space-y-3" onSubmit={(e) => {
            e.preventDefault();
            if (!custom.title.trim()) return;
            update((s) => ({ ...s, semester: { ...s.semester, courses: [...s.semester.courses, { id: uid("sem"), campusId: null, code: custom.code.trim().toUpperCase(), title: custom.title.trim(), credits: custom.credits, lecturer: custom.lecturer.trim(), examDate: custom.examDate }] } }));
            setCustom({ code: "", title: "", credits: 2, lecturer: "", examDate: "" });
            setNotice("Custom course added.");
          }}>
            <div className="grid gap-3 sm:grid-cols-2">
              <div><label className="label" htmlFor="custom-code">Course code</label><input id="custom-code" className="input" value={custom.code} maxLength={24} onChange={(e) => setCustom({ ...custom, code: e.target.value })} placeholder="ENT 101" /></div>
              <div><label className="label" htmlFor="custom-title">Title</label><input id="custom-title" className="input" value={custom.title} maxLength={160} required onChange={(e) => setCustom({ ...custom, title: e.target.value })} placeholder="Entrepreneurship" /></div>
              <div><label className="label" htmlFor="custom-credits">Credit units</label><input id="custom-credits" className="input" type="number" min={0} max={12} step={0.5} value={custom.credits} onChange={(e) => setCustom({ ...custom, credits: Math.min(12, Math.max(0, Number(e.target.value) || 0)) })} /></div>
              <div><label className="label" htmlFor="custom-exam">Exam date</label><input id="custom-exam" className="input" type="date" value={custom.examDate} onChange={(e) => setCustom({ ...custom, examDate: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label" htmlFor="custom-lecturer">Lecturer (optional)</label><input id="custom-lecturer" className="input" value={custom.lecturer} maxLength={120} onChange={(e) => setCustom({ ...custom, lecturer: e.target.value })} /></div>
            </div>
            <button className="btn btn-primary" type="submit">Add custom course</button>
          </form>
        </section>
      </div>

      {!!sem.courses.length && (
        <section className="card flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="h3">Build my study plan</h2>
            <p className="muted mt-1">Weekly sessions weighted by credit units, coverage and exam dates, plus revision blocks and timed mocks before each exam. Existing planner sessions are kept.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="btn btn-gold" onClick={() => {
              let added = 0;
              update((s) => { const items = generateSemesterPlan(s, isoDate(new Date()), 7); added = items.length; return { ...s, plan: [...s.plan, ...items] }; });
              setNotice(added ? added + " sessions added to your planner." : "Your planner already has these sessions.");
            }}>Generate this week</button>
            <Link href="/schedule" className="btn">Open planner</Link>
            <Link href="/dashboard" className="btn">Dashboard</Link>
          </div>
        </section>
      )}
    </div>
  );

  function patchCourseRemove(id: string) {
    update((s) => ({ ...s, semester: { ...s.semester, courses: s.semester.courses.filter((c) => c.id !== id) } }));
  }
}

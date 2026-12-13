"use client";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { COURSE_BY_ID } from "@/data/courses";
import { examItemsFor, mockFor, type ExamItem } from "@/data/exam-practice";
import { PageHeader, Badge, ProgressBar } from "@/components/ui";

type Saved = {
  choices: Record<string, number>;
  texts: Record<string, string>;
  revealed: Record<string, boolean>;
  selfMarks: Record<string, number>;
  checked: Record<string, number[]>;
  mockDeadline: number | null;
  mockSubmitted: boolean;
};
const EMPTY: Saved = { choices: {}, texts: {}, revealed: {}, selfMarks: {}, checked: {}, mockDeadline: null, mockSubmitted: false };
const KIND_LABEL = { mcq: "Multiple choice", written: "Written answer", worked: "Worked problem" } as const;

export default function ExamPracticePage() {
  const { courseId } = useParams<{ courseId: string }>();
  const course = COURSE_BY_ID[courseId];
  const items = useMemo(() => examItemsFor(courseId), [courseId]);
  const mock = useMemo(() => mockFor(courseId), [courseId]);
  const [mode, setMode] = useState<"practice" | "mock">("practice");
  const [kind, setKind] = useState<"all" | ExamItem["kind"]>("all");
  const [saved, setSaved] = useState<Saved>(EMPTY);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    try {
      const raw = localStorage.getItem(`campus-exam-practice-${courseId}`);
      if (raw) setSaved({ ...EMPTY, ...JSON.parse(raw) });
    } catch { /* fresh start */ }
  }, [courseId]);
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!course || !items.length) notFound();

  const update = (patch: Partial<Saved>) => {
    setSaved((prev) => {
      const next = { ...prev, ...patch };
      try { localStorage.setItem(`campus-exam-practice-${courseId}`, JSON.stringify(next)); } catch { /* storage full */ }
      return next;
    });
  };

  const shown = mode === "mock" ? mock.items : items.filter((i) => kind === "all" || i.kind === kind);
  const mockLive = mode === "mock" && saved.mockDeadline !== null && !saved.mockSubmitted;
  const secondsLeft = saved.mockDeadline ? Math.max(0, Math.floor((saved.mockDeadline - now) / 1000)) : mock.durationMin * 60;
  const expired = mockLive && secondsLeft === 0;

  const attempted = (i: ExamItem) => i.kind === "mcq" ? saved.choices[i.id] !== undefined : (saved.texts[i.id] ?? "").trim().length >= 10;
  const isRevealed = (i: ExamItem) => mode === "mock" ? saved.mockSubmitted || expired : !!saved.revealed[i.id];
  const earned = (i: ExamItem): number | null => {
    if (!isRevealed(i)) return null;
    if (i.kind === "mcq") return saved.choices[i.id] === i.answer ? i.marks : 0;
    return saved.selfMarks[i.id] ?? null;
  };

  const scored = shown.map((i) => ({ i, e: earned(i) })).filter((x) => x.e !== null);
  const totalEarned = scored.reduce((s, x) => s + (x.e ?? 0), 0);
  const totalPossible = scored.reduce((s, x) => s + x.i.marks, 0);
  const byTopic = new Map<string, { e: number; p: number; lessonId?: string }>();
  for (const { i, e } of scored) {
    const t = byTopic.get(i.topic) ?? { e: 0, p: 0, lessonId: i.lessonId };
    t.e += e ?? 0; t.p += i.marks; byTopic.set(i.topic, t);
  }
  const weak = [...byTopic.entries()].filter(([, t]) => t.p > 0 && t.e / t.p < 0.5);

  return (
    <div>
      <p className="mb-2 text-sm"><Link className="underline" href="/exams">Examination Centre</Link> / <Link className="underline" href={`/courses/${course.id}`}>{course.title}</Link></p>
      <PageHeader title={`${course.title} exam practice`} subtitle={`${items.length} original practice questions written for Lordic Campus, not official university past questions. Attempt first, then reveal the model answer and mark yourself honestly against the marking points.`} />

      <div className="mb-4 flex flex-wrap gap-2" role="tablist" aria-label="Practice mode">
        <button role="tab" aria-selected={mode === "practice"} className={`tab ${mode === "practice" ? "tab-active" : ""}`} onClick={() => setMode("practice")}>Practice set ({items.length})</button>
        <button role="tab" aria-selected={mode === "mock"} className={`tab ${mode === "mock" ? "tab-active" : ""}`} onClick={() => setMode("mock")}>Timed mock ({mock.items.length} questions, {mock.totalMarks} marks, {mock.durationMin} min)</button>
      </div>

      {mode === "practice" && (
        <div className="mb-4 flex flex-wrap gap-2" aria-label="Filter by question type">
          {(["all", "mcq", "written", "worked"] as const).map((k) => (
            <button key={k} aria-pressed={kind === k} className={`tab ${kind === k ? "tab-active" : ""}`} onClick={() => setKind(k)}>
              {k === "all" ? "All types" : KIND_LABEL[k]} ({k === "all" ? items.length : items.filter((i) => i.kind === k).length})
            </button>
          ))}
        </div>
      )}

      {mode === "mock" && (
        <section className="card mb-6" aria-live="polite">
          {!saved.mockDeadline && !saved.mockSubmitted && (
            <><p className="muted">Closed book. Model answers stay hidden until you submit or time runs out. Self-mark written and worked answers afterwards.</p>
            <button className="btn btn-primary mt-3" onClick={() => update({ mockDeadline: Date.now() + mock.durationMin * 60000, mockSubmitted: false })}>Start timed mock</button></>
          )}
          {mockLive && !expired && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold">Time left: {Math.floor(secondsLeft / 60)}:{String(secondsLeft % 60).padStart(2, "0")}</p>
              <button className="btn btn-gold" onClick={() => update({ mockSubmitted: true })}>Submit mock</button>
            </div>
          )}
          {(saved.mockSubmitted || expired) && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-semibold">{expired && !saved.mockSubmitted ? "Time up. " : ""}Mock submitted. Reveal is open below, mark yourself honestly.</p>
              <button className="btn" onClick={() => update({ mockDeadline: null, mockSubmitted: false })}>Reset mock</button>
            </div>
          )}
        </section>
      )}

      {scored.length > 0 && (
        <section className="card mb-6" aria-label="Score summary">
          <h2 className="h3">Score so far: {totalEarned} / {totalPossible} marks ({totalPossible ? Math.round((totalEarned / totalPossible) * 100) : 0}%)</h2>
          <ProgressBar value={totalPossible ? (totalEarned / totalPossible) * 100 : 0} label="Exam practice score" />
          <ul className="mt-3 space-y-1 text-sm">
            {[...byTopic.entries()].map(([topic, t]) => (
              <li key={topic} className="flex flex-wrap justify-between gap-2"><span>{topic}</span><span>{t.e}/{t.p}</span></li>
            ))}
          </ul>
          {weak.length > 0 && (
            <p className="mt-3 text-sm">Weak topics to revisit: {weak.map(([topic, t], idx) => (
              <span key={topic}>{idx > 0 && ", "}<Link className="underline" href={t.lessonId ? (t.lessonId.startsWith("prog1") ? `/lessons/${t.lessonId}` : `/academic/${t.lessonId}`) : `/courses/${course.id}`}>{topic}</Link></span>
            ))}</p>
          )}
        </section>
      )}

      <div className="space-y-4">
        {shown.map((item, idx) => {
          const revealed = isRevealed(item);
          const e = earned(item);
          return (
            <section key={item.id} className="card">
              <div className="flex flex-wrap gap-2"><Badge tone="gold">{KIND_LABEL[item.kind]}</Badge><Badge>{item.topic}</Badge><Badge>{item.marks} mark{item.marks > 1 ? "s" : ""}</Badge></div>
              <h2 className="mt-3 font-semibold whitespace-pre-wrap">{idx + 1}. {item.prompt}</h2>
              {item.kind === "mcq" ? (
                <fieldset className="mt-3 space-y-2">
                  <legend className="sr-only">Choose one answer</legend>
                  {item.options!.map((opt, oi) => (
                    <label key={oi} className={`flex cursor-pointer items-start gap-2 rounded-lg border p-3 text-sm ${revealed && oi === item.answer ? "border-emerald-300 bg-emerald-50" : revealed && saved.choices[item.id] === oi ? "border-red-300 bg-red-50" : "border-ink-100"}`}>
                      <input type="radio" name={item.id} className="mt-0.5" checked={saved.choices[item.id] === oi} disabled={revealed}
                        onChange={() => update({ choices: { ...saved.choices, [item.id]: oi } })} />
                      <span>{opt}</span>
                    </label>
                  ))}
                </fieldset>
              ) : (
                <label className="mt-3 block text-sm">
                  <span className="label">Your answer (write it before revealing)</span>
                  <textarea className="input mt-1 min-h-28" value={saved.texts[item.id] ?? ""} disabled={revealed}
                    placeholder="Write your full answer or working here..."
                    onChange={(ev) => update({ texts: { ...saved.texts, [item.id]: ev.target.value } })} />
                </label>
              )}
              {mode === "practice" && !revealed && (
                <button className="btn btn-primary mt-3" disabled={!attempted(item)}
                  onClick={() => update({ revealed: { ...saved.revealed, [item.id]: true } })}>
                  {attempted(item) ? "Reveal model answer" : "Attempt the question first"}
                </button>
              )}
              {revealed && (
                <div className="mt-4 rounded-xl bg-ink-50 p-4 text-sm">
                  <p className="font-semibold">Model answer{e !== null ? ` · You scored ${e}/${item.marks}` : ""}</p>
                  <p className="mt-2 whitespace-pre-wrap">{item.modelAnswer}</p>
                  <p className="mt-3 font-semibold">Marking points</p>
                  <ul className="mt-1 space-y-1">
                    {item.markingPoints.map((point, pi) => (
                      <li key={pi}>
                        <label className="flex cursor-pointer items-start gap-2">
                          <input type="checkbox" className="mt-0.5"
                            checked={(saved.checked[item.id] ?? []).includes(pi)}
                            onChange={(ev) => {
                              const cur = saved.checked[item.id] ?? [];
                              update({ checked: { ...saved.checked, [item.id]: ev.target.checked ? [...cur, pi] : cur.filter((x) => x !== pi) } });
                            }} />
                          <span>{point}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                  {item.kind !== "mcq" && (
                    <label className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="font-semibold">Marks you honestly earned (0 to {item.marks}):</span>
                      <input type="number" min={0} max={item.marks} step={0.5} className="input w-24"
                        value={saved.selfMarks[item.id] ?? ""}
                        onChange={(ev) => {
                          const v = Math.max(0, Math.min(item.marks, Number(ev.target.value) || 0));
                          update({ selfMarks: { ...saved.selfMarks, [item.id]: v } });
                        }} />
                    </label>
                  )}
                  {item.lessonId && <p className="mt-3"><Link className="underline" href={item.lessonId.startsWith("prog1") ? `/lessons/${item.lessonId}` : `/academic/${item.lessonId}`}>Revisit the lesson on {item.topic}</Link></p>}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

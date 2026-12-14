import type { WebProject } from "./ide-project";
export type Note = { id: string; title: string; body: string; courseId?: string; lessonId?: string; at: number };
export type Bookmark = { id: string; kind: "lesson" | "code" | "formula"; ref: string; label: string; body?: string };
export type ExState = { attempts: number; passed: boolean; bestPassed: number; total: number; code: string; hintsUsed: number; history: { at: number; passed: number; total: number }[] };
export type CwState = { score: number; max: number; at: number; attempts: number; answers: Record<string, string> };
export type AsSub = { at: number; code?: string; text?: string; auto: Record<string, number>; self: Record<string, number>; total: number };
export type ExamAttempt = {
  id: string; examId: string; at: number; durationSec: number; score: number; max: number; percent: number; passed: boolean;
  byTopic: Record<string, { score: number; max: number }>; byLesson: Record<string, { score: number; max: number }>;
  results: { id: string; correct: boolean; marksAwarded: number; marks: number; topic: string; lessonId: string; prompt: string; code?: string; submitted: string; correctAnswer: string; explanation: string }[];
};
export type Mistake = { id: string; kind: "check" | "exam" | "classwork" | "exercise"; question: string; code?: string; submitted: string; correct?: string; explanation?: string; lessonId?: string; at: number; resolved: boolean };
export type PlanItem = { id: string; title: string; subject: string; minutes: number; date: string; done: boolean; missed?: boolean; link?: string; source?: "semester"; courseRef?: string; kind?: "study" | "revision" | "mock" };
export type SemesterCourse = { id: string; campusId: string | null; code: string; title: string; credits: number; lecturer: string; examDate: string };
export type Semester = { level: number | null; term: 1 | 2 | null; university: string; courses: SemesterCourse[] };
export const EMPTY_SEMESTER: Semester = { level: null, term: null, university: "", courses: [] };
const cleanText = (v: unknown, max: number) => typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";
export function sanitizeSemester(raw: unknown): Semester {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return EMPTY_SEMESTER;
  const r = raw as Partial<Semester>;
  const seen = new Set<string>();
  const courses = Array.isArray(r.courses) ? r.courses.slice(0, 30).flatMap((x) => {
    if (!x || typeof x !== "object") return [];
    const c = x as Partial<SemesterCourse>;
    const id = cleanText(c.id, 80), title = cleanText(c.title, 160);
    if (!id || !title || seen.has(id)) return [];
    seen.add(id);
    const examDate = typeof c.examDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(c.examDate) && Number.isFinite(Date.parse(c.examDate + "T12:00:00Z")) ? c.examDate : "";
    return [{ id, campusId: cleanText(c.campusId, 80) || null, code: cleanText(c.code, 24).toUpperCase(), title, credits: Math.min(12, Math.max(0, Number.isFinite(c.credits) ? Math.round((c.credits as number) * 2) / 2 : 0)), lecturer: cleanText(c.lecturer, 120), examDate }];
  }) : [];
  return { level: [100,200,300,400,500].includes(r.level as number) ? r.level as number : null, term: r.term === 1 || r.term === 2 ? r.term : null, university: cleanText(r.university, 160), courses };
}
export type Report = { id: string; at: number; where: string; text: string };

export type EngineeringProgress = { passed: boolean; best: number; evidence: string; reviewed: boolean; at: number };

export type JsProgress = { code: string; attempts: number; best: number; passed: boolean };

export type FrontendProgress = { html:string; css:string; reviewed:boolean; at:number };
export type WorkshopProgress = { passed:boolean; evidence:string };
export type State = {
  ide: Record<string,WebProject>;
  workshop: Record<string, WorkshopProgress>;
  frontend: Record<string, FrontendProgress>;
  javascript: Record<string, JsProgress>;
  expert: Record<string, JsProgress>;
  sql: Record<string, JsProgress>;
  engineering: Record<string, EngineeringProgress>;
  academic: Record<string, { best: number; attempts: number; evidence: string }>;
  version: 1;
  profile: { name: string; dailyMinutes: number; institution: string };
  opened: Record<string, number>;
  done: Record<string, number>;
  checks: Record<string, { correct: number; total: number; at: number }>;
  notes: Note[];
  bookmarks: Bookmark[];
  exercises: Record<string, ExState>;
  classwork: Record<string, CwState>;
  assignments: Record<string, { submissions: AsSub[] }>;
  exams: ExamAttempt[];
  mistakes: Mistake[];
  cards: Record<string, { box: number; due: number; seen: number }>;
  plan: PlanItem[];
  projects: Record<string, Record<string, boolean>>;
  reports: Report[];
  enrolled: Record<string, boolean>;
  semester: Semester;
};

export const DEFAULT_STATE: State = {
  version: 1,
  ide: {},
  engineering: {},
  academic: {},
  javascript: {},
  expert: {},
  sql: {},
  frontend: {},
  workshop: {},
  profile: { name: "", dailyMinutes: 60, institution: "" },
  opened: {}, done: {}, checks: {}, notes: [], bookmarks: [], exercises: {}, classwork: {}, assignments: {}, exams: [], mistakes: [], cards: {}, plan: [], projects: {}, reports: [], enrolled: { prog1: true }, semester: EMPTY_SEMESTER,
};

export function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function merge(raw: unknown): State {
  if (!raw || typeof raw !== "object") return DEFAULT_STATE;
  const r = raw as Partial<State>;
  return { ...DEFAULT_STATE, ...r, profile: { ...DEFAULT_STATE.profile, ...(r.profile ?? {}) }, engineering: r.engineering && typeof r.engineering === "object" && !Array.isArray(r.engineering) ? r.engineering : {}, javascript: r.javascript && typeof r.javascript === "object" && !Array.isArray(r.javascript) ? r.javascript : {}, expert: r.expert && typeof r.expert === "object" && !Array.isArray(r.expert) ? r.expert : {}, academic: r.academic && typeof r.academic === "object" && !Array.isArray(r.academic) ? r.academic : {}, sql: r.sql && typeof r.sql === "object" && !Array.isArray(r.sql) ? r.sql : {}, frontend: r.frontend && typeof r.frontend === "object" && !Array.isArray(r.frontend) ? r.frontend : {}, workshop: r.workshop && typeof r.workshop === "object" && !Array.isArray(r.workshop) ? r.workshop : {}, ide: r.ide && typeof r.ide === "object" && !Array.isArray(r.ide) ? r.ide : {}, semester: sanitizeSemester(r.semester), version: 1 };
}

// ---------- action helpers (pure state transformers) ----------
export const actions = {
  openLesson: (id: string) => (s: State): State => (s.opened[id] ? s : { ...s, opened: { ...s.opened, [id]: Date.now() } }),
  completeLesson: (id: string) => (s: State): State => ({ ...s, done: { ...s.done, [id]: s.done[id] ?? Date.now() } }),
  recordCheck: (id: string, correct: number, total: number) => (s: State): State => ({ ...s, checks: { ...s.checks, [id]: { correct, total, at: Date.now() } } }),
  addMistake: (m: Omit<Mistake, "id" | "at" | "resolved">) => (s: State): State => {
    const dup = s.mistakes.find((x) => !x.resolved && x.question === m.question && x.submitted === m.submitted);
    if (dup) return s;
    return { ...s, mistakes: [{ ...m, id: uid("m"), at: Date.now(), resolved: false }, ...s.mistakes] };
  },
  resolveMistake: (id: string) => (s: State): State => ({ ...s, mistakes: s.mistakes.map((m) => (m.id === id ? { ...m, resolved: true } : m)) }),
  saveNote: (n: Note) => (s: State): State => ({ ...s, notes: s.notes.some((x) => x.id === n.id) ? s.notes.map((x) => (x.id === n.id ? n : x)) : [n, ...s.notes] }),
  deleteNote: (id: string) => (s: State): State => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }),
  toggleBookmark: (b: Bookmark) => (s: State): State => ({ ...s, bookmarks: s.bookmarks.some((x) => x.id === b.id) ? s.bookmarks.filter((x) => x.id !== b.id) : [b, ...s.bookmarks] }),
  recordExercise: (id: string, code: string, passed: number, total: number, hintsUsed?: number) => (s: State): State => {
    const prev = s.exercises[id];
    const ok = total > 0 && passed === total;
    return {
      ...s,
      exercises: {
        ...s.exercises,
        [id]: {
          attempts: (prev?.attempts ?? 0) + 1,
          passed: ok || !!prev?.passed,
          bestPassed: Math.max(prev?.bestPassed ?? 0, passed),
          total,
          code,
          hintsUsed: Math.max(prev?.hintsUsed ?? 0, hintsUsed ?? 0),
          history: [...(prev?.history ?? []).slice(-19), { at: Date.now(), passed, total }],
        },
      },
    };
  },
  saveExerciseDraft: (id: string, code: string, hintsUsed: number) => (s: State): State => {
    const prev = s.exercises[id];
    return { ...s, exercises: { ...s.exercises, [id]: { attempts: prev?.attempts ?? 0, passed: prev?.passed ?? false, bestPassed: prev?.bestPassed ?? 0, total: prev?.total ?? 0, code, hintsUsed: Math.max(prev?.hintsUsed ?? 0, hintsUsed), history: prev?.history ?? [] } } };
  },
  recordClasswork: (id: string, score: number, max: number, answers: Record<string, string>) => (s: State): State => {
    const prev = s.classwork[id];
    return { ...s, classwork: { ...s.classwork, [id]: { score, max, at: Date.now(), attempts: (prev?.attempts ?? 0) + 1, answers } } };
  },
  recordAssignment: (id: string, sub: AsSub) => (s: State): State => ({ ...s, assignments: { ...s.assignments, [id]: { submissions: [...(s.assignments[id]?.submissions ?? []), sub] } } }),
  recordExam: (a: ExamAttempt) => (s: State): State => ({ ...s, exams: [a, ...s.exams] }),
  rateCard: (id: string, rating: 0 | 1 | 2 | 3) => (s: State): State => {
    const prev = s.cards[id] ?? { box: 0, due: 0, seen: 0 };
    const box = rating === 0 ? 0 : Math.min(5, prev.box + (rating === 1 ? 0 : rating === 2 ? 1 : 2));
    const days = rating===0?0:rating===1?1/24:[0, 1, 2, 4, 8, 16][box];
    return { ...s, cards: { ...s.cards, [id]: { box, due: Date.now() + days * 86400000, seen: prev.seen + 1 } } };
  },
  toggleProjectStep: (pid: string, step: string) => (s: State): State => {
    const cur = s.projects[pid] ?? {};
    return { ...s, projects: { ...s.projects, [pid]: { ...cur, [step]: !cur[step] } } };
  },
};

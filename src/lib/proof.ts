import { ACADEMIC_LESSONS } from "@/data/academic-lessons";
import { COURSES } from "@/data/courses";
import { LESSONS } from "@/data/lessons";
import { PROJECTS } from "@/data/projects";
import type { State } from "./state";

export const PROOF_HONESTY = "Lordic Campus completion record. Self-paced and browser-scored, not accredited, not independently graded, not a degree and not a job guarantee. Verification proves this record was issued by Campus and has not been altered since issue; the underlying progress is student workspace evidence.";

export type SubjectProof = { courseId: string; title: string; passed: number; total: number; complete: boolean; remaining: string[] };
export function subjectProof(state: State, courseId: string): SubjectProof {
  const course = COURSES.find((c) => c.id === courseId);
  const title = course?.title ?? courseId;
  if (courseId === "prog1") {
    const remaining = LESSONS.filter((l) => (state.checks[l.id]?.correct ?? 0) < (state.checks[l.id]?.total ?? 1) || !state.done[l.id]).map((l) => l.title);
    return { courseId, title, passed: LESSONS.length - remaining.length, total: LESSONS.length, complete: remaining.length === 0, remaining };
  }
  const lessons = ACADEMIC_LESSONS.filter((l) => l.courseId === courseId);
  const remaining = lessons.filter((l) => (state.academic[l.id]?.best ?? 0) < l.questions.length).map((l) => l.title);
  return { courseId, title, passed: lessons.length - remaining.length, total: lessons.length, complete: lessons.length > 0 && remaining.length === 0, remaining };
}
export function allSubjectProofs(state: State): SubjectProof[] {
  const ids = [...new Set(ACADEMIC_LESSONS.map((l) => l.courseId)), "prog1"];
  return ids.map((id) => subjectProof(state, id)).sort((a, b) => a.title.localeCompare(b.title));
}
export const HERO_STAGES: { id: string; title: string; courseIds: string[] }[] = [
  { id: "stage-0", title: "Stage 0 · First win", courseIds: ["beginner-onramp", "prog1"] },
  { id: "stage-1", title: "Stage 1 · Think like a programmer", courseIds: ["problem-solving", "data-structures", "algorithms"] },
  { id: "stage-2", title: "Stage 2 · Build websites", courseIds: ["html", "css", "javascript", "tailwind", "react", "website-building"] },
  { id: "stage-3", title: "Stage 3 · Build games", courseIds: ["game-development"] },
  { id: "stage-4", title: "Stage 4 · Build servers and APIs", courseIds: ["backend-apis", "databases-expert", "git-github", "cybersecurity-advanced"] },
  { id: "stage-5", title: "Stage 5 · Build a SaaS", courseIds: ["saas-building"] },
  { id: "stage-6", title: "Stage 6 · Build MCP and company servers", courseIds: ["mcp-server", "company-server-devops"] },
  { id: "stage-7", title: "Stage 7 · Scale and design", courseIds: ["system-design", "sw-architecture"] },
  { id: "stage-8", title: "Stage 8 · Mobile and portfolio", courseIds: ["mobile-apps"] },
];
export function stageProof(state: State, stageId: string) {
  const stage = HERO_STAGES.find((s) => s.id === stageId);
  if (!stage) return null;
  const subjects = stage.courseIds.map((id) => subjectProof(state, id));
  return { ...stage, subjects, complete: subjects.every((s) => s.complete), passed: subjects.filter((s) => s.complete).length, total: subjects.length };
}
export function portfolioSummary(state: State) {
  const subjects = allSubjectProofs(state).filter((s) => s.complete).map((s) => ({ title: s.title, lessons: s.total }));
  const projects = PROJECTS.map((p) => ({ title: p.title, done: p.milestones.filter((m) => state.projects[p.id]?.[m]).length, total: p.milestones.length })).filter((p) => p.done > 0);
  const ideProjects = Object.values(state.ide).map((p) => p.name).filter(Boolean).slice(0, 20);
  const labs = {
    python: Object.values(state.exercises).filter((x) => x.passed).length,
    javascript: Object.values(state.javascript).filter((x) => x.passed).length,
    sql: Object.values(state.sql).filter((x) => x.passed).length,
    expert: Object.values(state.expert).filter((x) => x.passed).length,
  };
  const bestExams = [...state.exams].sort((a, b) => b.percent - a.percent).slice(0, 10).map((e) => ({ examId: e.examId, percent: Math.round(e.percent), at: e.at }));
  return { subjects, projects, ideProjects, labs, bestExams };
}

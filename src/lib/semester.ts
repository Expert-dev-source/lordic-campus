import { academicLessons } from "@/data/academic-lessons";
import { COURSE_BY_ID } from "@/data/courses";
import { examItemsFor } from "@/data/exam-practice";
import { LESSONS } from "@/data/lessons";
import { addDays } from "./planner";
import { uid, type PlanItem, type Semester, type SemesterCourse, type State } from "./state";

export type ExamSaved = {
  choices?: Record<string, number>;
  texts?: Record<string, string>;
  revealed?: Record<string, boolean>;
  selfMarks?: Record<string, number>;
};

export const TYPICAL_100_FIRST: Omit<SemesterCourse, "id" | "lecturer" | "examDate">[] = [
  { campusId: "intro-computing", code: "CSC 101", title: "Introduction to Computing Sciences", credits: 2 },
  { campusId: "problem-solving", code: "CSC 103", title: "Problem Solving", credits: 2 },
  { campusId: "prog1", code: "CSC 105", title: "Computer Programming I", credits: 3 },
  { campusId: "elementary-maths", code: "MTH 101", title: "Elementary Mathematics", credits: 3 },
  { campusId: "calculus", code: "MTH 103", title: "Calculus", credits: 3 },
  { campusId: "general-physics", code: "PHY 101", title: "General Physics", credits: 3 },
  { campusId: "communication-gs", code: "GST 101", title: "Communication and General Studies", credits: 2 },
];

export function typicalPreset(): Semester {
  return {
    level: 100,
    term: 1,
    university: "",
    courses: TYPICAL_100_FIRST.map((c) => ({ ...c, id: uid("sem"), lecturer: "", examDate: "" })),
  };
}

export function daysToExam(course: SemesterCourse, today: string): number | null {
  if (!course.examDate) return null;
  return Math.round((Date.parse(course.examDate + "T12:00:00Z") - Date.parse(today + "T12:00:00Z")) / 86400000);
}

export type CourseCoverage = {
  total: number;
  done: number;
  percent: number;
  nextTitle: string | null;
  nextHref: string | null;
};

export function courseCoverage(state: State, course: SemesterCourse): CourseCoverage {
  if (!course.campusId) return { total: 0, done: 0, percent: 0, nextTitle: null, nextHref: null };
  if (course.campusId === "prog1") {
    const done = LESSONS.filter((l) => state.done[l.id]).length;
    const next = LESSONS.find((l) => !state.done[l.id]);
    return { total: LESSONS.length, done, percent: LESSONS.length ? Math.round((done / LESSONS.length) * 100) : 0, nextTitle: next?.title ?? null, nextHref: next ? "/lessons/" + next.id : null };
  }
  const lessons = academicLessons(course.campusId);
  const passed = (id: string, total: number) => (state.academic[id]?.best ?? 0) >= total;
  const done = lessons.filter((l) => passed(l.id, l.questions.length)).length;
  const next = lessons.find((l) => !passed(l.id, l.questions.length));
  return { total: lessons.length, done, percent: lessons.length ? Math.round((done / lessons.length) * 100) : 0, nextTitle: next?.title ?? null, nextHref: next ? "/academic/" + next.id : null };
}

export type ExamSummary = { earned: number; possible: number; percent: number | null; attempted: number; weakTopics: { topic: string; href: string }[] };

export function examSummary(course: SemesterCourse, saved: ExamSaved | undefined): ExamSummary {
  if (!course.campusId || !saved) return { earned: 0, possible: 0, percent: null, attempted: 0, weakTopics: [] };
  let earned = 0, possible = 0, attempted = 0;
  const byTopic = new Map<string, { e: number; p: number; lessonId?: string }>();
  for (const item of examItemsFor(course.campusId)) {
    const revealed = !!saved.revealed?.[item.id];
    const tried = item.kind === "mcq" ? saved.choices?.[item.id] !== undefined : (saved.texts?.[item.id] ?? "").trim().length >= 10;
    if (tried) attempted += 1;
    if (!revealed) continue;
    const score = item.kind === "mcq" ? (saved.choices?.[item.id] === item.answer ? item.marks : 0) : saved.selfMarks?.[item.id];
    if (score === undefined) continue;
    earned += Math.min(item.marks, Math.max(0, score));
    possible += item.marks;
    const t = byTopic.get(item.topic) ?? { e: 0, p: 0, lessonId: item.lessonId };
    t.e += Math.min(item.marks, Math.max(0, score)); t.p += item.marks;
    byTopic.set(item.topic, t);
  }
  const weakTopics = [...byTopic.entries()]
    .filter(([, t]) => t.p > 0 && t.e / t.p < 0.5)
    .map(([topic, t]) => ({ topic, href: t.lessonId ? (t.lessonId.startsWith("prog1") ? "/lessons/" + t.lessonId : "/academic/" + t.lessonId) : "/courses/" + course.campusId }));
  return { earned, possible, percent: possible ? Math.round((earned / possible) * 100) : null, attempted, weakTopics };
}

export function studyPriority(state: State, course: SemesterCourse, today: string, exam?: ExamSummary): number {
  const coverage = courseCoverage(state, course);
  const days = daysToExam(course, today);
  const examWeight = days === null ? 0 : days < 0 ? 0 : Math.max(0, 60 - days) * 1.5;
  const weakWeight = exam?.percent === null || exam === undefined ? 10 : Math.max(0, 70 - exam.percent) * 0.6;
  return course.credits * 10 + (100 - coverage.percent) * 0.8 + examWeight + weakWeight + (exam?.weakTopics.length ?? 0) * 8;
}

export function rankedCourses(state: State, today: string, exams: Record<string, ExamSaved> = {}) {
  return [...state.semester.courses]
    .map((course) => ({ course, coverage: courseCoverage(state, course), exam: examSummary(course, course.campusId ? exams[course.campusId] : undefined), days: daysToExam(course, today), score: 0 }))
    .map((x) => ({ ...x, score: studyPriority(state, x.course, today, x.exam) }))
    .sort((a, b) => b.score - a.score);
}

export function generateSemesterPlan(state: State, today: string, days = 7): PlanItem[] {
  const courses = state.semester.courses;
  if (!courses.length) return [];
  const budget = Math.max(10, Math.min(600, state.profile.dailyMinutes));
  const ranked = rankedCourses(state, today);
  const existing = new Set(state.plan.filter((p) => p.source === "semester" && !p.done).map((p) => p.date + "|" + p.title));
  const items: PlanItem[] = [];
  const push = (item: Omit<PlanItem, "id" | "done" | "source">) => {
    const key = item.date + "|" + item.title;
    if (existing.has(key) || items.some((p) => p.date + "|" + p.title === key)) return;
    existing.add(key);
    items.push({ ...item, id: uid("p"), done: false, source: "semester" });
  };

  for (let offset = 0; offset < days; offset++) {
    const date = addDays(today, offset);
    let used = state.plan.filter((p) => p.date === date && !p.done).reduce((n, p) => n + p.minutes, 0)
      + items.filter((p) => p.date === date).reduce((n, p) => n + p.minutes, 0);
    // Rotate by rank so heavy courses appear most often, every course appears.
    const order = [...ranked].sort((a, b) => (b.score / (1 + ((offset + ranked.indexOf(b)) % Math.max(1, ranked.length)))) - (a.score / (1 + ((offset + ranked.indexOf(a)) % Math.max(1, ranked.length)))));
    for (const { course, coverage, days: examIn } of order) {
      if (used >= budget) break;
      const urgent = examIn !== null && examIn >= 0 && examIn <= 14;
      const minutes = Math.min(budget - used, urgent ? 45 : course.credits >= 3 ? 40 : 30);
      if (minutes < 10) break;
      const label = course.code ? course.code + " " : "";
      const title = urgent
        ? `Revision: ${label}${course.title}`
        : coverage.nextTitle
          ? `${label}${coverage.nextTitle}`
          : `Study: ${label}${course.title}`;
      push({
        title,
        subject: course.code || course.title,
        minutes,
        date,
        link: urgent && course.campusId ? "/exams/practice/" + course.campusId : coverage.nextHref ?? (course.campusId ? "/courses/" + course.campusId : "/schedule"),
        courseRef: course.id,
        kind: urgent ? "revision" : "study",
      });
      used += minutes;
      if (offset % 2 === 1) break; // lighter alternate days: one deep session
    }
  }

  // Revision and mock blocks in the run-up to each dated exam.
  for (const course of courses) {
    const examIn = daysToExam(course, today);
    if (examIn === null || examIn < 0 || examIn > 60) continue;
    const label = course.code ? course.code + " " : "";
    for (const before of [14, 7, 3, 1]) {
      if (before > examIn) continue;
      push({
        title: `Revision block: ${label}${course.title}`,
        subject: course.code || course.title,
        minutes: 45,
        date: addDays(course.examDate, -before),
        link: course.campusId ? "/exams/practice/" + course.campusId : "/schedule",
        courseRef: course.id,
        kind: "revision",
      });
    }
    if (examIn >= 2) {
      push({
        title: `Timed mock: ${label}${course.title}`,
        subject: course.code || course.title,
        minutes: 60,
        date: addDays(course.examDate, -2),
        link: course.campusId ? "/exams/practice/" + course.campusId : "/schedule",
        courseRef: course.id,
        kind: "mock",
      });
    }
  }
  return items.sort((a, b) => a.date.localeCompare(b.date));
}

export function mappedCourse(state: State, campusId: string): SemesterCourse | undefined {
  return state.semester.courses.find((c) => c.campusId === campusId);
}

export function semesterBadge(state: State, campusId: string): string | null {
  const c = mappedCourse(state, campusId);
  if (!c) return null;
  const parts = [c.code, c.credits ? c.credits + " units" : "", state.semester.term ? "Semester " + state.semester.term : ""].filter(Boolean);
  return parts.length ? "My course: " + parts.join(" · ") : "In my semester";
}

export function campusTitle(campusId: string | null): string {
  return campusId ? COURSE_BY_ID[campusId]?.title ?? campusId : "Custom course";
}

import { describe, expect, it } from "vitest";
import { DEFAULT_STATE, merge, sanitizeSemester, type State } from "@/lib/state";
import { validateWorkspace } from "@/lib/workspace-validation";
import { courseCoverage, examSummary, generateSemesterPlan, rankedCourses, semesterBadge, typicalPreset } from "@/lib/semester";
import { academicLessons } from "@/data/academic-lessons";
import { examItemsFor } from "@/data/exam-practice";

function seeded(): State {
  const sem = typicalPreset();
  sem.courses = sem.courses.map((c, i) => ({ ...c, examDate: i === 3 ? "2027-01-20" : "" }));
  return { ...DEFAULT_STATE, semester: sem, profile: { ...DEFAULT_STATE.profile, dailyMinutes: 60 } };
}

describe("semester mapping", () => {
  it("preset maps typical 100 level courses to Campus subjects", () => {
    const sem = typicalPreset();
    expect(sem.level).toBe(100);
    expect(sem.term).toBe(1);
    expect(sem.courses.length).toBe(7);
    expect(sem.courses.every((c) => c.campusId && c.code && c.credits > 0)).toBe(true);
  });

  it("sanitizes untrusted semester data and dedupes ids", () => {
    const sem = sanitizeSemester({
      level: 999, term: 3, university: "  Test Uni ",
      courses: [
        { id: "a", campusId: "calculus", code: "mth 103", title: "Calculus", credits: 99, lecturer: "", examDate: "not-a-date" },
        { id: "a", campusId: null, code: "X", title: "Dupe", credits: 2, lecturer: "", examDate: "" },
        { id: "b", campusId: null, code: "ent 101", title: "Entrepreneurship", credits: 2, lecturer: "Dr A", examDate: "2027-02-01" },
      ],
    });
    expect(sem.level).toBeNull();
    expect(sem.term).toBeNull();
    expect(sem.courses).toHaveLength(2);
    expect(sem.courses[0].code).toBe("MTH 103");
    expect(sem.courses[0].credits).toBe(12);
    expect(sem.courses[0].examDate).toBe("");
  });

  it("old backups without semester migrate with no data loss", () => {
    const old = { version: 1, profile: { name: "Ada", dailyMinutes: 45, institution: "" }, plan: [{ id: "p1", title: "Old session", subject: "Programming", minutes: 30, date: "2027-01-01", done: false }] };
    expect(validateWorkspace(old)).toBe(true);
    const merged = merge(old);
    expect(merged.semester.courses).toEqual([]);
    expect(merged.plan).toHaveLength(1);
    expect(merged.profile.name).toBe("Ada");
  });

  it("workspace validation accepts semester and rejects malformed courses", () => {
    expect(validateWorkspace(seeded())).toBe(true);
    expect(validateWorkspace({ ...DEFAULT_STATE, semester: { level: 100, term: 1, university: "", courses: [{ id: "x" }] } })).toBe(false);
    expect(validateWorkspace({ ...DEFAULT_STATE, semester: { level: 100, term: 9, university: "", courses: [] } })).toBe(false);
  });

  it("coverage counts passed lessons and finds next lesson", () => {
    const state = seeded();
    const maths = state.semester.courses.find((c) => c.campusId === "elementary-maths")!;
    const lessons = academicLessons("elementary-maths");
    state.academic = Object.fromEntries(lessons.slice(0, 3).map((l) => [l.id, { best: l.questions.length, attempts: 1, evidence: "" }]));
    const cov = courseCoverage(state, maths);
    expect(cov.done).toBe(3);
    expect(cov.total).toBe(lessons.length);
    expect(cov.percent).toBe(Math.round((3 / lessons.length) * 100));
    expect(cov.nextTitle).toBe(lessons[3].title);
    const custom = courseCoverage(state, { ...maths, campusId: null });
    expect(custom.total).toBe(0);
  });

  it("exam summary scores revealed answers and flags weak topics", () => {
    const state = seeded();
    const calc = state.semester.courses.find((c) => c.campusId === "calculus")!;
    const mcq = examItemsFor("calculus").find((i) => i.kind === "mcq")!;
    const summary = examSummary(calc, {
      choices: { [mcq.id]: (mcq.answer! + 1) % (mcq.options?.length ?? 2) },
      revealed: { [mcq.id]: true },
    });
    expect(summary.attempted).toBe(1);
    expect(summary.possible).toBe(mcq.marks);
    expect(summary.percent).toBe(0);
    expect(summary.weakTopics[0].topic).toBe(mcq.topic);
  });

  it("planner generation respects budget, keeps existing sessions, adds revision and mock", () => {
    const state = seeded();
    state.plan = [{ id: "keep", title: "My own session", subject: "Other", minutes: 30, date: "2027-01-10", done: false }];
    const items = generateSemesterPlan(state, "2027-01-10", 7);
    expect(items.length).toBeGreaterThan(0);
    expect(items.every((p) => p.source === "semester")).toBe(true);
    const dayTotal = 30 + items.filter((p) => p.date === "2027-01-10").reduce((n, p) => n + p.minutes, 0);
    expect(dayTotal).toBeLessThanOrEqual(60);
    expect(items.some((p) => p.kind === "mock" && p.date === "2027-01-18")).toBe(true);
    expect(items.some((p) => p.kind === "revision" && p.date === "2027-01-19")).toBe(true);
    const again = generateSemesterPlan({ ...state, plan: [...state.plan, ...items] }, "2027-01-10", 7);
    expect(again).toHaveLength(0);
  });

  it("ranking weights exam proximity and badge shows code and units", () => {
    const state = seeded();
    const ranked = rankedCourses(state, "2027-01-19");
    expect(ranked[0].course.campusId).toBe("elementary-maths");
    expect(semesterBadge(state, "elementary-maths")).toContain("MTH 101");
    expect(semesterBadge(state, "dbms")).toBeNull();
  });
});

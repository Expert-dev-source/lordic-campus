import { describe, expect, it } from "vitest";
import { ACADEMIC_LESSONS } from "./academic-lessons";
import { COURSE_BY_ID } from "./courses";
import { CORE_EXAM_COURSES, EXAM_PRACTICE_ITEMS, examItemsFor, mockFor } from "./exam-practice";
import { LESSONS } from "./lessons";

const TEACHING = [...CORE_EXAM_COURSES,
  "website-building", "game-development", "git-github", "intro-se",
  "operating-systems", "construction", "cybersecurity",
  "cybersecurity-advanced", "testing-qa",
  "sw-architecture", "ai-ml", "typescript", "tailwind"];

describe("exam practice banks", () => {
  it("covers every teaching subject with the promised counts", () => {
    expect(TEACHING).toHaveLength(31);
    for (const courseId of TEACHING) {
      const items = examItemsFor(courseId);
      const core = (CORE_EXAM_COURSES as readonly string[]).includes(courseId);
      expect(items.length, courseId).toBe(courseId === "problem-solving" ? 45 : core ? 30 : 15);
      expect(items.filter((i) => i.kind === "mcq").length, courseId).toBe(courseId === "problem-solving" ? 21 : core ? 15 : 8);
      expect(items.filter((i) => i.kind === "written").length, courseId).toBe(courseId === "problem-solving" ? 12 : core ? 8 : 4);
      expect(items.filter((i) => i.kind === "worked").length, courseId).toBe(courseId === "problem-solving" ? 12 : core ? 7 : 3);
      expect(COURSE_BY_ID[courseId], courseId).toBeTruthy();
    }
    expect(EXAM_PRACTICE_ITEMS).toHaveLength(840);
  });

  it("has unique ids and complete answers with marking points", () => {
    const ids = EXAM_PRACTICE_ITEMS.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
    const lessonIds = new Set([...ACADEMIC_LESSONS.map((l) => l.id), ...LESSONS.map((l) => l.id)]);
    for (const item of EXAM_PRACTICE_ITEMS) {
      expect(item.prompt.trim().length, item.id).toBeGreaterThan(10);
      expect(item.modelAnswer.trim().length, item.id).toBeGreaterThan(20);
      expect(item.markingPoints.length, item.id).toBeGreaterThan(0);
      expect(item.marks, item.id).toBeGreaterThan(0);
      expect(item.prompt, item.id).not.toContain("—");
      expect(item.modelAnswer, item.id).not.toContain("—");
      if (item.kind === "mcq") {
        expect(item.options, item.id).toHaveLength(4);
        expect(new Set(item.options).size, item.id).toBe(4);
        expect(item.answer, item.id).toBeGreaterThanOrEqual(0);
        expect(item.answer, item.id).toBeLessThan(4);
      }
      if (item.lessonId) expect(lessonIds.has(item.lessonId), `${item.id} -> ${item.lessonId}`).toBe(true);
    }
  });

  it("assembles a timed mock per subject from the bank", () => {
    for (const courseId of TEACHING) {
      const mock = mockFor(courseId);
      const core = (CORE_EXAM_COURSES as readonly string[]).includes(courseId);
      expect(mock.items.length, courseId).toBe(core ? 18 : 15);
      expect(mock.durationMin, courseId).toBe(core ? 60 : 45);
      expect(mock.totalMarks).toBe(mock.items.reduce((s, i) => s + i.marks, 0));
      expect(new Set(mock.items.map((i) => i.id)).size).toBe(mock.items.length);
      expect(mock.items.every((i) => i.courseId === courseId)).toBe(true);
    }
  });
});

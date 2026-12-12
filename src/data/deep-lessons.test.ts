import { describe, expect, it } from "vitest";
import { ACADEMIC_LESSONS } from "./academic-lessons";
import { DEEP_LESSONS } from "./deep-lessons";

describe("expanded beginner teaching content", () => {
  it("maps every expanded lesson to an existing academic lesson", () => {
    const catalogIds = new Set(ACADEMIC_LESSONS.map((lesson) => lesson.id));
    expect(Object.keys(DEEP_LESSONS).length).toBeGreaterThanOrEqual(8);
    for (const id of Object.keys(DEEP_LESSONS)) expect(catalogIds.has(id), id).toBe(true);
  });

  it("provides prerequisite, explanation, example, practice, misconception, and transfer support", () => {
    for (const [id, lesson] of Object.entries(DEEP_LESSONS)) {
      expect(lesson.prerequisites.length, `${id}: prerequisites`).toBeGreaterThan(0);
      expect(lesson.sections.length, `${id}: explanatory sections`).toBeGreaterThanOrEqual(3);
      expect(lesson.workedExamples.length, `${id}: worked examples`).toBeGreaterThanOrEqual(2);
      expect(lesson.guided.length, `${id}: guided practice`).toBeGreaterThan(0);
      expect(lesson.misconceptions.length, `${id}: misconceptions`).toBeGreaterThan(0);
      expect(lesson.recap.length, `${id}: recap`).toBeGreaterThan(0);
      expect(lesson.transfer.length, `${id}: independent transfer`).toBeGreaterThan(30);
    }
  });

  it("includes a genuinely code-based and traceable algorithm lesson", () => {
    const lesson = DEEP_LESSONS["problem-solving-4"];
    expect(lesson).toBeDefined();
    expect(lesson.sections.some((section) => section.code?.includes("def largest_number"))).toBe(true);
    expect(lesson.sections.some((section) => section.code?.includes("largest before"))).toBe(true);
    expect(lesson.transfer).toContain("Python interpreter");
  });

  it("labels content status accurately on the attached lesson records", () => {
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "intro-se-1")?.deep).toBe(DEEP_LESSONS["intro-se-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "intro-se-6")?.deep).toBeUndefined();
  });
});

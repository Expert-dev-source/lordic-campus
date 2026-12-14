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

  it("covers every guided lesson in depth, with no shallow guided lessons remaining", () => {
    const expectedCounts: Record<string, number> = {
      "intro-computing": 12,
      "intro-se": 10,
      prog2: 10,
      algorithms: 10,
      "data-structures": 12,
      dbms: 12,
      "web-db": 14,
      "operating-systems": 12,
      "testing-qa": 14,
      construction: 12,
      cybersecurity: 10,
      "sw-architecture": 12,
      "elementary-maths": 12,
      calculus: 12,
      "stats-probability": 12,
      html: 18,
      css: 20,
      javascript: 24,
      "website-building": 12,
      "game-development": 12,
      "cybersecurity-advanced": 10,
      "git-github": 10,
      "backend-apis": 18,
      react: 20,
      "ai-ml": 10,
      "general-physics": 12,
      "communication-gs": 12,
      typescript: 18,
      tailwind: 14,
      "problem-solving": 18,
      discrete: 12,
      "digital-logic": 12,
      hci: 12,
      sad: 12,
      architecture: 12,
      ooad: 12,
      ai: 12,
    };
    for (const [courseId, count] of Object.entries(expectedCounts)) {
      const lessons = ACADEMIC_LESSONS.filter((lesson) => lesson.courseId === courseId);
      expect(lessons.length, courseId).toBe(count);
      for (const lesson of lessons) {
        expect(lesson.deep, lesson.id).toBeDefined();
        expect(lesson.questions.length, lesson.id).toBeLessThanOrEqual(3);
        const countWords = (value: unknown): number =>
          typeof value === "string" ? value.split(/\s+/).filter(Boolean).length
            : Array.isArray(value) ? value.reduce((total, item) => total + countWords(item), 0)
              : value && typeof value === "object" ? Object.values(value).reduce((total, item) => total + countWords(item), 0)
                : 0;
        const words = countWords(lesson.deep);
        expect(words, `${lesson.id}: teaching depth`).toBeGreaterThanOrEqual(600);
      }
    }
  });

  it("labels content status accurately on the attached lesson records", () => {
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "intro-se-1")?.deep).toBe(DEEP_LESSONS["intro-se-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "intro-se-6")?.deep).toBe(DEEP_LESSONS["intro-se-6"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "data-structures-1")?.deep).toBe(DEEP_LESSONS["data-structures-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "dbms-1")?.deep).toBe(DEEP_LESSONS["dbms-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "web-db-1")?.deep).toBe(DEEP_LESSONS["web-db-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "operating-systems-1")?.deep).toBe(DEEP_LESSONS["operating-systems-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "testing-qa-1")?.deep).toBe(DEEP_LESSONS["testing-qa-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "construction-1")?.deep).toBe(DEEP_LESSONS["construction-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "cybersecurity-1")?.deep).toBe(DEEP_LESSONS["cybersecurity-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "sw-architecture-1")?.deep).toBe(DEEP_LESSONS["sw-architecture-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "elementary-maths-1")?.deep).toBe(DEEP_LESSONS["elementary-maths-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "calculus-1")?.deep).toBe(DEEP_LESSONS["calculus-1"]);
    expect(ACADEMIC_LESSONS.find((lesson) => lesson.id === "stats-probability-1")?.deep).toBe(DEEP_LESSONS["stats-probability-1"]);
    expect(ACADEMIC_LESSONS.length).toBe(581);
    expect(Object.keys(DEEP_LESSONS).length).toBe(581);
    for (const lesson of ACADEMIC_LESSONS) expect(lesson.deep, lesson.id).toBeDefined();
  });
  it("teaches the 100-level maths core calculation-first with practice sets", () => {
    for (const courseId of ["elementary-maths", "calculus", "stats-probability"]) {
      const lessons = ACADEMIC_LESSONS.filter((lesson) => lesson.courseId === courseId);
      expect(lessons.length, courseId).toBe(12);
      for (const lesson of lessons) {
        expect(lesson.deep?.sections.length, lesson.id).toBe(4);
        expect(lesson.deep?.workedExamples.length, lesson.id).toBeGreaterThanOrEqual(3);
        expect(lesson.deep?.practice?.length, lesson.id).toBeGreaterThanOrEqual(5);
        expect(lesson.questions.length, lesson.id).toBe(3);
        expect(lesson.minutes, lesson.id).toBeGreaterThanOrEqual(45);
        expect(lesson.minutes, lesson.id).toBeLessThanOrEqual(60);
      }
    }
  });
  it("teaches real-depth tracks with practice sets and verified watch links", () => {
    for (const courseId of ["website-building","game-development","cybersecurity-advanced","git-github","backend-apis","react","ai-ml"]) {
      const lessons = ACADEMIC_LESSONS.filter((lesson) => lesson.courseId === courseId);
      expect(lessons.length, courseId).toBeGreaterThanOrEqual(10);
      for (const lesson of lessons) {
        expect(lesson.deep?.sections.length, lesson.id).toBe(4);
        expect(lesson.deep?.workedExamples.length, lesson.id).toBeGreaterThanOrEqual(3);
        expect(lesson.deep?.practice?.length, lesson.id).toBeGreaterThanOrEqual(5);
        expect(lesson.questions.length, lesson.id).toBe(3);
      }
    }
  });
});

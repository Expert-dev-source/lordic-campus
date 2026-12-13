import { describe, expect, it } from "vitest";
import { LESSONS } from "./lessons";

const words = (text: string) => text.split(/\s+/).filter(Boolean).length;

describe("Programming I in-depth teaching", () => {
  it("covers all 16 lessons with deep teaching, worked examples and misconceptions", () => {
    expect(LESSONS.length).toBe(16);
    for (const lesson of LESSONS) {
      const teaching =
        lesson.blocks.reduce(
          (total, block) =>
            total +
            (block.t === "list"
              ? block.items.reduce((sum, item) => sum + words(item), 0)
              : block.t === "code"
                ? 0
                : words(block.text)),
          0,
        ) +
        lesson.worked.reduce(
          (total, example) =>
            total +
            words(example.problem) +
            words(example.approach) +
            example.steps.reduce((sum, step) => sum + words(step), 0) +
            example.mistakes.reduce((sum, mistake) => sum + words(mistake), 0),
          0,
        ) +
        lesson.summary.reduce((total, line) => total + words(line), 0) +
        lesson.terms.reduce((total, term) => total + words(term.def), 0);
      expect(teaching, `${lesson.id}: teaching depth`).toBeGreaterThanOrEqual(600);
      expect(teaching, `${lesson.id}: teaching length`).toBeLessThanOrEqual(950);
      expect(lesson.worked.length, `${lesson.id}: worked examples`).toBeGreaterThanOrEqual(2);
      expect(
        lesson.blocks.filter((block) => block.t === "callout" && block.kind === "misconception").length,
        `${lesson.id}: misconceptions`,
      ).toBeGreaterThanOrEqual(2);
      expect(lesson.check.length, `${lesson.id}: check questions`).toBe(3);
      expect(lesson.minutes, `${lesson.id}: honest duration`).toBeGreaterThanOrEqual(40);
    }
  });
});

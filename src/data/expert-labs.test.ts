import { describe, expect, it } from "vitest";
import { EXPERT_LABS, labsForTrack } from "./expert-labs";

describe("expert coding labs", () => {
  it("has the full track counts", () => {
    expect(labsForTrack("react")).toHaveLength(15);
    expect(labsForTrack("node")).toHaveLength(15);
    expect(labsForTrack("typescript")).toHaveLength(12);
    expect(labsForTrack("tailwind")).toHaveLength(12);
    expect(labsForTrack("saas")).toHaveLength(8);
    expect(labsForTrack("mcp")).toHaveLength(8);
    expect(labsForTrack("devops")).toHaveLength(8);
    expect(EXPERT_LABS).toHaveLength(78);
  });

  it("every lab is complete and testable", () => {
    const ids = new Set<string>();
    for (const lab of EXPERT_LABS) {
      expect(ids.has(lab.id), lab.id).toBe(false);
      ids.add(lab.id);
      expect(lab.title.length, lab.id).toBeGreaterThan(3);
      expect(lab.lesson.length, lab.id).toBeGreaterThan(80);
      expect(lab.prompt.length, lab.id).toBeGreaterThan(30);
      expect(lab.starter.trim().length, lab.id).toBeGreaterThan(0);
      expect(lab.solution.trim().length, lab.id).toBeGreaterThan(0);
      expect(lab.solution, lab.id).not.toBe(lab.starter);
      expect(lab.hints.length, lab.id).toBeGreaterThanOrEqual(2);
      expect(lab.tests.length, lab.id).toBeGreaterThanOrEqual(3);
      expect(lab.tests.some((t) => t.hidden), lab.id).toBe(true);
      for (const t of lab.tests) {
        expect(t.name.length, lab.id).toBeGreaterThan(3);
        expect(t.script.trim().length, lab.id).toBeGreaterThan(0);
      }
      for (const pattern of lab.requires ?? []) {
        expect(() => new RegExp(pattern), lab.id).not.toThrow();
        expect(new RegExp(pattern).test(lab.solution), `${lab.id} solution matches ${pattern}`).toBe(true);
      }
      expect(JSON.stringify(lab), lab.id).not.toContain("—");
    }
  });
});

import { describe, expect, it } from "vitest";
import { DEFAULT_STATE } from "@/lib/state";
import { allSubjectProofs, portfolioSummary, stageProof, subjectProof } from "@/lib/proof";
import { ACADEMIC_LESSONS } from "@/data/academic-lessons";

describe("proof completion", () => {
  it("locks incomplete subjects and lists remaining lessons", () => {
    const p = subjectProof(DEFAULT_STATE, "html");
    expect(p.complete).toBe(false); expect(p.remaining.length).toBe(p.total);
  });
  it("completes only when every check is full", () => {
    const lessons = ACADEMIC_LESSONS.filter((l) => l.courseId === "tailwind");
    const academic = Object.fromEntries(lessons.map((l) => [l.id, { best: l.questions.length, attempts: 1, evidence: "" }]));
    const state = { ...DEFAULT_STATE, academic };
    expect(subjectProof(state, "tailwind").complete).toBe(true);
    const oneShort = { ...state, academic: { ...academic, [lessons[0].id]: { best: 0, attempts: 1, evidence: "" } } };
    expect(subjectProof(oneShort, "tailwind").complete).toBe(false);
  });
  it("never certifies untaught subjects and portfolio has no email", () => {
    expect(allSubjectProofs(DEFAULT_STATE).every((s) => s.total > 0)).toBe(true);
    expect(JSON.stringify(portfolioSummary(DEFAULT_STATE))).not.toContain("@");
    expect(stageProof(DEFAULT_STATE, "stage-5")?.complete).toBe(false);
  });
});

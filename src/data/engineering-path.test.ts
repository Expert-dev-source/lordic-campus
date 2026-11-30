import { describe, it, expect } from "vitest";
import { UNITS, scoreUnit } from "./engineering-path";
import { DEFAULT_STATE, merge } from "../lib/state";

describe("engineering path", () => {
  it("contains twelve unique, actionable units with valid checks", () => {
    expect(UNITS).toHaveLength(12);
    expect(new Set(UNITS.map(u => u.id)).size).toBe(12);
    for (const unit of UNITS) {
      expect(unit.questions).toHaveLength(3);
      expect(unit.criteria).toHaveLength(3);
      expect(unit.minutes).toBeGreaterThan(0);
      expect(unit.links.length).toBeGreaterThan(0);
      for (const question of unit.questions) {
        expect(Number.isInteger(question.answer)).toBe(true);
        expect(question.answer).toBeGreaterThanOrEqual(0);
        expect(question.answer).toBeLessThan(question.options.length);
        expect(question.why.length).toBeGreaterThan(0);
      }
    }
  });
  it("scores correct, incorrect and unanswered questions", () => {
    for (const unit of UNITS) {
      expect(scoreUnit(unit, {})).toBe(0);
      expect(scoreUnit(unit, Object.fromEntries(unit.questions.map((q,i) => [i,q.answer])))).toBe(3);
      expect(scoreUnit(unit, Object.fromEntries(unit.questions.map((q,i) => [i,(q.answer+1)%q.options.length])))).toBe(0);
    }
  });
  it("loads older backups and preserves new learning evidence", () => {
    const { engineering: _old, ...legacy } = DEFAULT_STATE;
    expect(merge(legacy).engineering).toEqual({});
    const engineering = { setup: { passed: true, best: 3, evidence: "Example", reviewed: true, at: 1 } };
    expect(merge({...legacy, engineering}).engineering).toEqual(engineering);
    expect(merge({...legacy, engineering: []}).engineering).toEqual({});
  });
});

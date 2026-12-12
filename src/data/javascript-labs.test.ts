import { describe, it, expect } from "vitest";
import { JS_LABS } from "./javascript-labs";
import { DEFAULT_STATE, merge } from "../lib/state";

describe("JavaScript labs", () => {
  it("has ten unique labs with visible and additional cases", () => {
    expect(JS_LABS).toHaveLength(10);
    expect(new Set(JS_LABS.map(l=>l.id)).size).toBe(10);
    for(const lab of JS_LABS){
      expect(lab.tests.some(t=>!t.hidden)).toBe(true);
      expect(lab.tests.some(t=>t.hidden)).toBe(true);
      expect(lab.fn).toMatch(/^[A-Za-z_$][\w$]*$/);
    }
  });
  for(const lab of JS_LABS){
    it(lab.title+" reference passes every case without mutating input",async()=>{
      for(const t of lab.tests){
        // Only trusted, repository-authored reference solutions run in Node tests.
        const fn = Function('"use strict";\n'+lab.solution+'\nreturn '+lab.fn+';')();
        const args = JSON.parse(JSON.stringify(t.args));
        const before = JSON.stringify(args);
        expect(await fn(...args)).toEqual(t.expected);
        expect(JSON.stringify(args)).toBe(before);
      }
    });
  }
  it("preserves lab progress and supports older backups",()=>{
    const {javascript:_old,...legacy}=DEFAULT_STATE;
    expect(merge(legacy).javascript).toEqual({});
    const javascript={values:{code:"return 1",attempts:1,best:3,passed:true}};
    expect(merge({...legacy,javascript}).javascript).toEqual(javascript);
    expect(merge({...legacy,javascript:[]}).javascript).toEqual({});
  });
});

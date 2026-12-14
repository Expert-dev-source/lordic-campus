import { describe, expect, it } from "vitest";
import { ACADEMIC_LESSONS, academicLessons, academicScore } from "@/data/academic-lessons";
import { COURSE_BY_ID } from "@/data/courses";
import { DEFAULT_STATE, merge } from "@/lib/state";

describe("guided academic modules",()=>{
 it("covers every mapped module once in the thirty-eight guided subjects",()=>{
  expect(ACADEMIC_LESSONS).toHaveLength(497);
  expect(new Set(ACADEMIC_LESSONS.map(l=>l.id)).size).toBe(497);
  for(const courseId of ["intro-se","algorithms","dbms","data-structures","prog2","operating-systems","intro-computing","web-db","testing-qa","problem-solving","construction","cybersecurity","sw-architecture","elementary-maths","calculus","stats-probability","html","css","javascript","website-building","game-development","cybersecurity-advanced","git-github","backend-apis","react","ai-ml","beginner-onramp","leave-browser","general-physics","communication-gs","typescript","tailwind"]){
   const lessons=academicLessons(courseId);
   expect(lessons.map(l=>l.module)).toEqual(COURSE_BY_ID[courseId].modules.map((_,i)=>i+1));
   expect(COURSE_BY_ID[courseId].hasContent).toBe(false);
  }
 });
 it("validates 1229 authored questions and scores exact answers",()=>{
  expect(ACADEMIC_LESSONS.reduce((sum,l)=>sum+l.questions.length,0)).toBe(1229);
  for(const lesson of ACADEMIC_LESSONS){
   expect(lesson.questions.length).toBeGreaterThanOrEqual(1);
   expect(lesson.lesson.trim()).not.toBe("");
   expect(lesson.task.trim()).not.toBe("");
   for(const q of lesson.questions){
    expect(q.answer).toBeGreaterThanOrEqual(0);
    expect(q.answer).toBeLessThan(q.options.length);
    expect(Number.isInteger(q.answer)).toBe(true);
    expect(q.why.trim()).not.toBe("");
   }
   expect(academicScore(lesson,{})).toBe(0);
   expect(academicScore(lesson,Object.fromEntries(lesson.questions.map((q,i)=>[i,q.answer])))).toBe(lesson.questions.length);
   expect(academicScore(lesson,Object.fromEntries(lesson.questions.map((q,i)=>[i,(q.answer+1)%q.options.length])))).toBe(0);
  }
 });
 it("preserves new progress and initializes older backups",()=>{
  const {academic,...old}=DEFAULT_STATE;
  expect(merge(old).academic).toEqual({});
  expect(merge({...old,academic:[]}).academic).toEqual({});
  const progress={"intro-se-1":{best:3,attempts:2,evidence:"Test plan"}};
  expect(merge({...old,academic:progress}).academic).toEqual(progress);
 });
});

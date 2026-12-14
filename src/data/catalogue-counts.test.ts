import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ACADEMIC_LESSONS } from "./academic-lessons";
import { CATALOGUE_COUNTS } from "./catalogue-counts";
import { COURSES } from "./courses";
import { EXERCISES } from "./exercises";
import { FRONTEND_LABS } from "./frontend-labs";
import { JS_LABS } from "./javascript-labs";
import { LESSONS } from "./lessons";
import { PROJECTS } from "./projects";
import { SQL_LABS } from "./sql-labs";
import { EXAM_PRACTICE_ITEMS } from "./exam-practice";
import { EXPERT_LABS, labsForTrack } from "./expert-labs";

describe("catalogue counts in copy", () => {
  it("matches the source data", () => {
    const guidedIds = new Set(ACADEMIC_LESSONS.map((l) => l.courseId));
    const teaching = COURSES.filter((c) => c.hasContent || guidedIds.has(c.id));
    expect(CATALOGUE_COUNTS).toEqual({
      catalogueEntries: COURSES.length,
      teachingSubjects: teaching.length,
      guidedSubjects: guidedIds.size,
      outlineOnly: COURSES.length - teaching.length,
      guidedLessons: ACADEMIC_LESSONS.length,
      programmingLessons: LESSONS.length,
      pythonExercises: EXERCISES.length,
      javascriptLabs: JS_LABS.length,
      sqlLabs: SQL_LABS.length,
      frontendLabs: FRONTEND_LABS.length,
      expertLabs: EXPERT_LABS.length,
      reactLabs: labsForTrack("react").length,
      nodeLabs: labsForTrack("node").length,
      typescriptLabs: labsForTrack("typescript").length,
      tailwindLabs: labsForTrack("tailwind").length,
      saasLabs: labsForTrack("saas").length,
      mcpLabs: labsForTrack("mcp").length,
      devopsLabs: labsForTrack("devops").length,
      projects: PROJECTS.length,
      examPracticeItems: EXAM_PRACTICE_ITEMS.length,
      examPracticeSubjects: new Set(EXAM_PRACTICE_ITEMS.map((i) => i.courseId)).size,
    });
  });

  it("keeps stale hardcoded counts out of pages and README in sync", () => {
    const pages = ["src/app/page.tsx", "src/app/upcoming-courses/page.tsx", "src/app/about/page.tsx", "src/app/coding-lab/page.tsx", "src/app/progress/page.tsx"];
    for (const page of pages) {
      const text = readFileSync(page, "utf8");
      expect(text, page).not.toMatch(/\b14 subjects\b|Fourteen subjects|Twenty-seven subjects|twenty-six guided|49-entry|16 lessons and challenges|All 20 projects/);
      expect(text, page).toContain("CATALOGUE_COUNTS");
    }
    const readme = readFileSync("README.md", "utf8");
    expect(readme).toContain(`${CATALOGUE_COUNTS.teachingSubjects} subjects teach`);
    expect(readme).toContain(`${CATALOGUE_COUNTS.catalogueEntries}-entry`);
    expect(readme).toContain(`${CATALOGUE_COUNTS.outlineOnly} entries still outline-only`);
    expect(readme).toContain(`${CATALOGUE_COUNTS.guidedLessons} guided lessons`);
    expect(readme).toContain(`${CATALOGUE_COUNTS.pythonExercises} exercises`);
    expect(readme).toContain(`${CATALOGUE_COUNTS.projects} projects`);
    expect(readme).toContain(`${CATALOGUE_COUNTS.expertLabs} expert coding labs`);
  });
});

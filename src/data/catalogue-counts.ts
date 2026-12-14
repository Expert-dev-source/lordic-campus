// Lightweight counts for copy. catalogue-counts.test.ts recomputes every
// value from the source data and fails if these drift, so update them
// whenever subjects, lessons, exercises or projects change.
export const CATALOGUE_COUNTS = {
  catalogueEntries: 59,
  teachingSubjects: 39,
  guidedSubjects: 38,
  outlineOnly: 20,
  guidedLessons: 497,
  programmingLessons: 16,
  pythonExercises: 75,
  javascriptLabs: 22,
  sqlLabs: 12,
  frontendLabs: 7,
  expertLabs: 78,
  reactLabs: 15,
  nodeLabs: 15,
  typescriptLabs: 12,
  tailwindLabs: 12,
  saasLabs: 8,
  mcpLabs: 8,
  devopsLabs: 8,
  projects: 20,
  examPracticeItems: 840,
  examPracticeSubjects: 37,
} as const;

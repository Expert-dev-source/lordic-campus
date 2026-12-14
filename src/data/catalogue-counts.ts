// Lightweight counts for copy. catalogue-counts.test.ts recomputes every
// value from the source data and fails if these drift, so update them
// whenever subjects, lessons, exercises or projects change.
export const CATALOGUE_COUNTS = {
  catalogueEntries: 53,
  teachingSubjects: 33,
  guidedSubjects: 32,
  outlineOnly: 20,
  guidedLessons: 413,
  programmingLessons: 16,
  pythonExercises: 75,
  javascriptLabs: 22,
  sqlLabs: 12,
  frontendLabs: 7,
  expertLabs: 54,
  reactLabs: 15,
  nodeLabs: 15,
  typescriptLabs: 12,
  tailwindLabs: 12,
  projects: 20,
  examPracticeItems: 750,
  examPracticeSubjects: 31,
} as const;

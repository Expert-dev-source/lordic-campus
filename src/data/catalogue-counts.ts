// Lightweight counts for copy. catalogue-counts.test.ts recomputes every
// value from the source data and fails if these drift, so update them
// whenever subjects, lessons, exercises or projects change.
export const CATALOGUE_COUNTS = {
  catalogueEntries: 49,
  teachingSubjects: 27,
  guidedSubjects: 26,
  outlineOnly: 22,
  guidedLessons: 298,
  programmingLessons: 16,
  pythonExercises: 23,
  javascriptLabs: 16,
  sqlLabs: 12,
  frontendLabs: 7,
  projects: 20,
  examPracticeItems: 615,
  examPracticeSubjects: 27,
} as const;

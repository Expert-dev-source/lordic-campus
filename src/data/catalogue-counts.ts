// Lightweight counts for copy. catalogue-counts.test.ts recomputes every
// value from the source data and fails if these drift, so update them
// whenever subjects, lessons, exercises or projects change.
export const CATALOGUE_COUNTS = {
  catalogueEntries: 51,
  teachingSubjects: 31,
  guidedSubjects: 30,
  outlineOnly: 20,
  guidedLessons: 331,
  programmingLessons: 16,
  pythonExercises: 75,
  javascriptLabs: 16,
  sqlLabs: 12,
  frontendLabs: 7,
  projects: 20,
  examPracticeItems: 675,
  examPracticeSubjects: 29,
} as const;

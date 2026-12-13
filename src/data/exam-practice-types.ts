export type ExamKind = "mcq" | "written" | "worked";
export type ExamItem = {
  id: string;
  courseId: string;
  topic: string;
  kind: ExamKind;
  marks: number;
  prompt: string;
  options?: string[];
  answer?: number;
  modelAnswer: string;
  markingPoints: string[];
  lessonId?: string;
};

export const mcq = (
  id: string, courseId: string, topic: string, prompt: string,
  options: string[], answer: number, why: string, lessonId?: string,
): ExamItem => ({ id, courseId, topic, kind: "mcq", marks: 1, prompt, options, answer, modelAnswer: why, markingPoints: ["1 mark for the correct option."], lessonId });

export const written = (
  id: string, courseId: string, topic: string, marks: number, prompt: string,
  modelAnswer: string, markingPoints: string[], lessonId?: string,
): ExamItem => ({ id, courseId, topic, kind: "written", marks, prompt, modelAnswer, markingPoints, lessonId });

export const worked = (
  id: string, courseId: string, topic: string, marks: number, prompt: string,
  modelAnswer: string, markingPoints: string[], lessonId?: string,
): ExamItem => ({ id, courseId, topic, kind: "worked", marks, prompt, modelAnswer, markingPoints, lessonId });

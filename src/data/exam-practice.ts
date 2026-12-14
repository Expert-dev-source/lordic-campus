import type { ExamItem } from "./exam-practice-types";
import { MATHS_EXAM_ITEMS } from "./exam-banks/maths";
import { FOUNDATIONS_WEB_EXAM_ITEMS } from "./exam-banks/foundations-web";
import { PROGRAMMING_EXAM_ITEMS } from "./exam-banks/programming";
import { DATA_WEB_EXAM_ITEMS } from "./exam-banks/data-web";
import { STARTER_A_EXAM_ITEMS } from "./exam-banks/starter-a";
import { STARTER_B_EXAM_ITEMS } from "./exam-banks/starter-b";
import { PHYSICS_EXAM_ITEMS } from "./exam-banks/physics";
import { COMMUNICATION_GST_EXAM_ITEMS } from "./exam-banks/communication-gst";
import { EXPERT_EXAM_ITEMS } from "./exam-banks/expert";
import { HERO_EXAM_ITEMS } from "./exam-banks/hero";
import { BEGINNER_BRIDGE_EXAM_ITEMS } from "./exam-banks/beginner-bridge";
import { CORE_SUBJECT_EXAM_ITEMS } from "./exam-banks/core-subjects";

export type { ExamItem, ExamKind } from "./exam-practice-types";

export const EXAM_PRACTICE_ITEMS: ExamItem[] = [
  ...MATHS_EXAM_ITEMS,
  ...FOUNDATIONS_WEB_EXAM_ITEMS,
  ...PROGRAMMING_EXAM_ITEMS,
  ...DATA_WEB_EXAM_ITEMS,
  ...STARTER_A_EXAM_ITEMS,
  ...STARTER_B_EXAM_ITEMS,
  ...PHYSICS_EXAM_ITEMS,
  ...COMMUNICATION_GST_EXAM_ITEMS,
  ...EXPERT_EXAM_ITEMS,
  ...HERO_EXAM_ITEMS,
  ...BEGINNER_BRIDGE_EXAM_ITEMS,
  ...CORE_SUBJECT_EXAM_ITEMS,
];

// Every exam subject now carries a core-size bank: 30 items
// (15 MCQ, 8 written, 7 worked), except problem-solving with 45.
export const CORE_EXAM_COURSES = [
  "beginner-onramp", "leave-browser",
  "intro-computing", "problem-solving", "elementary-maths", "calculus",
  "stats-probability", "html", "css", "javascript", "prog1", "prog2",
  "data-structures", "algorithms", "dbms", "web-db",
  "general-physics", "communication-gs", "backend-apis", "react",
  "website-building", "game-development", "git-github", "intro-se",
  "operating-systems", "construction", "cybersecurity",
  "testing-qa", "sw-architecture", "cybersecurity-advanced", "ai-ml",
  "typescript", "tailwind",
  "saas-building", "mcp-server", "company-server-devops",
  "databases-expert", "system-design", "mobile-apps",
  "discrete", "digital-logic", "hci", "sad", "architecture", "ooad", "ai",
] as const;

export function examItemsFor(courseId: string): ExamItem[] {
  return EXAM_PRACTICE_ITEMS.filter((i) => i.courseId === courseId);
}

function spread(items: ExamItem[], count: number): ExamItem[] {
  if (items.length <= count) return items;
  const step = items.length / count;
  return Array.from({ length: count }, (_, i) => items[Math.floor(i * step)]);
}

export type MockPaper = { items: ExamItem[]; durationMin: number; totalMarks: number };

export function mockFor(courseId: string): MockPaper {
  const all = examItemsFor(courseId);
  const core = (CORE_EXAM_COURSES as readonly string[]).includes(courseId);
  const items = [
    ...spread(all.filter((i) => i.kind === "mcq"), core ? 10 : 8),
    ...spread(all.filter((i) => i.kind === "written"), 4),
    ...spread(all.filter((i) => i.kind === "worked"), core ? 4 : 3),
  ];
  return { items, durationMin: core ? 60 : 45, totalMarks: items.reduce((s, i) => s + i.marks, 0) };
}

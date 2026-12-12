import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COURSES, COURSE_BY_ID } from "@/data/courses";
import CourseDetail from "./CourseDetail";

export const dynamicParams = false;

export function generateStaticParams() {
  return COURSES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const course = COURSE_BY_ID[id];
  if (!course) return { title: "Course not found" };
  return {
    title: course.title,
    description: `${course.purpose} Level ${course.level} syllabus, modules and prerequisites on Lordic Campus. Free to read.`,
  };
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!COURSE_BY_ID[id]) notFound();
  return <CourseDetail />;
}

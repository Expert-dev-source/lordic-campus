import type { Metadata } from "next";
import Link from "next/link";
import { COURSES } from "@/data/courses";
import { ACADEMIC_LESSONS } from "@/data/academic-lessons";
import { CATALOGUE_COUNTS } from "@/data/catalogue-counts";

export const metadata: Metadata = {
  title: "Upcoming courses",
  description: `Subjects planned for the Lordic Campus catalogue. ${CATALOGUE_COUNTS.teachingSubjects} subjects are available to study now.`,
};

export default function Upcoming() {
  const upcoming = COURSES.filter((c) => !c.hasContent && !ACADEMIC_LESSONS.some((l) => l.courseId === c.id));
  return (
    <div className="mx-auto max-w-5xl space-y-5">
      <section className="rounded-2xl bg-ink-950 p-6 text-white sm:p-9">
        <h1 className="text-3xl font-semibold">Upcoming courses</h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300">
          Lordic Campus is live: {CATALOGUE_COUNTS.teachingSubjects} subjects are available to study now. The subjects below are planned outlines whose lessons are not written yet. No release date is promised. Read any outline, and tell us through Help which subject you want next.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link className="btn btn-gold" href="/courses">Study available courses</Link>
          <Link className="rounded-lg border border-slate-500 px-4 py-2 text-sm font-medium text-white" href="/help">Request a subject</Link>
        </div>
      </section>
      <div className="grid gap-3 sm:grid-cols-2">
        {upcoming.map((c) => (
          <article className="card" key={c.id}>
            <p className="text-xs text-slate-500">Level {c.level} · {c.status === "confirm" ? "University-specific outline" : "Planned outline"}</p>
            <h2 className="mt-2 font-semibold">
              <Link href={"/courses/" + c.id} className="hover:underline">{c.title}</Link>
            </h2>
            <p className="muted mt-2">{c.purpose}</p>
            <Link href={"/courses/" + c.id} className="mt-3 inline-block text-sm font-medium underline">Read the outline</Link>
          </article>
        ))}
      </div>
      {!upcoming.length && <p className="card">All listed courses currently have some teaching content.</p>}
    </div>
  );
}

"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { useEffect } from "react";
import CampusLoading from "@/components/CampusLoading";
import { CATALOGUE_COUNTS } from "@/data/catalogue-counts";

const CARDS = [
  { title: "Learn", href: "/courses", cta: "Browse the course library", text: "Guided computing, programming, databases and engineering lessons, organised from 100 to 500 level. Read every syllabus before you sign up." },
  { title: "Build", href: "/preview", cta: "Try the sample lesson", text: "Practise in a browser IDE and Python, JavaScript, SQL and TypeScript labs, then turn lessons into projects you can explain and show." },
  { title: "Connect", href: "/about", cta: "How the community works", text: "A student community for account holders: ask questions, share projects and study together. An account is an email and password, not an institution check." },
];

const STEPS = [
  ["Browse free", "Explore the catalogue, read full syllabuses and try a sample lesson. No account and no card."],
  ["Create your account", "Register with an email and password and your study workspace opens straight away. No email is sent; save the recovery code shown once."],
  ["Study and build", "Work through lessons, run code in your browser, complete projects and track your progress."],
  ["Back up when ready", "Your work saves on your device by default. Turn on cloud backup to continue across devices."],
];

export default function Home() {
  const { ownerId } = useStore();
  useEffect(() => { if (ownerId) window.location.replace("/dashboard"); }, [ownerId]);
  if (ownerId) return <CampusLoading />;
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-ink-950 px-5 py-10 text-white sm:px-10 sm:py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Software engineering learning platform</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">Learn engineering by building real software.</h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">For software engineering students from 100 to 500 level. Start with computing fundamentals, practise code in your browser, complete projects and develop the skills to explain your engineering decisions.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/account?mode=signup" className="btn btn-gold">Create free student account</Link>
          <Link href="/courses" className="rounded-lg border border-slate-500 px-4 py-3 text-sm font-medium text-white">Explore courses</Link>
        </div>
        <p className="mt-5 text-sm text-slate-400">Free to use. {CATALOGUE_COUNTS.teachingSubjects} subjects with lessons available now, plus a full programme outline. <Link href="/pricing" className="underline">See pricing</Link></p>
      </section>

      <section className="grid gap-3 sm:grid-cols-3">
        {CARDS.map((card) => (
          <article key={card.title} className="card flex flex-col">
            <h2 className="text-lg font-semibold">{card.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{card.text}</p>
            <Link href={card.href} className="mt-4 text-sm font-medium underline">{card.cta}</Link>
          </article>
        ))}
      </section>

      <section className="card">
        <h2 className="h2">How it works</h2>
        <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([title, text], i) => (
            <li key={title}>
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink-900 text-sm font-semibold text-white">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-3 lg:grid-cols-2">
        <article className="card">
          <h2 className="text-lg font-semibold">Try a sample lesson</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">See how a beginner learns variables and values, with a worked example and a reasoning check. No account needed.</p>
          <Link href="/preview" className="btn btn-primary mt-4">Preview lesson</Link>
        </article>
        <article className="card">
          <h2 className="text-lg font-semibold">Honest about what this is</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Lordic Campus is a learning platform by Lordic, not an accredited university. Subjects are labelled as full courses, guided lessons or outlines, grades are practice records, and course codes must be confirmed with your institution.</p>
          <Link href="/about" className="btn mt-4">About Lordic Campus</Link>
        </article>
      </section>
    </div>
  );
}

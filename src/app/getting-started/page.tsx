import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Your first steps on Lordic Campus: browse free, create an account, study, build and back up your work.",
};

const STEPS = [
  ["01", "Browse before you join", "Read course syllabuses and try the sample lesson. Everything is free, and no account is needed to look around.", "/courses", "Explore courses"],
  ["02", "Create your free account", "Register with an email and a password of at least 10 characters and your study workspace opens straight away. No email is sent. Save the recovery code shown once, because it is the only way to reset a forgotten password.", "/account?mode=signup", "Create account"],
  ["03", "Choose your starting point", "Beginners start with computing foundations and Computer Programming I. Further along, pick the guided subject that matches your current level.", "/courses", "Find your subject"],
  ["04", "Build your first website", "Use the counter starter in Campus Code and test the phone, tablet and desktop views.", "/ide", "Open Campus Code"],
  ["05", "Back up your work", "Your workspace saves on this device. Create a cloud backup on the account page to continue across devices.", "/account", "Student account"],
  ["06", "Connect with classmates", "Ask focused questions, share projects and request feedback in the student community.", "/community", "Open community"],
];

export default function GettingStarted() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <h1 className="h1">Getting started</h1>
        <p className="muted mt-2">Your first steps from learning concepts to building software. Lordic Campus is free to use.</p>
      </header>
      {STEPS.map(([n, title, desc, href, cta]) => (
        <article key={n} className="card flex flex-wrap items-center gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-900 text-white">{n}</span>
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold">{title}</h2>
            <p className="muted mt-1">{desc}</p>
          </div>
          <Link href={href} className="btn">{cta}</Link>
        </article>
      ))}
      <div className="flex flex-wrap gap-2">
        <Link href="/preview" className="btn">Try the sample lesson</Link>
        <Link href="/help" className="btn">Need help?</Link>
      </div>
    </div>
  );
}

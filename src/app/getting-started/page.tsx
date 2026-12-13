import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Your first steps on Lordic Campus: browse free, create an account, study, build and back up your work.",
};

const STEPS = [
  ["01", "Run code before you join", "Try the runnable sample lesson first. Edit Python, press Run, and get your first tiny win with no account and nothing to install.", "/preview", "Run the sample"],
  ["02", "Start with the beginner on-ramp", "Never coded? Do these four short lessons first: using Campus on a phone or shared laptop, typing code symbols, files and folders, and reading error messages.", "/courses/beginner-onramp", "Open the on-ramp"],
  ["03", "Create your free account", "Register with an email and a password of at least 10 characters and your study workspace opens straight away. No email is sent. Save the recovery code shown once, because it is the only way to reset a forgotten password. On a shared laptop, never save the password in the browser and always sign out when you finish.", "/account?mode=signup", "Create account"],
  ["04", "Learn Python from scratch", "Computer Programming I assumes no prior coding. Early exercises are script-style input and output tasks, repetition packs give you several tries at each idea, and functions arrive only after the basics.", "/lessons", "Start Programming I"],
  ["05", "Save data on your first Python run", "The first run downloads about 13 MB of Python runtime files, then your browser caches them. On metered data, use Wi-Fi for that first run if you can. Reading and writing code before pressing Run uses far less.", "/coding-lab", "Open Coding Laboratory"],
  ["06", "Build your first website", "Use the counter starter in Campus Code and test the phone, tablet and desktop views. The symbol toolbar helps with quotes and brackets on a phone keyboard.", "/ide", "Open Campus Code"],
  ["07", "Leave the browser when ready", "After Programming I, install Python on a real computer, learn the terminal, run .py files, use VS Code, and make your first Git commit.", "/courses/leave-browser", "Open the bridge module"],
  ["08", "Set up my semester", "Add your real course codes, credit units and exam dates. Campus then shows syllabus coverage per course, recommends what to study today, and builds your planner around exam dates.", "/semester", "Set up my semester"],
  ["09", "Back up your work", "Your workspace saves on this device. Export important work and create a cloud backup on the account page to continue across devices. On a shared device, sign out and do not leave downloads or saved passwords behind.", "/account", "Student account"],
  ["10", "Connect with classmates", "Ask focused questions, share projects and request feedback in the student community.", "/community", "Open community"],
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

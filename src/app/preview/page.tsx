import type { Metadata } from "next";
import Link from "next/link";
import CodeRunner from "@/components/CodeRunner";

export const metadata: Metadata = { title: "Sample lesson: your first program", description: "Run your first Python program in the browser before creating a Lordic Campus account." };

export default function Preview() {
  return (
    <article className="mx-auto max-w-3xl space-y-5">
      <p className="text-xs font-semibold uppercase tracking-widest text-ink-500">Public sample · Programming foundations · No account needed</p>
      <h1 className="h1">Your first program</h1>
      <section className="card">
        <h2 className="h2">Print, input, and a variable</h2>
        <p className="mt-3 leading-7">A program is a list of instructions the computer follows in order. <code>print()</code> shows text on the screen. <code>input()</code> waits for typed text. A variable is a name that refers to a value, so <code>name</code> can remember what was typed and use it on the next line.</p>
        <p className="mt-3 leading-7">Edit the code, change the input below it, then press Run. Your code runs in an isolated browser sandbox. It cannot read your Campus account, saved workspace, cookies, or files, and nothing is sent to a server.</p>
        <div className="mt-4">
          <CodeRunner initial={'name = input()\nscore = 40\nscore = score + 10\nprint("Hello,", name)\nprint("Your score is", score)\n'} stdin="Ada" rows={7} />
        </div>
        <h3 className="h3 mt-5">Try these small changes</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 leading-7">
          <li>Change the input from Ada to your own name and run again.</li>
          <li>Change 40 to 20 and 10 to 5. Predict the score before you run.</li>
          <li>Remove one quote mark, run, and read the error. The last line names the problem, and the line number shows where Python stopped.</li>
        </ul>
        <details className="mt-3"><summary className="cursor-pointer font-medium">Reveal the prediction answer</summary><p className="mt-2">Starting at 20 and adding 5 prints a score of 25. The right side of the assignment is worked out first, then the name score refers to the new value.</p></details>
      </section>
      <section className="card">
        <h2 className="h2">You just ran real Python</h2>
        <p className="muted mt-2">That tiny win is lesson one thinking: input, processing, output. A free account opens the beginner on-ramp, Programming I, repetition packs, exercises with automated tests, the code editor and the student community. Create the account and you are signed in straight away.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link href="/account?mode=signup" className="btn btn-primary">Create free account</Link>
          <Link href="/getting-started" className="btn">See the beginner path</Link>
        </div>
      </section>
    </article>
  );
}

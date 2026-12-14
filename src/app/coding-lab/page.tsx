"use client";
import Link from "next/link";
import { SQL_LABS } from "@/data/sql-labs";
import { EXERCISES } from "@/data/exercises";
import { CATALOGUE_COUNTS } from "@/data/catalogue-counts";
import { PageHeader, Badge, ProgressBar } from "@/components/ui";
import CodeRunner from "@/components/CodeRunner";
import { useStore } from "@/lib/store";

export default function CodingLab() {
  const { state } = useStore();
  const passed = EXERCISES.filter((e) => state.exercises[e.id]?.passed).length;
  return (
    <div>
      <PageHeader title="Coding Laboratory" subtitle="Choose a language, practise programming on your device and get automated test feedback." />
      <section className="mb-6 rounded-2xl bg-ink-900 p-5 text-white"><p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Project workspace</p><h2 className="mt-2 font-serif text-2xl">Campus Code IDE</h2><p className="mt-2 text-sm text-ink-100">Build your own HTML, CSS and JavaScript projects with a file editor, interactive previews, console and automatic saving.</p><Link href="/ide" className="btn btn-gold mt-4">Open code editor →</Link></section>
      <section className="card mb-6 border-gold-300 bg-gold-50"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="h2">JavaScript laboratory</h2><p className="muted mt-1">{CATALOGUE_COUNTS.javascriptLabs} lessons and challenges, from variables to asynchronous functions.</p></div><Link href="/coding-lab/javascript" className="btn btn-gold">Learn JavaScript →</Link></div></section>
      <section className="card mb-6 border-gold-300 bg-gold-50"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="h2">SQL laboratory</h2><p className="muted mt-1">{SQL_LABS.filter(l=>state.sql[l.id]?.passed).length}/{SQL_LABS.length} challenges passed · Real SQLite queries and result tables.</p></div><Link href="/coding-lab/sql" className="btn btn-gold">Learn SQL →</Link></div></section>
      <section className="card mb-6 border-gold-300 bg-gold-50"><h2 className="h2 mb-1">Expert coding laboratories</h2><p className="muted mb-3">{CATALOGUE_COUNTS.expertLabs} graded challenges with hidden tests, hints and reference solutions, all in your browser.</p><div className="grid gap-3 sm:grid-cols-2">
        <Link href="/coding-lab/react" className="card-tight block"><p className="font-semibold">React laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.reactLabs} component challenges, real React rendered and DOM-tested in a sandbox.</p></Link>
        <Link href="/coding-lab/node" className="card-tight block"><p className="font-semibold">Node.js laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.nodeLabs} API challenges with mock requests, middleware, auth and CRUD.</p></Link>
        <Link href="/coding-lab/typescript" className="card-tight block"><p className="font-semibold">TypeScript laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.typescriptLabs} challenges checked by the strict compiler, plus runtime tests.</p></Link>
        <Link href="/coding-lab/tailwind" className="card-tight block"><p className="font-semibold">Tailwind laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.tailwindLabs} layout challenges with computed-style feedback at real widths.</p></Link>
        <Link href="/coding-lab/saas" className="card-tight block"><p className="font-semibold">SaaS laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.saasLabs} logic challenges: tenancy, roles, webhooks, limits and metering.</p></Link>
        <Link href="/coding-lab/mcp" className="card-tight block"><p className="font-semibold">MCP laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.mcpLabs} logic challenges: validation, scopes, redaction and JSON-RPC.</p></Link>
        <Link href="/coding-lab/devops" className="card-tight block"><p className="font-semibold">DevOps laboratory</p><p className="muted mt-1">{CATALOGUE_COUNTS.devopsLabs} logic challenges: env, health, retries, cache and alerts.</p></Link>
      </div></section>
      <section className="card mb-6"><h2 className="h2 mb-3">Engineering studios</h2><div className="grid gap-3 sm:grid-cols-2"><Link href="/coding-lab/frontend" className="card-tight block"><p className="font-semibold">Frontend studio</p><p className="muted mt-1">HTML, CSS, responsive previews and portfolio practice.</p></Link><Link href="/coding-lab/algorithms" className="card-tight block"><p className="font-semibold">Algorithm visualizer</p><p className="muted mt-1">Trace searching and sorting, compare operation counts.</p></Link><Link href="/coding-lab/structures" className="card-tight block"><p className="font-semibold">Data structures</p><p className="muted mt-1">Interactive stacks, queues and trees.</p></Link><Link href="/coding-lab/typescript" className="card-tight block"><p className="font-semibold">TypeScript workshop</p><p className="muted mt-1">Type reasoning, worked examples and practice.</p></Link><Link href="/coding-lab/design" className="card-tight block"><p className="font-semibold">System design</p><p className="muted mt-1">Architecture decisions, failure scenarios and design proposals.</p></Link></div></section>
      <section className="card mb-6">
        <h2 className="h2 mb-1">Python playground</h2>
        <p className="muted mb-3">Experiment freely. Code runs inside an isolated Web Worker with a time limit, never on a server.</p>
        <CodeRunner initial={'# Try anything here\nname = input("Your name: ")\nprint("Hello,", name)\nfor i in range(3):\n    print(i * i)\n'} stdin="Ada" rows={9} />
      </section>
      <section className="card">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h2 className="h2">Python exercises and repetition packs</h2><div className="w-64"><div className="mb-1 flex justify-between text-xs text-ink-500"><span>Passed</span><span>{passed}/{EXERCISES.length}</span></div><ProgressBar value={(passed / EXERCISES.length) * 100} /></div></div>
        <ul className="divide-y divide-ink-100">
          {EXERCISES.map((e) => {
            const st = state.exercises[e.id];
            return (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div><Link className="font-medium underline-offset-2 hover:underline" href={`/coding-lab/${e.id}`}>{e.title}</Link><p className="text-xs text-ink-500">{e.difficulty}{e.pack ? ` · ${e.pack}` : ""} · {e.tests.length} tests</p></div>
                {st?.passed ? <Badge tone="green">Passed</Badge> : st?.attempts ? <Badge tone="amber">{st.bestPassed}/{st.total} tests</Badge> : <Badge>Not attempted</Badge>}
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

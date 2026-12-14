"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { EXPERT_TRACKS, labsForTrack, type ExpertLab, type ExpertTrack } from "@/data/expert-labs";
import { useStore, type JsProgress } from "@/lib/store";
import { Badge, Loading, ProgressBar } from "@/components/ui";
import { Editor } from "@/components/CodeRunner";

type Row = { passed: boolean; error: string };

function transpile(source: string, jsx: boolean): Promise<{ diagnostics: { line: number; column: number; message: string; code: number }[]; javascript: string }> {
  return new Promise((resolve, reject) => {
    let worker: Worker;
    try {
      worker = new Worker(new URL("../lib/typescript-check.worker.ts", import.meta.url));
    } catch {
      reject(new Error("This browser could not load the TypeScript compiler."));
      return;
    }
    const timer = setTimeout(() => { worker.terminate(); reject(new Error("Type checking timed out. Try shorter code.")); }, 30000);
    worker.onmessage = (e) => {
      clearTimeout(timer); worker.terminate();
      if (e.data?.error) reject(new Error(String(e.data.error)));
      else resolve(e.data);
    };
    worker.onerror = () => { clearTimeout(timer); worker.terminate(); reject(new Error("TypeScript worker could not start.")); };
    worker.postMessage({ id: 1, source, jsx });
  });
}

let reactBundleCache: string | null = null;
async function reactBundle(): Promise<string> {
  if (reactBundleCache) return reactBundleCache;
  const response = await fetch("/vendor/react-lab.js");
  if (!response.ok) throw new Error("React runtime unavailable.");
  reactBundleCache = await response.text();
  return reactBundleCache;
}

function runInSandbox(track: ExpertTrack, code: string, tests: ExpertLab["tests"], width: number, host: HTMLElement, bundle?: string): Promise<Row[]> {
  return new Promise((resolve, reject) => {
    const id = crypto.randomUUID();
    const frame = document.createElement("iframe");
    frame.title = "Isolated expert lab runner";
    frame.setAttribute("sandbox", "allow-scripts");
    frame.src = "/expert-sandbox.html";
    frame.style.cssText = `position:fixed;left:-10000px;top:0;width:${width}px;height:700px;border:0;visibility:hidden`;
    const cleanup = () => { window.removeEventListener("message", listener); frame.remove(); };
    const timer = setTimeout(() => { cleanup(); reject(new Error("The runner timed out. Check for an infinite loop, then retry.")); }, 15000);
    const listener = (event: MessageEvent) => {
      if (event.source !== frame.contentWindow || event.origin !== "null") return;
      const data = event.data;
      if (!data || data.kind !== "lordic-expert-result" || data.id !== id) return;
      clearTimeout(timer); cleanup();
      if (typeof data.error === "string") { reject(new Error(data.error.slice(0, 500))); return; }
      if (!Array.isArray(data.rows) || data.rows.length !== tests.length) { reject(new Error("Invalid runner response.")); return; }
      resolve(data.rows.map((r: Row) => ({ passed: !!r.passed, error: String(r.error ?? "").slice(0, 500) })));
    };
    window.addEventListener("message", listener);
    frame.onload = () => frame.contentWindow?.postMessage({ kind: "lordic-expert-run", id, track, code, tests, reactBundle: bundle }, "*");
    host.append(frame);
  });
}

export default function ExpertLabs({ track }: { track: ExpertTrack }) {
  const { state, ready, update } = useStore();
  const labs = labsForTrack(track);
  const meta = EXPERT_TRACKS[track];
  const [selected, setSelected] = useState<string | null>(null);
  if (!ready) return <Loading />;
  const lab = labs.find((l) => l.id === selected) ?? labs.find((l) => !state.expert[l.id]?.passed) ?? labs[0];
  const passed = labs.filter((l) => state.expert[l.id]?.passed).length;
  return (
    <div className="space-y-5">
      <section className="rounded-2xl bg-ink-900 p-5 text-white sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">Programming laboratory / {meta.title}</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold">{meta.heading}</h1>
        <p className="mt-2 max-w-2xl text-ink-100">{meta.blurb}</p>
        <p className="mb-2 mt-5 text-sm">{passed}/{labs.length} labs passed</p>
        <ProgressBar value={(passed / labs.length) * 100} label={`${meta.title} passed`} />
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <Link href={`/courses/${meta.courseId}`} className="underline">{meta.courseTitle}</Link>
          <Link href="/coding-lab" className="underline">All labs</Link>
        </div>
      </section>
      <div className="grid min-w-0 gap-4 xl:grid-cols-[250px_minmax(0,1fr)]">
        <nav className="card self-start" aria-label={meta.title}>
          <h2 className="h3 mb-3">Lab sequence</h2>
          <label className="block xl:hidden">
            <span className="sr-only">Choose a lab</span>
            <select className="input" value={lab.id} onChange={(e) => setSelected(e.target.value)}>
              {labs.map((l) => <option key={l.id} value={l.id}>{l.title}{state.expert[l.id]?.passed ? " (passed)" : ""}</option>)}
            </select>
          </label>
          <ol className="hidden space-y-2 xl:block">
            {labs.map((l) => (
              <li key={l.id}>
                <button type="button" aria-current={l.id === lab.id ? "step" : undefined} onClick={() => setSelected(l.id)} className={`w-full rounded-lg border p-3 text-left text-sm ${l.id === lab.id ? "border-gold-500 bg-gold-50" : "border-ink-100 hover:bg-ink-50"}`}>
                  <span className="block font-medium">{l.title}</span>
                  <span className="text-xs text-ink-500">{state.expert[l.id]?.passed ? "Passed" : state.expert[l.id]?.attempts ? "Attempted" : "Not attempted"}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
        <Lab
          key={lab.id}
          lab={lab}
          saved={state.expert[lab.id]}
          onSave={(change) => { setSelected(lab.id); update((s) => ({ ...s, expert: { ...s.expert, [lab.id]: { ...(s.expert[lab.id] ?? { code: lab.starter, attempts: 0, best: 0, passed: false }), ...change } } })); }}
          onNext={() => { setSelected(labs[labs.indexOf(lab) + 1]?.id ?? lab.id); window.scrollTo({ top: 0, behavior: "auto" }); }}
          hasNext={labs.indexOf(lab) < labs.length - 1}
        />
      </div>
      <p className="muted">{meta.note} Results are formative and client-scored, not independently certified. Additional cases are hidden from the interface, not from the source code. Never enter credentials or personal information.</p>
    </div>
  );
}

function Lab({ lab, saved, onSave, onNext, hasNext }: { lab: ExpertLab; saved?: JsProgress; onSave: (p: Partial<JsProgress>) => void; onNext: () => void; hasNext: boolean }) {
  const [code, setCode] = useState(saved?.code ?? lab.starter);
  const [busy, setBusy] = useState(false);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [diagnostics, setDiagnostics] = useState<string[]>([]);
  const [hints, setHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [preview, setPreview] = useState<{ key: number; code: string; bundle?: string } | null>(null);
  const host = useRef<HTMLDivElement>(null);
  const previewFrame = useRef<HTMLIFrameElement>(null);

  async function prepare(): Promise<string> {
    if (lab.track !== "typescript") {
      const missing = (lab.requires ?? []).filter((pattern) => !new RegExp(pattern).test(code));
      if (missing.length) throw new Error("A required construct from the prompt is missing. Check the challenge wording and hints.");
    }
    if (lab.track === "react") {
      const out = await transpile(code, true);
      if (out.diagnostics.length) throw new Error(out.diagnostics.map((d) => `Line ${d.line}: ${d.message}`).join(" "));
      return out.javascript;
    }
    if (lab.track === "typescript") {
      const missing = (lab.requires ?? []).filter((pattern) => !new RegExp(pattern).test(code));
      const out = await transpile(code, false);
      const problems = [
        ...out.diagnostics.map((d) => `Line ${d.line}, column ${d.column} · TS${d.code}: ${d.message}`),
        ...missing.map(() => "A required TypeScript construct from the prompt is missing. Check the challenge wording and hints."),
      ];
      setDiagnostics(problems);
      if (problems.length) throw new Error("Type check failed. Fix the problems above, then run again.");
      return out.javascript;
    }
    return code;
  }

  async function run() {
    if (busy || !code.trim() || code.length > 20000 || !host.current) return;
    setBusy(true); setRows(null); setError(""); setDiagnostics([]);
    try {
      const prepared = await prepare();
      const groups = new Map<number, number[]>();
      lab.tests.forEach((t, i) => {
        const width = t.width ?? 900;
        groups.set(width, [...(groups.get(width) ?? []), i]);
      });
      const all: Row[] = new Array(lab.tests.length);
      for (const [width, indexes] of groups) {
        const groupRows = await runInSandbox(lab.track, prepared, indexes.map((i) => lab.tests[i]), width, host.current, lab.track === "react" ? await reactBundle() : undefined);
        indexes.forEach((testIndex, j) => { all[testIndex] = groupRows[j]; });
      }
      setRows(all);
      const score = all.filter((r) => r.passed).length;
      onSave({ code, attempts: (saved?.attempts ?? 0) + 1, best: Math.max(saved?.best ?? 0, score), passed: !!saved?.passed || score === lab.tests.length });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Runner failed.");
      onSave({ code, attempts: (saved?.attempts ?? 0) + 1 });
    } finally {
      setBusy(false);
    }
  }

  async function showPreview() {
    if (busy) return;
    setBusy(true); setError("");
    try {
      const prepared = await prepare();
      setPreview({ key: Date.now(), code: prepared, bundle: lab.track === "react" ? await reactBundle() : undefined });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Preview failed.");
    } finally {
      setBusy(false);
    }
  }

  const score = rows?.filter((r) => r.passed).length ?? 0;
  return (
    <article className="min-w-0 space-y-4">
      <div ref={host} aria-hidden="true" />
      <section className="card">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="gold">{EXPERT_TRACKS[lab.track].title}</Badge>
          {saved?.passed && <Badge tone="green">Passed</Badge>}
          <Badge>{lab.tests.length} tests</Badge>
        </div>
        <h2 className="h2 mt-3">{lab.title}</h2>
        <p className="mt-3 leading-7">{lab.lesson}</p>
        <h3 className="h3 mt-5">Your challenge</h3>
        <p className="mt-2 leading-6">{lab.prompt}</p>
        <ul className="mt-4 space-y-2">
          {lab.tests.filter((t) => !t.hidden).map((t) => (
            <li key={t.name} className="rounded-lg bg-ink-50 p-3 text-sm">{t.name}{t.width ? ` · ${t.width}px viewport` : ""}{t.dark ? " · dark mode" : ""}</li>
          ))}
          <li className="rounded-lg bg-ink-50 p-3 text-sm">Plus {lab.tests.filter((t) => t.hidden).length} additional hidden case{lab.tests.filter((t) => t.hidden).length === 1 ? "" : "s"}.</li>
        </ul>
      </section>
      <section className="card">
        <h3 className="h3">Your code</h3>
        <div className="mt-3 overflow-hidden rounded-xl">
          <Editor value={code} onChange={(v) => { setCode(v); setRows(null); }} rows={14} label={`${lab.title} code editor`} />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn btn-gold" disabled={busy || !code.trim()} onClick={run}>{busy ? "Running…" : "Run tests"}</button>
          {(lab.track === "react" || lab.track === "tailwind") && <button className="btn" disabled={busy || !code.trim()} onClick={showPreview}>Preview</button>}
          <button className="btn" disabled={busy} onClick={() => onSave({ code })}>Save draft</button>
          <button className="btn" disabled={busy} onClick={() => { setCode(lab.starter); setRows(null); setPreview(null); }}>Reset editor</button>
        </div>
        {preview && (
          <div className="mt-4 overflow-hidden rounded-xl border border-ink-100">
            <p className="bg-ink-50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Live preview, isolated sandbox</p>
            <iframe
              key={preview.key}
              ref={previewFrame}
              title={`${lab.title} preview`}
              sandbox="allow-scripts"
              src="/expert-sandbox.html"
              className="h-72 w-full bg-white"
              onLoad={() => previewFrame.current?.contentWindow?.postMessage({ kind: "lordic-expert-run", id: `preview-${preview.key}`, track: lab.track, code: preview.code, tests: [], preview: true, reactBundle: preview.bundle }, "*")}
            />
          </div>
        )}
        <div aria-live="polite" className="mt-4">
          {diagnostics.length > 0 && (
            <ul className="mb-3 space-y-2">
              {diagnostics.map((d, i) => <li key={i} className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{d}</li>)}
            </ul>
          )}
          {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}
          {rows && (
            <>
              <p className="font-semibold">{score}/{lab.tests.length} tests passed{score === lab.tests.length ? ". Lab complete." : ""}</p>
              <ol className="mt-2 space-y-2">
                {rows.map((r, i) => (
                  <li key={i} className={`rounded-lg border p-3 text-sm ${r.passed ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"}`}>
                    <strong>{lab.tests[i].hidden ? "Additional case" : lab.tests[i].name}: {r.passed ? "Passed" : "Failed"}</strong>
                    {!r.passed && r.error && <p className="mt-1 break-words">{r.error}</p>}
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
        <p className="muted mt-3">Attempts: {saved?.attempts ?? 0} · Best: {saved?.best ?? 0}/{lab.tests.length}</p>
      </section>
      <section className="card">
        <h3 className="h3">Stuck? Get a hint.</h3>
        <div className="mt-3 space-y-2">
          {lab.hints.slice(0, hints).map((h) => <p className="rounded-lg bg-gold-50 p-3 text-sm" key={h}>{h}</p>)}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button className="btn" disabled={hints >= lab.hints.length} onClick={() => setHints((h) => h + 1)}>Show next hint</button>
          <button className="btn" disabled={showSolution || hints < lab.hints.length} onClick={() => setShowSolution(true)}>Reveal reference solution</button>
        </div>
        {showSolution && <pre className="code mt-3 overflow-x-auto"><code>{lab.solution}</code></pre>}
      </section>
      {hasNext && <button className="btn btn-primary" onClick={onNext}>Next lab →</button>}
    </article>
  );
}

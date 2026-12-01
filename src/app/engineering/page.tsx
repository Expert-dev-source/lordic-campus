"use client";
import { useState } from "react";
import Link from "next/link";
import { UNITS, scoreUnit, type Unit } from "@/data/engineering-path";
import { useStore } from "@/lib/store";
import { Badge, Loading, ProgressBar } from "@/components/ui";

export default function EngineeringPath() {
  const { state, ready, update } = useStore();
  const [selected, setSelected] = useState<string | null>(null);
  if (!ready) return <Loading />;
  const progress = state.engineering;
  const next = UNITS.find(u => !progress[u.id]?.passed || !progress[u.id]?.reviewed || !progress[u.id]?.evidence?.trim()) ?? UNITS[0];
  const unit = UNITS.find(u => u.id === selected) ?? next;
  const passed = UNITS.filter(u => progress[u.id]?.passed).length;
  const reviewed = UNITS.filter(u => progress[u.id]?.reviewed && progress[u.id]?.evidence?.trim()).length;
  return <div className="space-y-6">
    <section className="rounded-2xl bg-ink-900 p-5 text-white sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-gold-300">The engineering journey</p>
      <h1 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl">From your first line of code to your first real product.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-100 sm:text-base">Learn the concepts, check your understanding, then build something that proves what you know. No prior experience required for the first unit.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div><p className="mb-2 text-sm">Knowledge checks passed: {passed}/{UNITS.length}</p><ProgressBar value={passed / UNITS.length * 100} label="Knowledge checks passed" /></div>
        <div><p className="mb-2 text-sm">Practice self-reviewed: {reviewed}/{UNITS.length}</p><ProgressBar value={reviewed / UNITS.length * 100} label="Self-reviewed practice" /></div>
      </div>
    </section>
    <div className="grid min-w-0 gap-5 xl:grid-cols-[280px_minmax(0,1fr)]">
      <section className="card min-w-0 self-start" aria-label="Learning sequence">
        <h2 className="h3 mb-3">Your learning sequence</h2>
        <label className="block xl:hidden"><span className="sr-only">Choose a learning unit</span><select className="input" value={unit.id} onChange={e=>setSelected(e.target.value)}>{UNITS.map((item,i)=><option key={item.id} value={item.id}>{i+1}. {item.title}</option>)}</select></label>
        <ol className="hidden space-y-2 xl:block">
          {UNITS.map((item, index) => {
            const p = progress[item.id];
            return <li key={item.id}><button type="button" aria-current={item.id === unit.id ? "step" : undefined} onClick={() => setSelected(item.id)} className={`w-full rounded-xl border p-3 text-left text-sm transition ${item.id === unit.id ? "border-gold-500 bg-gold-50" : "border-ink-100 hover:bg-ink-50"}`}>
              <span className="block font-semibold">{String(index+1).padStart(2,"0")} · {item.title}</span>
              <span className="mt-1 block text-xs text-ink-500">{p?.passed ? "Knowledge check passed" : "Knowledge check pending"} · {p?.reviewed && p.evidence?.trim() ? "Practice reviewed" : "Practice pending"}</span>
            </button></li>;
          })}
        </ol>
      </section>
      <div className="min-w-0">
        <UnitView key={unit.id} unit={unit} index={UNITS.indexOf(unit)} saved={progress[unit.id]} onSave={(change) => { setSelected(unit.id); update(s => ({...s, engineering:{...s.engineering,[unit.id]:{...(s.engineering[unit.id] ?? {passed:false,best:0,evidence:"",reviewed:false,at:Date.now()}),...change}}})); }} onNext={() => {setSelected(UNITS[UNITS.indexOf(unit)+1]?.id ?? unit.id);window.scrollTo({top:0,behavior:"auto"});}} />
      </div>
    </div>
    <p className="muted">Knowledge checks are formative and browser-scored. Practical evidence is self-reviewed, not independently verified. This is a supplementary professional learning path, not an accredited degree or a guarantee of employment. Progress remains in this browser by default; sign in to enable cloud backup or export a copy in Settings. Some tasks require a computer and external development tools.</p>
  </div>;
}

type Saved = { passed: boolean; best: number; evidence: string; reviewed: boolean; at: number };
function UnitView({ unit, index, saved, onSave, onNext }: { unit: Unit; index: number; saved?: Saved; onSave: (change: Partial<Saved>) => void; onNext: () => void }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [result, setResult] = useState<Record<number, number> | null>(null);
  const [evidence, setEvidence] = useState(saved?.evidence ?? "");
  const [criteria, setCriteria] = useState<boolean[]>(unit.criteria.map(() => false));
  const [savedNotice, setSavedNotice] = useState(false);
  const complete = unit.questions.every((_, i) => typeof answers[i] === "number");
  const score = result ? scoreUnit(unit,result) : null;
  return <article className="space-y-4">
    <section className="card">
      <div className="flex flex-wrap items-center gap-2"><Badge tone="gold">Unit {index+1} of {UNITS.length}</Badge><Badge>Approx. {unit.minutes} min</Badge>{saved?.passed && <Badge tone="green">Knowledge check passed</Badge>}</div>
      <h2 className="h2 mt-3">{unit.title}</h2>
      <p className="mt-2 font-medium">{unit.outcome}</p>
      <h3 className="h3 mt-6">01 / Learn</h3>
      <p className="mt-3 leading-7">{unit.lesson}</p>
      <h3 className="h3 mt-6">Worked example</h3>
      <pre className="code whitespace-pre-wrap break-words"><code>{unit.example}</code></pre>
      <div className="mt-4 flex flex-wrap gap-2">{unit.links.map(l => l.href.startsWith("/") ? <Link key={l.href} className="btn btn-sm" href={l.href}>{l.label}</Link> : <a key={l.href} className="btn btn-sm" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</div>
    </section>
    <section className="card">
      <h3 className="h3">02 / Check your understanding</h3>
      <p className="muted mt-1">Answer every question correctly to pass. Retry as often as you need.</p>
      <form onSubmit={e => {e.preventDefault(); if (!complete) return; const n=scoreUnit(unit,answers); setResult({...answers}); onSave({best:Math.max(saved?.best ?? 0,n),passed:!!saved?.passed || n===unit.questions.length,at:Date.now()});}}>
        {unit.questions.map((question,i) => <fieldset key={i} className="mt-5 space-y-2"><legend className="font-semibold text-sm">{i+1}. {question.prompt}</legend>
          {question.options.map((option,j) => <label key={j} className="flex cursor-pointer items-start gap-3 rounded-lg border border-ink-100 p-3 text-sm hover:bg-ink-50"><input type="radio" className="mt-0.5" name={`${unit.id}-q${i}`} checked={answers[i]===j} onChange={()=>{setAnswers(a=>({...a,[i]:j}));setResult(null);}} />{option}</label>)}
          {result && <p className={`text-sm ${result[i]===question.answer?"text-emerald-700":"text-red-700"}`}>{result[i]===question.answer?"Correct.":"Review: "+question.options[question.answer]+". "}{question.why}</p>}
        </fieldset>)}
        <button className="btn btn-primary mt-5" disabled={!complete} type="submit">Check answers</button>
        {score!==null && <p role="status" className="mt-3 text-sm font-medium">{score}/{unit.questions.length} correct. {score===unit.questions.length?"Passed.":"Review the explanations and retry."}</p>}
      </form>
    </section>
    <section className="card">
      <h3 className="h3">03 / Build and record evidence</h3>
      <p className="mt-3 leading-7">{unit.task}</p>
      <p className="muted mt-3">Before marking this practice self-reviewed, check your work against every criterion.</p>
      {unit.criteria.map((criterion,i)=><label className="mt-2 flex items-start gap-3 rounded-lg border border-ink-100 p-3 text-sm" key={criterion}><input type="checkbox" className="mt-0.5" checked={criteria[i]} onChange={e=>{setCriteria(a=>a.map((c,j)=>i===j?e.target.checked:c));setSavedNotice(false);}} />{criterion}</label>)}
      <label className="label mt-5" htmlFor="engineering-evidence">Your evidence (notes, code excerpt, or public repository reference)</label>
      <textarea id="engineering-evidence" className="input min-h-28" maxLength={4000} value={evidence} onChange={e=>{setEvidence(e.target.value);setSavedNotice(false);}} placeholder="Describe what you built, how you tested it and what you learned. Do not include secrets." />
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="btn" onClick={()=>{onSave({evidence:evidence.trim(),reviewed:false,at:Date.now()});setSavedNotice(true);}}>Save draft</button>
        <button className="btn btn-primary" disabled={!evidence.trim() || !criteria.every(Boolean)} onClick={()=>{onSave({evidence:evidence.trim(),reviewed:true,at:Date.now()});setSavedNotice(true);}}>Mark practice self-reviewed</button>
      </div>
      {savedNotice && <p className="muted mt-2" role="status">Saved in this browser.</p>}
      {saved?.reviewed && <p className="mt-2 text-sm text-emerald-700">Practice marked self-reviewed.</p>}
    </section>
    {index<UNITS.length-1 && <button className="btn btn-gold" onClick={onNext}>Next unit →</button>}
  </article>;
}

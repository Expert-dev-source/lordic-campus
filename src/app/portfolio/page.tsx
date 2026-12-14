"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader, Badge } from "@/components/ui";
import { useStore } from "@/lib/store";
import { portfolioSummary, PROOF_HONESTY } from "@/lib/proof";

export default function Portfolio() {
  const { state } = useStore();
  const summary = portfolioSummary(state);
  const [rec, setRec] = useState<{ code: string; isPublic: boolean } | null>(null);
  const [msg, setMsg] = useState("");
  useEffect(() => { fetch("/api/proof").then((r) => r.json()).then((d) => setRec((d.records ?? []).find((x: { subjectId: string }) => x.subjectId === "portfolio") ?? null)).catch(() => {}); }, []);
  async function save(isPublic: boolean, rotate = false) {
    setMsg("Saving...");
    const res = await fetch("/api/proof", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "portfolio", displayName: state.profile.name, evidence: summary, isPublic, rotate }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) { setMsg(d.error ?? "Could not save. Sign in and add your name in Settings."); return; }
    setRec(d.record); setMsg(isPublic ? "Public link is on. Anyone with the link can view it." : "Private. The public link no longer works.");
  }
  return (
    <div className="space-y-5">
      <PageHeader title="Portfolio proof" subtitle="Your completed subjects, projects, labs and best exam scores. Private by default, no email, no notes, no raw code." />
      <p className="card muted">{PROOF_HONESTY}</p>
      {msg && <p role="status" className="card">{msg}</p>}
      <section className="card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2"><h2 className="h2">Sharing</h2><Badge tone={rec?.isPublic ? "amber" : "green"}>{rec?.isPublic ? "Public link on" : "Private"}</Badge></div>
        <p className="muted">Sharing is off until you turn it on. Turning it off kills the public link immediately. Rotating creates a new link and kills the old one.</p>
        <div className="flex flex-wrap gap-2">
          {!rec?.isPublic && <button className="btn btn-gold" onClick={() => save(true)}>Turn on public link</button>}
          {rec?.isPublic && <><Link className="btn" href={`/portfolio/${rec.code}`}>View public portfolio</Link><button className="btn" onClick={() => navigator.clipboard?.writeText(`${location.origin}/portfolio/${rec.code}`)}>Copy link</button><button className="btn" onClick={() => save(false)}>Make private</button><button className="btn" onClick={() => save(true, true)}>Rotate link</button></>}
          {rec && !rec.isPublic && <button className="btn" onClick={() => save(false)}>Update saved snapshot</button>}
        </div>
      </section>
      <section className="grid gap-3 md:grid-cols-2">
        <article className="card"><h2 className="h2 mb-2">Completed subjects</h2>{summary.subjects.length ? <ul className="space-y-1 text-sm">{summary.subjects.map((s) => <li key={s.title}>{s.title} · {s.lessons} lessons</li>)}</ul> : <p className="muted">None yet. Finish every check in a subject to earn one.</p>}<Link className="btn mt-3" href="/certificates">Certificates</Link></article>
        <article className="card"><h2 className="h2 mb-2">Labs passed</h2><p className="muted">Python {summary.labs.python} · JavaScript {summary.labs.javascript} · SQL {summary.labs.sql} · Expert {summary.labs.expert}</p><h3 className="mt-3 font-semibold">Best exam scores</h3>{summary.bestExams.length ? <ul className="text-sm">{summary.bestExams.map((e, i) => <li key={i}>{e.examId}: {e.percent}%</li>)}</ul> : <p className="muted">No exam attempts yet.</p>}</article>
        <article className="card"><h2 className="h2 mb-2">Projects</h2>{summary.projects.length ? <ul className="space-y-1 text-sm">{summary.projects.map((p) => <li key={p.title}>{p.title}: {p.done}/{p.total} milestones</li>)}</ul> : <p className="muted">No project milestones yet.</p>}</article>
        <article className="card"><h2 className="h2 mb-2">IDE projects</h2>{summary.ideProjects.length ? <ul className="space-y-1 text-sm">{summary.ideProjects.map((n) => <li key={n}>{n}</li>)}</ul> : <p className="muted">No Campus Code projects yet.</p>}</article>
      </section>
    </div>
  );
}

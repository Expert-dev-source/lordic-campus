"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { PageHeader, Badge, ProgressBar } from "@/components/ui";
import { useStore } from "@/lib/store";
import { allSubjectProofs, HERO_STAGES, PROOF_HONESTY, stageProof } from "@/lib/proof";

type Rec = { code: string; subjectId: string; createdAt: string };
export default function Certificates() {
  const { state } = useStore();
  const [records, setRecords] = useState<Rec[]>([]);
  const [msg, setMsg] = useState("");
  const subjects = allSubjectProofs(state);
  const stages = HERO_STAGES.map((s) => stageProof(state, s.id)!).filter(Boolean);
  useEffect(() => { fetch("/api/proof").then((r) => r.json()).then((d) => setRecords(d.records ?? [])).catch(() => {}); }, []);
  async function issue(subjectId: string, title: string, passed: number, total: number) {
    setMsg("Issuing...");
    const res = await fetch("/api/proof", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action: "certificate", subjectId, displayName: state.profile.name, evidence: { title, passed, total, complete: true } }) });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) { setMsg(d.error ?? "Could not issue. Sign in and add your name in Settings."); return; }
    setRecords((r) => [d.record, ...r.filter((x) => x.subjectId !== subjectId)]);
    setMsg("Certificate issued. Open it to print or share the verification link.");
  }
  const card = (id: string, title: string, passed: number, total: number, complete: boolean, remaining: string[]) => {
    const rec = records.find((r) => r.subjectId === id);
    return (
      <article key={id} className="card space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-semibold">{title}</h3><Badge tone={complete ? "green" : "neutral"}>{complete ? "Complete" : `${passed}/${total}`}</Badge></div>
        <ProgressBar value={total ? (passed / total) * 100 : 0} label={`${title} progress`} />
        {!complete && <p className="muted text-sm">Remaining: {remaining.slice(0, 4).join(", ")}{remaining.length > 4 ? ` and ${remaining.length - 4} more` : ""}</p>}
        {complete && !rec && <button className="btn btn-gold" onClick={() => issue(id, title, passed, total)}>Issue certificate</button>}
        {rec && <div className="flex flex-wrap gap-2"><Link className="btn" href={`/verify/${rec.code}`}>View and print certificate</Link><button className="btn" onClick={() => navigator.clipboard?.writeText(`${location.origin}/verify/${rec.code}`)}>Copy verification link</button></div>}
      </article>
    );
  };
  return (
    <div className="space-y-6">
      <PageHeader title="Certificates" subtitle="Earned only when every lesson knowledge check in a subject is passed in full. No certificate for opening lessons." />
      <p className="card muted">{PROOF_HONESTY}</p>
      {!state.profile.name && <p className="card">Add your display name in <Link className="underline" href="/settings">Settings</Link> before issuing, so the certificate carries your name, never your email.</p>}
      {msg && <p role="status" className="card">{msg}</p>}
      <section className="space-y-3"><h2 className="h2">Hero stage certificates</h2><div className="grid gap-3 md:grid-cols-2">{stages.map((s) => card(s.id, s.title, s.passed, s.total, s.complete, s.subjects.filter((x) => !x.complete).map((x) => x.title)))}</div></section>
      <section className="space-y-3"><h2 className="h2">Subject certificates</h2><div className="grid gap-3 md:grid-cols-2">{subjects.map((s) => card(s.courseId, s.title, s.passed, s.total, s.complete, s.remaining))}</div></section>
    </div>
  );
}

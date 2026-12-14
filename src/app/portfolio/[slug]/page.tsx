import { notFound } from "next/navigation";
import { getByCode, publicProof } from "@/lib/proof-server";
import { PROOF_HONESTY } from "@/lib/proof";
export const dynamic = "force-dynamic";
export default async function PublicPortfolio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let rec = null;
  try { rec = await getByCode(slug); } catch { rec = null; }
  if (!rec || rec.kind !== "portfolio" || !rec.isPublic) notFound();
  const p = publicProof(rec!);
  const ev = p.evidence as { subjects?: { title: string; lessons: number }[]; projects?: { title: string; done: number; total: number }[]; ideProjects?: string[]; labs?: Record<string, number>; bestExams?: { examId: string; percent: number }[] };
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <header><p className="text-xs font-semibold uppercase tracking-widest text-gold-600">Lordic Campus portfolio</p><h1 className="h1 mt-1">{p.displayName}</h1><p className="muted mt-2">{PROOF_HONESTY}</p></header>
      <section className="card"><h2 className="h2 mb-2">Completed subjects</h2>{ev.subjects?.length ? <ul className="space-y-1 text-sm">{ev.subjects.map((s) => <li key={s.title}>{s.title} · {s.lessons} lessons</li>)}</ul> : <p className="muted">None recorded yet.</p>}</section>
      <section className="card"><h2 className="h2 mb-2">Labs and exams</h2><p className="muted">Python {ev.labs?.python ?? 0} · JavaScript {ev.labs?.javascript ?? 0} · SQL {ev.labs?.sql ?? 0} · Expert {ev.labs?.expert ?? 0}</p>{ev.bestExams?.length ? <ul className="mt-2 text-sm">{ev.bestExams.map((e, i) => <li key={i}>{e.examId}: {e.percent}%</li>)}</ul> : null}</section>
      <section className="card"><h2 className="h2 mb-2">Projects</h2>{ev.projects?.length ? <ul className="space-y-1 text-sm">{ev.projects.map((x) => <li key={x.title}>{x.title}: {x.done}/{x.total} milestones</li>)}</ul> : <p className="muted">No project milestones recorded.</p>}{ev.ideProjects?.length ? <p className="muted mt-2">IDE projects: {ev.ideProjects.join(", ")}</p> : null}</section>
    </div>
  );
}

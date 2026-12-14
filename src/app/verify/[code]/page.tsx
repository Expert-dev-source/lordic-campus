import { notFound } from "next/navigation";
import { getByCode, publicProof } from "@/lib/proof-server";
import { PROOF_HONESTY } from "@/lib/proof";
import PrintButton from "./PrintButton";
export const dynamic = "force-dynamic";
export default async function Verify({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  let rec = null;
  try { rec = await getByCode(code); } catch { rec = null; }
  if (!rec || rec.kind !== "certificate") notFound();
  const p = publicProof(rec!);
  const ev = p.evidence as { title?: string; passed?: number; total?: number };
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <article className="card space-y-4 border-2 border-gold-300 p-8 text-center print:shadow-none">
        <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">Lordic Campus</p>
        <h1 className="h1">Certificate of Completion</h1>
        <p className="muted">This record shows that</p>
        <p className="text-2xl font-bold">{p.displayName}</p>
        <p className="muted">completed every lesson knowledge check in</p>
        <p className="text-xl font-semibold">{ev.title ?? p.subjectId}</p>
        <p className="muted">{ev.passed}/{ev.total} lessons · Issued {new Date(p.createdAt).toLocaleDateString("en-GB")}</p>
        <p className="text-sm">Verification code: <strong>{p.code}</strong></p>
        <p className="text-sm">{p.hashValid ? "Record hash valid: unaltered since issue." : "Warning: record hash does not match."}</p>
        <p className="muted text-sm">{PROOF_HONESTY}</p>
      </article>
      <div className="flex gap-2 print:hidden"><PrintButton /></div>
    </div>
  );
}

import { isObject, readJson, reply, sameOrigin } from "@/lib/campus-cloud";
import { configured, requireUser } from "@/lib/campus-session";
import { getByCode, issueCertificate, listOwn, publicProof, setPortfolio } from "@/lib/proof-server";
import { COURSES } from "@/data/courses";
import { HERO_STAGES } from "@/lib/proof";
export const dynamic = "force-dynamic";
const cleanName = (v: unknown) => typeof v === "string" ? v.replace(/[<>\u0000-\u001f]/g, " ").trim().slice(0, 80) : "";
export async function GET(req: Request) {
  if (!configured()) return reply({ error: "Cloud is not configured." }, 503);
  const code = new URL(req.url).searchParams.get("code");
  try {
    if (code) {
      const rec = await getByCode(code);
      if (!rec || (rec.kind === "portfolio" && !rec.isPublic)) return reply({ error: "Record not found or not public." }, 404);
      return reply({ record: publicProof(rec) });
    }
    const user = await requireUser(req); if (!user) return reply({ error: "Sign in again." }, 401);
    return reply({ records: (await listOwn(user.id)).map(publicProof) });
  } catch { return reply({ error: "Proof service unavailable. The proof records migration may not be applied yet." }, 502); }
}
export async function POST(req: Request) {
  if (!configured()) return reply({ error: "Cloud is not configured." }, 503);
  if (!sameOrigin(req)) return reply({ error: "Invalid request origin." }, 403);
  try {
    const user = await requireUser(req); if (!user) return reply({ error: "Sign in again." }, 401);
    let body: unknown; try { body = await readJson(req, 32768); } catch { return reply({ error: "Invalid or oversized request." }, 400); }
    if (!isObject(body)) return reply({ error: "Invalid request." }, 400);
    const name = cleanName(body.displayName);
    if (!name) return reply({ error: "Add your display name in your profile first." }, 400);
    if (body.action === "certificate") {
      const subjectId = typeof body.subjectId === "string" ? body.subjectId : "";
      const known = COURSES.some((c) => c.id === subjectId) || HERO_STAGES.some((s) => s.id === subjectId);
      if (!known || !isObject(body.evidence) || body.evidence.complete !== true) return reply({ error: "Complete every lesson check for this subject first." }, 400);
      const evidence = { title: String(body.evidence.title ?? subjectId).slice(0, 160), passed: Number(body.evidence.passed) || 0, total: Number(body.evidence.total) || 0, complete: true };
      if (evidence.total <= 0 || evidence.passed < evidence.total) return reply({ error: "Evidence does not show completion." }, 400);
      return reply({ record: publicProof(await issueCertificate(user.id, subjectId, name, evidence)) });
    }
    if (body.action === "portfolio") {
      if (!isObject(body.evidence)) return reply({ error: "Invalid portfolio." }, 400);
      const raw = JSON.stringify(body.evidence);
      if (raw.includes("@") || raw.length > 20000) return reply({ error: "Portfolio must not contain email addresses." }, 400);
      return reply({ record: publicProof(await setPortfolio(user.id, name, body.evidence, body.isPublic === true, body.rotate === true)) });
    }
    return reply({ error: "Unknown action." }, 400);
  } catch { return reply({ error: "Proof service unavailable. The proof records migration may not be applied yet." }, 502); }
}

import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { fixtureMode, query, queryOne } from "./campus-db";

export type ProofRecord = { code: string; userId: string; kind: "certificate" | "portfolio"; subjectId: string; displayName: string; evidence: unknown; evidenceHash: string; isPublic: boolean; createdAt: string; revokedAt: string | null };
const fixture = new Map<string, ProofRecord>();
export const evidenceHash = (evidence: unknown) => createHash("sha256").update(JSON.stringify(evidence)).digest("hex");
export const newCode = (prefix: string) => `${prefix}-${randomBytes(9).toString("base64url")}`;
type Row = { code: string; user_id: string; kind: "certificate" | "portfolio"; subject_id: string; display_name: string; evidence: unknown; evidence_hash: string; is_public: boolean; created_at: string; revoked_at: string | null };
const map = (r: Row): ProofRecord => ({ code: r.code, userId: r.user_id, kind: r.kind, subjectId: r.subject_id, displayName: r.display_name, evidence: r.evidence, evidenceHash: r.evidence_hash, isPublic: r.is_public, createdAt: new Date(r.created_at).toISOString(), revokedAt: r.revoked_at ? new Date(r.revoked_at).toISOString() : null });

export async function issueCertificate(userId: string, subjectId: string, displayName: string, evidence: unknown): Promise<ProofRecord> {
  const existing = await findOwn(userId, "certificate", subjectId);
  if (existing && existing.evidenceHash === evidenceHash(evidence)) return existing;
  const rec: ProofRecord = { code: newCode("LC"), userId, kind: "certificate", subjectId, displayName, evidence, evidenceHash: evidenceHash(evidence), isPublic: true, createdAt: new Date().toISOString(), revokedAt: null };
  if (fixtureMode()) { fixture.set(rec.code, rec); return rec; }
  const rows = await query<Row>("insert into campus_private.campus_proof_records(code,user_id,kind,subject_id,display_name,evidence,evidence_hash,is_public) values($1,$2,$3,$4,$5,$6::jsonb,$7,true) returning *", [rec.code, userId, rec.kind, subjectId, displayName, JSON.stringify(evidence), rec.evidenceHash]);
  return map(rows[0]);
}
export async function findOwn(userId: string, kind: string, subjectId: string): Promise<ProofRecord | null> {
  if (fixtureMode()) return [...fixture.values()].find((r) => r.userId === userId && r.kind === kind && r.subjectId === subjectId && !r.revokedAt) ?? null;
  const row = await queryOne<Row>("select * from campus_private.campus_proof_records where user_id=$1 and kind=$2 and subject_id=$3 and revoked_at is null order by created_at desc limit 1", [userId, kind, subjectId]);
  return row ? map(row) : null;
}
export async function listOwn(userId: string): Promise<ProofRecord[]> {
  if (fixtureMode()) return [...fixture.values()].filter((r) => r.userId === userId && !r.revokedAt);
  const rows = await query<Row>("select * from campus_private.campus_proof_records where user_id=$1 and revoked_at is null order by created_at desc", [userId]);
  return rows.map(map);
}
export async function getByCode(code: string): Promise<ProofRecord | null> {
  if (!/^(LC|PF)-[A-Za-z0-9_-]{8,32}$/.test(code)) return null;
  if (fixtureMode()) { const r = fixture.get(code); return r && !r.revokedAt ? r : null; }
  const row = await queryOne<Row>("select * from campus_private.campus_proof_records where code=$1 and revoked_at is null", [code]);
  return row ? map(row) : null;
}
export async function setPortfolio(userId: string, displayName: string, evidence: unknown, isPublic: boolean, rotate: boolean): Promise<ProofRecord> {
  const existing = await findOwn(userId, "portfolio", "portfolio");
  const code = existing && !rotate ? existing.code : newCode("PF");
  const rec: ProofRecord = { code, userId, kind: "portfolio", subjectId: "portfolio", displayName, evidence, evidenceHash: evidenceHash(evidence), isPublic, createdAt: existing?.createdAt ?? new Date().toISOString(), revokedAt: null };
  if (fixtureMode()) { if (existing && rotate) fixture.delete(existing.code); fixture.set(code, rec); return rec; }
  if (existing && rotate) await query("update campus_private.campus_proof_records set revoked_at=now() where code=$1 and user_id=$2", [existing.code, userId]);
  if (existing && !rotate) {
    const rows = await query<Row>("update campus_private.campus_proof_records set display_name=$3,evidence=$4::jsonb,evidence_hash=$5,is_public=$6 where code=$1 and user_id=$2 returning *", [code, userId, displayName, JSON.stringify(evidence), rec.evidenceHash, isPublic]);
    return map(rows[0]);
  }
  const rows = await query<Row>("insert into campus_private.campus_proof_records(code,user_id,kind,subject_id,display_name,evidence,evidence_hash,is_public) values($1,$2,'portfolio','portfolio',$3,$4::jsonb,$5,$6) returning *", [code, userId, displayName, JSON.stringify(evidence), rec.evidenceHash, isPublic]);
  return map(rows[0]);
}
export const publicProof = (r: ProofRecord) => ({ code: r.code, kind: r.kind, subjectId: r.subjectId, displayName: r.displayName, evidence: r.evidence, evidenceHash: r.evidenceHash, isPublic: r.isPublic, createdAt: r.createdAt, hashValid: evidenceHash(r.evidence) === r.evidenceHash });

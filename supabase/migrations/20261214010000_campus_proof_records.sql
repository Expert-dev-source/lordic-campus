create table if not exists campus_private.campus_proof_records (
  code text primary key,
  user_id uuid not null references campus_private.campus_users(id) on delete cascade,
  kind text not null check (kind in ('certificate','portfolio')),
  subject_id text not null,
  display_name text not null,
  evidence jsonb not null,
  evidence_hash text not null,
  is_public boolean not null default false,
  created_at timestamptz not null default now(),
  revoked_at timestamptz
);
create index if not exists campus_proof_user_idx on campus_private.campus_proof_records(user_id, kind, subject_id);
create unique index if not exists campus_proof_one_portfolio_idx on campus_private.campus_proof_records(user_id) where kind='portfolio' and revoked_at is null;
revoke all on campus_private.campus_proof_records from public, anon, authenticated;

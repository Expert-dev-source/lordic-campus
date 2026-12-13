-- Operator account recovery for students locked out with no recovery code.
-- Run once in the Supabase SQL editor for the Campus project, before merging
-- the matching app release. The app reads must_change_password on sign-in.
begin;

alter table campus_private.campus_users
  add column if not exists must_change_password boolean not null default false;

create table if not exists campus_private.campus_operator_resets (
  id bigint generated always as identity primary key,
  operator_id uuid not null references campus_private.campus_users(id) on delete cascade,
  target_user_id uuid not null references campus_private.campus_users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create index if not exists campus_operator_resets_target_idx
  on campus_private.campus_operator_resets (target_user_id, created_at desc);

alter table campus_private.campus_operator_resets enable row level security;
revoke all on campus_private.campus_operator_resets from public, anon, authenticated;

commit;

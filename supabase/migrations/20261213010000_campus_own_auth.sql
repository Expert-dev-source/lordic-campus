-- Lordic Campus own email and password accounts.
-- Supabase stays the database host only. No Supabase Auth, no email sending.
-- Run once in the Supabase SQL editor for the Campus project, before merging
-- the matching app release. Existing cloud rows are preserved.
begin;

create schema if not exists campus_private;
revoke all on schema campus_private from public, anon, authenticated;

create table if not exists campus_private.campus_users (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 3 and 254 and email = lower(btrim(email))),
  password_hash text not null,
  recovery_code_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists campus_users_email_key on campus_private.campus_users (lower(email));

create table if not exists campus_private.campus_sessions (
  token_hash text primary key check (char_length(token_hash) = 64),
  user_id uuid not null references campus_private.campus_users(id) on delete cascade,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz
);
create index if not exists campus_sessions_user_idx on campus_private.campus_sessions (user_id, expires_at desc);

create table if not exists campus_private.campus_auth_attempts (
  id bigint generated always as identity primary key,
  kind text not null check (char_length(kind) <= 32),
  subject_hash text not null check (char_length(subject_hash) = 64),
  created_at timestamptz not null default now()
);
create index if not exists campus_auth_attempts_lookup_idx
  on campus_private.campus_auth_attempts (kind, subject_hash, created_at desc);

alter table campus_private.campus_users enable row level security;
alter table campus_private.campus_sessions enable row level security;
alter table campus_private.campus_auth_attempts enable row level security;
revoke all on campus_private.campus_users, campus_private.campus_sessions,
  campus_private.campus_auth_attempts from public, anon, authenticated;

-- Existing cloud tables pointed at Supabase Auth users. Keep every row,
-- drop those foreign keys, and point new rows at campus_users instead.
-- NOT VALID leaves legacy rows untouched while enforcing new writes.
do $$
declare c record;
begin
  for c in
    select con.conname, rel.relname as table_name, nsp.nspname as schema_name
    from pg_constraint con
    join pg_class rel on rel.oid = con.conrelid
    join pg_namespace nsp on nsp.oid = rel.relnamespace
    where con.contype = 'f'
      and con.confrelid = 'auth.users'::regclass
      and nsp.nspname in ('public', 'campus_private')
  loop
    execute format('alter table %I.%I drop constraint %I', c.schema_name, c.table_name, c.conname);
  end loop;
end $$;

do $$
declare
  target record;
  targets text[][] := array[
    ['public','student_workspaces','user_id','cascade'],
    ['public','project_peer_reviews','author_id','cascade'],
    ['public','project_peer_reviews','reviewer_id','cascade'],
    ['public','peer_review_blocks','owner_id','cascade'],
    ['public','peer_review_blocks','blocked_id','cascade'],
    ['public','peer_review_reports','reporter_id','cascade'],
    ['campus_private','review_daily_quota','user_id','cascade'],
    ['campus_private','foundation_exam_attempts','user_id','cascade'],
    ['campus_private','tutor_usage','user_id','cascade'],
    ['campus_private','campus_operators','user_id','cascade'],
    ['campus_private','content_reports','reporter_id','set null'],
    ['campus_private','peer_moderation','resolved_by','set null'],
    ['campus_private','community_posts','author_id','cascade'],
    ['campus_private','community_reports','reporter_id','cascade']
  ];
  i integer;
  constraint_name text;
begin
  for i in 1 .. array_length(targets, 1) loop
    if to_regclass(format('%I.%I', targets[i][1], targets[i][2])) is null then
      continue;
    end if;
    constraint_name := targets[i][2] || '_' || targets[i][3] || '_campus_user_fk';
    if not exists (select 1 from pg_constraint where conname = constraint_name) then
      execute format(
        'alter table %I.%I add constraint %I foreign key (%I) references campus_private.campus_users(id) on delete %s not valid',
        targets[i][1], targets[i][2], constraint_name, targets[i][3], targets[i][4]);
    end if;
  end loop;
end $$;

-- Policies and grants that trusted Supabase Auth JWTs are removed. The app
-- server connects directly and checks the session user on every query.
do $$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname from pg_policies
    where schemaname in ('public', 'campus_private')
      and (coalesce(qual, '') like '%auth.%' or coalesce(with_check, '') like '%auth.%')
  loop
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end $$;
revoke all on public.student_workspaces, public.project_peer_reviews,
  public.peer_review_blocks, public.peer_review_reports from public, anon, authenticated;

-- Peer review guard without Supabase Auth identity.
create or replace function campus_private.guard_review_request() returns trigger
language plpgsql security definer set search_path='' as $$
declare n integer; today date := (pg_catalog.now() at time zone 'UTC')::date;
begin
 if not exists(select 1 from campus_private.campus_users u where u.id=new.author_id)
    or not exists(select 1 from campus_private.campus_users u where u.id=new.reviewer_id) then
  raise exception 'Review request rejected' using errcode='42501';
 end if;
 if exists(select 1 from public.peer_review_blocks b where (b.owner_id=new.author_id and b.blocked_id=new.reviewer_id) or (b.owner_id=new.reviewer_id and b.blocked_id=new.author_id)) then
  raise exception 'Review request rejected' using errcode='42501';
 end if;
 insert into campus_private.review_daily_quota(user_id,day,requests) values(new.author_id,today,1)
 on conflict(user_id) do update set day=excluded.day,requests=case when campus_private.review_daily_quota.day=excluded.day then campus_private.review_daily_quota.requests+1 else 1 end
 where campus_private.review_daily_quota.day<>excluded.day or campus_private.review_daily_quota.requests<10 returning requests into n;
 if n is null then raise exception 'Daily review request limit reached' using errcode='P0001'; end if;
 return new;
end;
$$;
revoke all on function campus_private.guard_review_request() from public, anon, authenticated;

-- Foundation exams, keyed to the session user passed by the app server.
create or replace function campus_private.campus_foundation_exam_start(actor uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
declare a campus_private.foundation_exam_attempts%rowtype; ids integer[];
begin
 if actor is null or not exists(select 1 from campus_private.campus_users u where u.id=actor) then
  raise exception 'Authentication required' using errcode='42501';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(actor::text,83401));
 update campus_private.foundation_exam_attempts set status='expired' where user_id=actor and status='open' and expires_at<=now();
 select * into a from campus_private.foundation_exam_attempts where user_id=actor and status='open' order by started_at desc limit 1;
 if not found then
  if (select count(*) from campus_private.foundation_exam_attempts where user_id=actor and started_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC')>=3 then
   raise exception 'Daily assessment limit reached' using errcode='P0001';
  end if;
  select array_agg(q.id order by q.r) into ids from (select id,random() r from campus_private.foundation_exam_bank order by r limit 8) q;
  insert into campus_private.foundation_exam_attempts(user_id,question_ids,expires_at) values(actor,ids,now()+interval '15 minutes') returning * into a;
 end if;
 return jsonb_build_object('id',a.id,'expiresAt',a.expires_at,'questions',(select jsonb_agg(jsonb_build_object('id',q.id,'prompt',q.prompt,'options',q.options) order by u.ord) from unnest(a.question_ids) with ordinality u(id,ord) join campus_private.foundation_exam_bank q on q.id=u.id));
end $$;

create or replace function campus_private.campus_foundation_exam_submit(actor uuid, attempt_id uuid, answers jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare a campus_private.foundation_exam_attempts%rowtype; n integer;
begin
 if actor is null then raise exception 'Authentication required' using errcode='42501'; end if;
 select * into a from campus_private.foundation_exam_attempts where id=attempt_id and user_id=actor for update;
 if not found then raise exception 'Attempt not available' using errcode='42501'; end if;
 if a.status='submitted' then return jsonb_build_object('status',a.status,'score',a.score,'total',8); end if;
 if a.status='expired' or a.expires_at<=now() then
  update campus_private.foundation_exam_attempts set status='expired' where id=a.id;
  return jsonb_build_object('status','expired','score',null,'total',8);
 end if;
 if answers is null or jsonb_typeof(answers)<>'object' or octet_length(answers::text)>4096 then
  raise exception 'Invalid answers' using errcode='22023';
 end if;
 if exists(select 1 from jsonb_each(answers) j where not(j.key=any(array(select i::text from unnest(a.question_ids) i))) or jsonb_typeof(j.value)<>'number' or j.value::text not in('0','1','2')) then
  raise exception 'Invalid answers' using errcode='22023';
 end if;
 select count(*) into n from campus_private.foundation_exam_bank q where q.id=any(a.question_ids) and answers->>q.id::text=q.answer::text;
 update campus_private.foundation_exam_attempts set status='submitted',score=n,submitted_at=now() where id=a.id;
 return jsonb_build_object('status','submitted','score',n,'total',8);
end $$;

create or replace function campus_private.campus_foundation_exam_history(actor uuid) returns jsonb
language sql security definer set search_path='' stable as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',id,'startedAt',started_at,'expiresAt',expires_at,'status',case when status='open' and expires_at<=now() then 'expired' else status end,'score',score,'total',8) order by started_at desc),'[]'::jsonb)
 from (select * from campus_private.foundation_exam_attempts where user_id=actor order by started_at desc limit 20) a
$$;

create or replace function campus_private.campus_reserve_tutor_request(actor uuid) returns boolean
language plpgsql security definer set search_path='' as $$
declare today date:=(now() at time zone 'UTC')::date; n integer;
begin
 if actor is null or not exists(select 1 from campus_private.campus_users u where u.id=actor) then
  raise exception 'Authentication required' using errcode='42501';
 end if;
 insert into campus_private.tutor_usage(user_id,day,requests) values(actor,today,1)
 on conflict(user_id) do update set day=excluded.day,requests=case when campus_private.tutor_usage.day=excluded.day then campus_private.tutor_usage.requests+1 else 1 end
 where campus_private.tutor_usage.day<>excluded.day or campus_private.tutor_usage.requests<5 returning requests into n;
 if n is null then raise exception 'Daily student tutor limit reached' using errcode='P0001'; end if;
 insert into campus_private.tutor_global_usage(day,requests) values(today,1)
 on conflict(day) do update set requests=campus_private.tutor_global_usage.requests+1
 where campus_private.tutor_global_usage.requests<100 returning requests into n;
 if n is null then raise exception 'Daily campus tutor limit reached' using errcode='P0001'; end if;
 return true;
end $$;

create or replace function campus_private.campus_submit_content_report(actor uuid, location text, description text) returns boolean
language plpgsql security definer set search_path='' as $$
begin
 if actor is null or not exists(select 1 from campus_private.campus_users u where u.id=actor) then
  raise exception 'Authentication required' using errcode='42501';
 end if;
 if location is null or char_length(location)>200 or description is null or char_length(btrim(description)) not between 1 and 2000 then
  raise exception 'Invalid report' using errcode='22023';
 end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(actor::text,83402));
 if (select count(*) from campus_private.content_reports r where r.reporter_id=actor and r.created_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC')>=5 then
  raise exception 'Daily content report limit reached' using errcode='P0001';
 end if;
 insert into campus_private.content_reports(reporter_id,location,description) values(actor,btrim(location),btrim(description));
 return true;
end $$;

create or replace function campus_private.campus_operator_overview(actor uuid) returns jsonb
language plpgsql security definer set search_path='' as $$
begin
 if actor is null or not exists(select 1 from campus_private.campus_operators where user_id=actor) then
  raise exception 'Operator access required' using errcode='42501';
 end if;
 return jsonb_build_object(
  'students',(select count(*) from campus_private.campus_users),
  'workspaces',(select count(*) from public.student_workspaces),
  'assessments',(select count(*) from campus_private.foundation_exam_attempts where status='submitted'),
  'contentReports',(select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb) from (select id,location,description,created_at from campus_private.content_reports where resolved_at is null order by created_at desc limit 50) r),
  'peerReports',(select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb) from (select report_id,snapshot,created_at from campus_private.peer_moderation where resolved_at is null order by created_at desc limit 50) r));
end $$;

create or replace function campus_private.campus_operator_resolve(actor uuid, report_kind text, report_id uuid) returns boolean
language plpgsql security definer set search_path='' as $$
declare n integer;
begin
 if actor is null or not exists(select 1 from campus_private.campus_operators where user_id=actor) then
  raise exception 'Operator access required' using errcode='42501';
 end if;
 if report_kind='content' then
  update campus_private.content_reports r set resolved_at=now() where r.id=report_id and resolved_at is null;
 elsif report_kind='peer' then
  update campus_private.peer_moderation r set resolved_at=now(),resolved_by=actor where r.report_id=campus_operator_resolve.report_id and resolved_at is null;
 else
  raise exception 'Invalid report kind' using errcode='22023';
 end if;
 get diagnostics n=row_count;
 return n=1;
end $$;

create or replace function campus_private.campus_community(actor uuid, action text, payload jsonb default '{}'::jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare channel_name text; message text; alias text; target uuid;
  p campus_private.community_posts%rowtype; rid uuid; is_operator boolean;
  page_offset integer; result jsonb;
begin
 if actor is null or not exists(select 1 from campus_private.campus_users u where u.id=actor) then
  raise exception 'Student account required' using errcode='42501';
 end if;
 if payload is null or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>12000 then
  raise exception 'Invalid request' using errcode='22023';
 end if;
 is_operator:=exists(select 1 from campus_private.campus_operators o where o.user_id=actor);
 channel_name:=payload->>'channel';
 if action in ('feed','post') and (channel_name is null or channel_name not in('general','questions','projects','study')) then
  raise exception 'Invalid channel' using errcode='22023';
 end if;
 if action in ('replies','reply','remove','report','block') then
  target:=(payload->>'id')::uuid;
  select * into p from campus_private.community_posts x where x.id=target and x.removed_at is null
   and not exists(select 1 from campus_private.community_posts root where root.id=x.parent_id and root.removed_at is not null);
  if not found or exists(select 1 from public.peer_review_blocks b where (b.owner_id=actor and b.blocked_id=p.author_id) or (b.blocked_id=actor and b.owner_id=p.author_id)) then
   raise exception 'Post unavailable' using errcode='42501';
  end if;
 end if;
 if action in ('feed','replies') then
  page_offset:=coalesce((payload->>'offset')::integer,0);
  if page_offset not between 0 and 1000 then raise exception 'Invalid page' using errcode='22023'; end if;
  if action='replies' and p.parent_id is not null then raise exception 'Invalid thread' using errcode='22023'; end if;
  select coalesce(jsonb_agg(to_jsonb(q)),'[]'::jsonb) into result from (
   select x.id,x.channel,x.body,x.display_name,x.created_at,(x.author_id=actor) mine,
   (select count(*) from campus_private.community_posts y where y.parent_id=x.id and y.removed_at is null
     and not exists(select 1 from public.peer_review_blocks b where (b.owner_id=actor and b.blocked_id=y.author_id) or (b.blocked_id=actor and b.owner_id=y.author_id))) reply_count
   from campus_private.community_posts x where x.removed_at is null
    and ((action='feed' and x.parent_id is null and x.channel=channel_name) or (action='replies' and x.parent_id=target))
    and not exists(select 1 from public.peer_review_blocks b where (b.owner_id=actor and b.blocked_id=x.author_id) or (b.blocked_id=actor and b.owner_id=x.author_id))
   order by case when action='feed' then x.created_at end desc,
            case when action='replies' then x.created_at end asc,x.id
   limit 30 offset page_offset
  ) q;
  return jsonb_build_object('posts',result,'operator',is_operator);
 elsif action in ('post','reply') then
  message:=btrim(payload->>'body'); alias:=btrim(payload->>'name');
  if message is null or char_length(message) not between 1 and 2000
     or alias is null or char_length(alias) not between 2 and 40 then
   raise exception 'Invalid post' using errcode='22023';
  end if;
  if action='reply' and p.parent_id is not null then raise exception 'Reply to a thread' using errcode='22023'; end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(actor::text,83403));
  if (select count(*) from campus_private.community_posts x where x.author_id=actor and x.created_at>=now()-interval '24 hours')>=20 then
   raise exception 'Community daily limit reached' using errcode='P0001';
  end if;
  insert into campus_private.community_posts(author_id,channel,parent_id,body,display_name)
  values(actor,case when action='reply' then p.channel else channel_name end,
         case when action='reply' then target else null end,message,alias);
 elsif action='remove' then
  if p.author_id<>actor then raise exception 'Not your post' using errcode='42501'; end if;
  update campus_private.community_posts set removed_at=now() where id=target;
 elsif action='block' then
  if p.author_id=actor then raise exception 'Cannot block yourself' using errcode='22023'; end if;
  insert into public.peer_review_blocks(owner_id,blocked_id) values(actor,p.author_id) on conflict do nothing;
 elsif action='report' then
  message:=btrim(payload->>'reason');
  if message is null or char_length(message) not between 1 and 500 or p.author_id=actor then
   raise exception 'Invalid report' using errcode='22023';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(actor::text,83404));
  if (select count(*) from campus_private.community_reports x where x.reporter_id=actor and x.created_at>=now()-interval '24 hours')>=5 then
   raise exception 'Report daily limit reached' using errcode='P0001';
  end if;
  insert into campus_private.community_reports(reporter_id,post_id,reason,snapshot)
  values(actor,target,message,p.body) on conflict do nothing;
 elsif action in ('reports','resolve') then
  if not is_operator then raise exception 'Operator access required' using errcode='42501'; end if;
  if action='reports' then
   select coalesce(jsonb_agg(to_jsonb(q)),'[]'::jsonb) into result from (
    select r.id,r.post_id,r.reason,r.snapshot,r.created_at
    from campus_private.community_reports r where r.resolved_at is null order by r.created_at limit 50) q;
   return jsonb_build_object('reports',result);
  end if;
  rid:=(payload->>'id')::uuid;
  select post_id into target from campus_private.community_reports where id=rid and resolved_at is null for update;
  if not found then raise exception 'Report unavailable' using errcode='22023'; end if;
  if payload->>'hide'='true' then
   update campus_private.community_posts set removed_at=now() where id=target and removed_at is null;
  end if;
  update campus_private.community_reports set resolved_at=now() where id=rid;
 else
  raise exception 'Invalid action' using errcode='22023';
 end if;
 return jsonb_build_object('ok',true);
end $$;

revoke all on function
  campus_private.campus_foundation_exam_start(uuid),
  campus_private.campus_foundation_exam_submit(uuid,uuid,jsonb),
  campus_private.campus_foundation_exam_history(uuid),
  campus_private.campus_reserve_tutor_request(uuid),
  campus_private.campus_submit_content_report(uuid,text,text),
  campus_private.campus_operator_overview(uuid),
  campus_private.campus_operator_resolve(uuid,text,uuid),
  campus_private.campus_community(uuid,text,jsonb)
from public, anon, authenticated;

-- Old public RPCs trusted Supabase Auth JWTs. Remove them.
drop function if exists public.campus_community(text,jsonb);
drop function if exists public.campus_foundation_exam_start();
drop function if exists public.campus_foundation_exam_submit(uuid,jsonb);
drop function if exists public.campus_foundation_exam_history();
drop function if exists public.campus_reserve_tutor_request();
drop function if exists public.campus_submit_content_report(text,text);
drop function if exists public.campus_operator_overview();
drop function if exists public.campus_operator_resolve(text,uuid);

commit;

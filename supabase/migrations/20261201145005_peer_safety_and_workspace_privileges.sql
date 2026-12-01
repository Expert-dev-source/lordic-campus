create schema if not exists campus_private;
revoke all on schema campus_private from public, anon, authenticated;
create table campus_private.review_daily_quota (
  user_id uuid primary key references auth.users(id) on delete cascade,
  day date not null,
  requests integer not null check (requests between 1 and 10)
);
alter table campus_private.review_daily_quota enable row level security;
revoke all on campus_private.review_daily_quota from public, anon, authenticated;

create table public.peer_review_blocks (
  owner_id uuid not null references auth.users(id) on delete cascade,
  blocked_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(owner_id,blocked_id),
  check(owner_id<>blocked_id)
);
alter table public.peer_review_blocks enable row level security;
revoke all on public.peer_review_blocks from public, anon, authenticated;
grant select, delete on public.peer_review_blocks to authenticated;
grant insert(owner_id,blocked_id) on public.peer_review_blocks to authenticated;
create policy review_blocks_own on public.peer_review_blocks for all to authenticated
 using ((select auth.uid())=owner_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false))
 with check ((select auth.uid())=owner_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create index peer_review_blocks_reverse_idx on public.peer_review_blocks(blocked_id,owner_id);

create table public.peer_review_reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null references auth.users(id) on delete cascade,
 review_id uuid not null,
 reason text not null check(char_length(btrim(reason)) between 1 and 1000),
 created_at timestamptz not null default now(),
 unique(reporter_id,review_id)
);
alter table public.peer_review_reports enable row level security;
revoke all on public.peer_review_reports from public, anon, authenticated;
grant select on public.peer_review_reports to authenticated;
grant insert(reporter_id,review_id,reason) on public.peer_review_reports to authenticated;
create policy review_reports_own_read on public.peer_review_reports for select to authenticated
 using ((select auth.uid())=reporter_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy review_reports_participant_insert on public.peer_review_reports for insert to authenticated
 with check ((select auth.uid())=reporter_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false)
 and exists(select 1 from public.project_peer_reviews r where r.id=review_id and (select auth.uid()) in(r.author_id,r.reviewer_id)));

create function campus_private.guard_review_request() returns trigger language plpgsql security definer set search_path='' as $$
declare n integer; today date := (pg_catalog.now() at time zone 'UTC')::date;
begin
 if auth.uid() is null or auth.uid()<>new.author_id or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then raise exception 'Review request rejected' using errcode='42501'; end if;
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
create trigger guard_review_request before insert on public.project_peer_reviews for each row execute function campus_private.guard_review_request();

revoke insert, update on public.student_workspaces from authenticated;
grant insert(user_id,workspace) on public.student_workspaces to authenticated;
grant update(workspace) on public.student_workspaces to authenticated;
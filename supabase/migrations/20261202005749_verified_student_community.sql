create table campus_private.community_posts(
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null references auth.users(id) on delete cascade,
 channel text not null check(channel in ('general','questions','projects','study')),
 parent_id uuid references campus_private.community_posts(id) on delete cascade,
 body text not null check(char_length(btrim(body)) between 1 and 2000),
 display_name text not null check(char_length(btrim(display_name)) between 2 and 40),
 created_at timestamptz not null default now(),
 removed_at timestamptz
);
create index community_feed_idx on campus_private.community_posts(channel,created_at desc,id) where parent_id is null and removed_at is null;
create index community_replies_idx on campus_private.community_posts(parent_id,created_at,id);
create index community_author_idx on campus_private.community_posts(author_id,created_at);
create table campus_private.community_reports(
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid not null references auth.users(id) on delete cascade,
 post_id uuid not null references campus_private.community_posts(id) on delete cascade,
 reason text not null check(char_length(btrim(reason)) between 1 and 500),
 snapshot text not null,
 created_at timestamptz not null default now(),
 resolved_at timestamptz,
 unique(reporter_id,post_id)
);
create index community_reports_open_idx on campus_private.community_reports(created_at) where resolved_at is null;
create index community_reporter_idx on campus_private.community_reports(reporter_id,created_at);
alter table campus_private.community_posts enable row level security;
alter table campus_private.community_reports enable row level security;
revoke all on campus_private.community_posts,campus_private.community_reports from public,anon,authenticated;
create function public.campus_community(action text,payload jsonb default '{}'::jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); channel_name text; message text; alias text; target uuid; p campus_private.community_posts%rowtype; rid uuid; is_operator boolean; page_offset integer; result jsonb;
begin
 if uid is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) or not exists(select 1 from auth.users u where u.id=uid and u.deleted_at is null and u.email_confirmed_at is not null and (u.banned_until is null or u.banned_until<=now())) then raise exception 'Verified student required' using errcode='42501';end if;
 if payload is null or jsonb_typeof(payload)<>'object' or octet_length(payload::text)>12000 then raise exception 'Invalid request' using errcode='22023';end if;
 is_operator:=exists(select 1 from campus_private.campus_operators o where o.user_id=uid);
 channel_name:=payload->>'channel';
 if action in ('feed','post') and (channel_name is null or channel_name not in('general','questions','projects','study')) then raise exception 'Invalid channel' using errcode='22023';end if;
 if action in ('replies','reply','remove','report','block') then
  target:=(payload->>'id')::uuid;
  select * into p from campus_private.community_posts x where x.id=target and x.removed_at is null and not exists(select 1 from campus_private.community_posts root where root.id=x.parent_id and root.removed_at is not null);
  if not found or exists(select 1 from public.peer_review_blocks b where (b.owner_id=uid and b.blocked_id=p.author_id) or (b.blocked_id=uid and b.owner_id=p.author_id)) then raise exception 'Post unavailable' using errcode='42501';end if;
 end if;
 if action in ('feed','replies') then
  page_offset:=coalesce((payload->>'offset')::integer,0);
  if page_offset not between 0 and 1000 then raise exception 'Invalid page' using errcode='22023';end if;
  if action='replies' and p.parent_id is not null then raise exception 'Invalid thread' using errcode='22023';end if;
  select coalesce(jsonb_agg(to_jsonb(q)),'[]'::jsonb) into result from (
   select x.id,x.channel,x.body,x.display_name,x.created_at,(x.author_id=uid) mine,
   (select count(*) from campus_private.community_posts y where y.parent_id=x.id and y.removed_at is null and not exists(select 1 from public.peer_review_blocks b where (b.owner_id=uid and b.blocked_id=y.author_id) or (b.blocked_id=uid and b.owner_id=y.author_id))) reply_count
   from campus_private.community_posts x where x.removed_at is null and ((action='feed' and x.parent_id is null and x.channel=channel_name) or (action='replies' and x.parent_id=target))
   and not exists(select 1 from public.peer_review_blocks b where (b.owner_id=uid and b.blocked_id=x.author_id) or (b.blocked_id=uid and b.owner_id=x.author_id))
   order by case when action='feed' then x.created_at end desc,case when action='replies' then x.created_at end asc,x.id limit 30 offset page_offset
  ) q;
  return jsonb_build_object('posts',result,'operator',is_operator);
 elsif action in ('post','reply') then
  message:=btrim(payload->>'body');alias:=btrim(payload->>'name');
  if message is null or char_length(message) not between 1 and 2000 or alias is null or char_length(alias) not between 2 and 40 then raise exception 'Invalid post' using errcode='22023';end if;
  if action='reply' and p.parent_id is not null then raise exception 'Reply to a thread' using errcode='22023';end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,83403));
  if (select count(*) from campus_private.community_posts x where x.author_id=uid and x.created_at>=now()-interval '24 hours')>=20 then raise exception 'Community daily limit reached' using errcode='P0001';end if;
  insert into campus_private.community_posts(author_id,channel,parent_id,body,display_name) values(uid,case when action='reply' then p.channel else channel_name end,case when action='reply' then target else null end,message,alias);
 elsif action='remove' then
  if p.author_id<>uid then raise exception 'Not your post' using errcode='42501';end if;
  update campus_private.community_posts set removed_at=now() where id=target;
 elsif action='block' then
  if p.author_id=uid then raise exception 'Cannot block yourself' using errcode='22023';end if;
  insert into public.peer_review_blocks(owner_id,blocked_id) values(uid,p.author_id) on conflict do nothing;
 elsif action='report' then
  message:=btrim(payload->>'reason');
  if message is null or char_length(message) not between 1 and 500 or p.author_id=uid then raise exception 'Invalid report' using errcode='22023';end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,83404));
  if (select count(*) from campus_private.community_reports x where x.reporter_id=uid and x.created_at>=now()-interval '24 hours')>=5 then raise exception 'Report daily limit reached' using errcode='P0001';end if;
  insert into campus_private.community_reports(reporter_id,post_id,reason,snapshot) values(uid,target,message,p.body) on conflict do nothing;
 elsif action in ('reports','resolve') then
  if not is_operator then raise exception 'Operator access required' using errcode='42501';end if;
  if action='reports' then
   select coalesce(jsonb_agg(to_jsonb(q)),'[]'::jsonb) into result from (select r.id,r.post_id,r.reason,r.snapshot,r.created_at from campus_private.community_reports r where r.resolved_at is null order by r.created_at limit 50) q;
   return jsonb_build_object('reports',result);
  end if;
  rid:=(payload->>'id')::uuid;
  select post_id into target from campus_private.community_reports where id=rid and resolved_at is null for update;
  if not found then raise exception 'Report unavailable' using errcode='22023';end if;
  if payload->>'hide'='true' then update campus_private.community_posts set removed_at=now() where id=target and removed_at is null;end if;
  update campus_private.community_reports set resolved_at=now() where id=rid;
 else raise exception 'Invalid action' using errcode='22023';end if;
 return jsonb_build_object('ok',true);
end $$;
revoke all on function public.campus_community(text,jsonb) from public,anon,authenticated;
grant execute on function public.campus_community(text,jsonb) to authenticated;

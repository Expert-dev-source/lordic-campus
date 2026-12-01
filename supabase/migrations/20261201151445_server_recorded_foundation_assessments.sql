create table campus_private.foundation_exam_bank (
 id integer primary key, prompt text not null, options jsonb not null,
 answer integer not null check(answer between 0 and 2)
);
alter table campus_private.foundation_exam_bank enable row level security;
revoke all on campus_private.foundation_exam_bank from public,anon,authenticated;
insert into campus_private.foundation_exam_bank values (1,'What condition makes a binary search valid?','["The values follow a consistent sorted order","Every value is different","The array length is even"]'::jsonb,0),
(2,'Two separate O(n) loops run one after the other. What is their combined asymptotic time?','["O(n²)","O(n)","O(log n)"]'::jsonb,1),
(3,'A queue contains A, B, C in insertion order. Which item is removed first?','["C","B","A"]'::jsonb,2),
(4,'What must a foreign key enforce?','["A matching referenced key for non-null values","Alphabetical ordering","Unique display names"]'::jsonb,0),
(5,'Which SQL expression counts non-null scores?','["COUNT(*)","COUNT(score)","SUM(score)"]'::jsonb,1),
(6,'Which transaction property prevents a partial transfer from committing?','["Durability","Isolation","Atomicity"]'::jsonb,2),
(7,'Where must access to another student''s private records be prevented?','["In trusted server or database authorization","Only by hiding a menu item","Only by changing CSS"]'::jsonb,0),
(8,'What does a regression test check?','["Only page loading time","Whether previously expected behavior still holds","The developer''s experience level"]'::jsonb,1),
(9,'What makes an acceptance criterion useful?','["It uses technical jargon","It describes an aesthetic preference only","It defines observable behavior that can be checked"]'::jsonb,2),
(10,'What does a stable sort preserve?','["Relative order of equal-key elements","Every input index","The original maximum index"]'::jsonb,0),
(11,'When should a cache key include a user identity?','["Never","When caching data scoped to that user","Only when storing public logos"]'::jsonb,1),
(12,'Which is a sound reason to use a modular monolith?','["It guarantees no outages","It removes the need to test","A small team can maintain clear boundaries without distributed-system overhead"]'::jsonb,2);
create table campus_private.foundation_exam_attempts (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 question_ids integer[] not null check(cardinality(question_ids)=8),
 started_at timestamptz not null default now(),
 expires_at timestamptz not null,
 submitted_at timestamptz,
 status text not null default 'open' check(status in('open','submitted','expired')),
 score integer check(score between 0 and 8)
);
create index foundation_exam_owner_idx on campus_private.foundation_exam_attempts(user_id,started_at desc);
alter table campus_private.foundation_exam_attempts enable row level security;
revoke all on campus_private.foundation_exam_attempts from public,anon,authenticated;
create function public.campus_foundation_exam_start() returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); a campus_private.foundation_exam_attempts%rowtype; ids integer[];
begin
 if uid is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then raise exception 'Authentication required' using errcode='42501';end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,83401));
 update campus_private.foundation_exam_attempts set status='expired' where user_id=uid and status='open' and expires_at<=now();
 select * into a from campus_private.foundation_exam_attempts where user_id=uid and status='open' order by started_at desc limit 1;
 if not found then
  if (select count(*) from campus_private.foundation_exam_attempts where user_id=uid and started_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC')>=3 then raise exception 'Daily assessment limit reached' using errcode='P0001';end if;
  select array_agg(q.id order by q.r) into ids from (select id,random() r from campus_private.foundation_exam_bank order by r limit 8) q;
  insert into campus_private.foundation_exam_attempts(user_id,question_ids,expires_at) values(uid,ids,now()+interval '15 minutes') returning * into a;
 end if;
 return jsonb_build_object('id',a.id,'expiresAt',a.expires_at,'questions',(select jsonb_agg(jsonb_build_object('id',q.id,'prompt',q.prompt,'options',q.options) order by u.ord) from unnest(a.question_ids) with ordinality u(id,ord) join campus_private.foundation_exam_bank q on q.id=u.id));
end $$;
create function public.campus_foundation_exam_submit(attempt_id uuid, answers jsonb) returns jsonb
language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); a campus_private.foundation_exam_attempts%rowtype; n integer;
begin
 if uid is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then raise exception 'Authentication required' using errcode='42501';end if;
 select * into a from campus_private.foundation_exam_attempts where id=attempt_id and user_id=uid for update;
 if not found then raise exception 'Attempt not available' using errcode='42501';end if;
 if a.status='submitted' then return jsonb_build_object('status',a.status,'score',a.score,'total',8);end if;
 if a.status='expired' or a.expires_at<=now() then
  update campus_private.foundation_exam_attempts set status='expired' where id=a.id;
  return jsonb_build_object('status','expired','score',null,'total',8);
 end if;
 if answers is null or jsonb_typeof(answers)<>'object' or octet_length(answers::text)>4096 then raise exception 'Invalid answers' using errcode='22023';end if;
 if exists(select 1 from jsonb_each(answers) j where not(j.key=any(array(select i::text from unnest(a.question_ids) i))) or jsonb_typeof(j.value)<>'number' or j.value::text not in('0','1','2')) then raise exception 'Invalid answers' using errcode='22023';end if;
 select count(*) into n from campus_private.foundation_exam_bank q where q.id=any(a.question_ids) and answers->>q.id::text=q.answer::text;
 update campus_private.foundation_exam_attempts set status='submitted',score=n,submitted_at=now() where id=a.id;
 return jsonb_build_object('status','submitted','score',n,'total',8);
end $$;
create function public.campus_foundation_exam_history() returns jsonb language sql security definer set search_path='' stable as $$
 select coalesce(jsonb_agg(jsonb_build_object('id',id,'startedAt',started_at,'expiresAt',expires_at,'status',case when status='open' and expires_at<=now() then 'expired' else status end,'score',score,'total',8) order by started_at desc),'[]'::jsonb)
 from (select * from campus_private.foundation_exam_attempts where user_id=auth.uid() and not coalesce((auth.jwt()->>'is_anonymous')::boolean,false) order by started_at desc limit 20) a
$$;
revoke all on function public.campus_foundation_exam_start(), public.campus_foundation_exam_submit(uuid,jsonb), public.campus_foundation_exam_history() from public,anon,authenticated;
grant execute on function public.campus_foundation_exam_start(), public.campus_foundation_exam_submit(uuid,jsonb), public.campus_foundation_exam_history() to authenticated;
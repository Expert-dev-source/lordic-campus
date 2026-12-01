create table campus_private.campus_operators (
 user_id uuid primary key references auth.users(id) on delete cascade,
 created_at timestamptz not null default now()
);
create table campus_private.content_reports (
 id uuid primary key default gen_random_uuid(),
 reporter_id uuid references auth.users(id) on delete set null,
 location text not null check(char_length(location)<=200),
 description text not null check(char_length(btrim(description)) between 1 and 2000),
 created_at timestamptz not null default now(),
 resolved_at timestamptz
);
create index content_reports_reporter_date_idx on campus_private.content_reports(reporter_id,created_at desc);
create index content_reports_open_idx on campus_private.content_reports(created_at desc) where resolved_at is null;
create table campus_private.peer_moderation (
 report_id uuid primary key,
 snapshot jsonb not null,
 created_at timestamptz not null default now(),
 resolved_at timestamptz,
 resolved_by uuid references auth.users(id) on delete set null
);
alter table campus_private.campus_operators enable row level security;
alter table campus_private.content_reports enable row level security;
alter table campus_private.peer_moderation enable row level security;
revoke all on campus_private.campus_operators,campus_private.content_reports,campus_private.peer_moderation from public,anon,authenticated;
create function campus_private.capture_peer_report() returns trigger language plpgsql security definer set search_path='' as $$
declare snapshot jsonb;
begin
 select jsonb_build_object('title',r.title,'summary',r.summary,'review',r.review,'evidence',r.evidence,'reason',new.reason,'review_id',r.id) into snapshot
 from public.project_peer_reviews r where r.id=new.review_id and new.reporter_id in(r.author_id,r.reviewer_id);
 if snapshot is null then raise exception 'Report not available' using errcode='42501';end if;
 insert into campus_private.peer_moderation(report_id,snapshot) values(new.id,snapshot);
 return new;
end $$;
revoke all on function campus_private.capture_peer_report() from public,anon,authenticated;
create trigger capture_peer_report after insert on public.peer_review_reports for each row execute function campus_private.capture_peer_report();
create function public.campus_submit_content_report(location text, description text) returns boolean language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid();
begin
 if uid is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then raise exception 'Authentication required' using errcode='42501';end if;
 if location is null or char_length(location)>200 or description is null or char_length(btrim(description)) not between 1 and 2000 then raise exception 'Invalid report' using errcode='22023';end if;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(uid::text,83402));
 if (select count(*) from campus_private.content_reports r where r.reporter_id=uid and r.created_at>=date_trunc('day',now() at time zone 'UTC') at time zone 'UTC')>=5 then raise exception 'Daily content report limit reached' using errcode='P0001';end if;
 insert into campus_private.content_reports(reporter_id,location,description) values(uid,btrim(location),btrim(description));
 return true;
end $$;
create function public.campus_operator_overview() returns jsonb language plpgsql security definer set search_path='' as $$
begin
 if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) or not exists(select 1 from campus_private.campus_operators where user_id=auth.uid()) then raise exception 'Operator access required' using errcode='42501';end if;
 return jsonb_build_object('students',(select count(*) from auth.users where deleted_at is null and not coalesce(is_anonymous,false)), 'workspaces',(select count(*) from public.student_workspaces), 'assessments',(select count(*) from campus_private.foundation_exam_attempts where status='submitted'), 'contentReports',(select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb) from (select id,location,description,created_at from campus_private.content_reports where resolved_at is null order by created_at desc limit 50) r), 'peerReports',(select coalesce(jsonb_agg(to_jsonb(r)),'[]'::jsonb) from (select report_id,snapshot,created_at from campus_private.peer_moderation where resolved_at is null order by created_at desc limit 50) r));
end $$;
create function public.campus_operator_resolve(report_kind text, report_id uuid) returns boolean language plpgsql security definer set search_path='' as $$
declare n integer;
begin
 if auth.uid() is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) or not exists(select 1 from campus_private.campus_operators where user_id=auth.uid()) then raise exception 'Operator access required' using errcode='42501';end if;
 if report_kind='content' then update campus_private.content_reports r set resolved_at=now() where r.id=report_id and resolved_at is null;
 elsif report_kind='peer' then update campus_private.peer_moderation r set resolved_at=now(),resolved_by=auth.uid() where r.report_id=campus_operator_resolve.report_id and resolved_at is null;
 else raise exception 'Invalid report kind' using errcode='22023';end if;
 get diagnostics n=row_count;return n=1;
end $$;
revoke all on function public.campus_submit_content_report(text,text),public.campus_operator_overview(),public.campus_operator_resolve(text,uuid) from public,anon,authenticated;
grant execute on function public.campus_submit_content_report(text,text),public.campus_operator_overview(),public.campus_operator_resolve(text,uuid) to authenticated;
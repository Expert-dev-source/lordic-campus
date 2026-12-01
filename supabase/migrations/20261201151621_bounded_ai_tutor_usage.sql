create table campus_private.tutor_usage (
 user_id uuid primary key references auth.users(id) on delete cascade,
 day date not null,
 requests integer not null check(requests between 1 and 5)
);
create table campus_private.tutor_global_usage (
 day date primary key,
 requests integer not null check(requests between 1 and 100)
);
alter table campus_private.tutor_usage enable row level security;
alter table campus_private.tutor_global_usage enable row level security;
revoke all on campus_private.tutor_usage,campus_private.tutor_global_usage from public,anon,authenticated;
create function public.campus_reserve_tutor_request() returns boolean
language plpgsql security definer set search_path='' as $$
declare uid uuid:=auth.uid(); today date:=(now() at time zone 'UTC')::date; n integer;
begin
 if uid is null or coalesce((auth.jwt()->>'is_anonymous')::boolean,false) then raise exception 'Authentication required' using errcode='42501';end if;
 insert into campus_private.tutor_usage(user_id,day,requests) values(uid,today,1)
 on conflict(user_id) do update set day=excluded.day,requests=case when campus_private.tutor_usage.day=excluded.day then campus_private.tutor_usage.requests+1 else 1 end
 where campus_private.tutor_usage.day<>excluded.day or campus_private.tutor_usage.requests<5 returning requests into n;
 if n is null then raise exception 'Daily student tutor limit reached' using errcode='P0001';end if;
 insert into campus_private.tutor_global_usage(day,requests) values(today,1)
 on conflict(day) do update set requests=campus_private.tutor_global_usage.requests+1
 where campus_private.tutor_global_usage.requests<100 returning requests into n;
 if n is null then raise exception 'Daily campus tutor limit reached' using errcode='P0001';end if;
 return true;
end $$;
revoke all on function public.campus_reserve_tutor_request() from public,anon,authenticated;
grant execute on function public.campus_reserve_tutor_request() to authenticated;
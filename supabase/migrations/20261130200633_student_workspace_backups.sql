create table public.student_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  workspace jsonb not null,
  revision integer not null default 1 check (revision > 0),
  updated_at timestamptz not null default now(),
  constraint workspace_format check (
    jsonb_typeof(workspace) = 'object' and workspace @> '{"version":1}'::jsonb
    and octet_length(workspace::text) <= 1048576
  )
);
alter table public.student_workspaces enable row level security;
revoke all on public.student_workspaces from public, anon, authenticated;
grant select, insert, update, delete on public.student_workspaces to authenticated;
create policy workspace_read_own on public.student_workspaces for select to authenticated
  using ((select auth.uid()) = user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false));
create policy workspace_insert_own on public.student_workspaces for insert to authenticated
  with check ((select auth.uid()) = user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false));
create policy workspace_update_own on public.student_workspaces for update to authenticated
  using ((select auth.uid()) = user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false))
  with check ((select auth.uid()) = user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false));
create policy workspace_delete_own on public.student_workspaces for delete to authenticated
  using ((select auth.uid()) = user_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean), false));
create function public.student_workspace_touch() returns trigger
language plpgsql security invoker set search_path = '' as $$
begin
  new.updated_at := pg_catalog.now();
  new.revision := old.revision + 1;
  return new;
end;
$$;
revoke all on function public.student_workspace_touch() from public, anon, authenticated;
create trigger student_workspace_touch before update on public.student_workspaces
for each row execute function public.student_workspace_touch();

create table public.project_peer_reviews (
 id uuid primary key default gen_random_uuid(),
 author_id uuid not null references auth.users(id) on delete cascade,
 reviewer_id uuid not null references auth.users(id) on delete cascade,
 title text not null check (char_length(btrim(title)) between 1 and 120),
 summary text not null check (char_length(btrim(summary)) between 1 and 2000),
 evidence text not null default '' check (char_length(evidence) <= 1000),
 status text not null default 'open' check (status in ('open','reviewed','declined')),
 review text not null default '' check (char_length(review) <= 3000),
 created_at timestamptz not null default now(),
 constraint distinct_review_participants check (author_id <> reviewer_id),
 constraint one_review_per_pair unique(author_id, reviewer_id),
 constraint review_matches_status check ((status in ('open','declined') and review='') or (status='reviewed' and char_length(btrim(review))>0))
);
create index project_peer_reviews_reviewer_idx on public.project_peer_reviews(reviewer_id, created_at desc);
create index project_peer_reviews_author_idx on public.project_peer_reviews(author_id, created_at desc);
alter table public.project_peer_reviews enable row level security;
revoke all on public.project_peer_reviews from public, anon, authenticated;
grant select, delete on public.project_peer_reviews to authenticated;
grant insert(author_id,reviewer_id,title,summary,evidence) on public.project_peer_reviews to authenticated;
grant update(status,review) on public.project_peer_reviews to authenticated;
create policy peer_reviews_read_participants on public.project_peer_reviews for select to authenticated
 using ((select auth.uid()) in (author_id,reviewer_id) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy peer_reviews_create_own on public.project_peer_reviews for insert to authenticated
 with check ((select auth.uid())=author_id and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false) and status='open' and review='');
create policy peer_reviews_reviewer_respond on public.project_peer_reviews for update to authenticated
 using ((select auth.uid())=reviewer_id and status='open' and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false))
 with check ((select auth.uid())=reviewer_id and status in ('reviewed','declined') and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
create policy peer_reviews_delete_participants on public.project_peer_reviews for delete to authenticated
 using ((select auth.uid()) in (author_id,reviewer_id) and not coalesce((select (auth.jwt()->>'is_anonymous')::boolean),false));
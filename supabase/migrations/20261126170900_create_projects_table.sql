-- Review before applying in the Supabase SQL Editor.
-- Owner-only policies are bound to the portfolio owner's Supabase Auth user ID.

create table public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  slug text not null unique check (char_length(trim(slug)) between 1 and 120),
  title text not null check (char_length(trim(title)) between 1 and 200),
  summary text not null check (char_length(trim(summary)) between 1 and 1000),
  role text not null check (char_length(trim(role)) between 1 and 300),
  stack text[] not null default '{}',
  problem text not null check (char_length(trim(problem)) between 1 and 5000),
  outcome text not null check (char_length(trim(outcome)) between 1 and 5000),
  next_steps text not null default '',
  image_url text,
  repo_url text not null default '',
  live_url text not null default '',
  sort_order integer not null default 0 check (sort_order >= 0),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.projects enable row level security;

revoke all on table public.projects from public, anon, authenticated;
grant select on table public.projects to anon, authenticated;
grant insert, update, delete on table public.projects to authenticated;

create policy "Anyone can read published projects"
  on public.projects
  for select
  to anon, authenticated
  using (
    is_published
    or (
      owner_id = (select auth.uid())
      and (select auth.uid()) = '44f5dbd8-4dfe-436b-8f71-03d06dd50162'::uuid
    )
  );

create policy "Portfolio owner can insert projects"
  on public.projects
  for insert
  to authenticated
  with check (
    owner_id = (select auth.uid())
    and (select auth.uid()) = '44f5dbd8-4dfe-436b-8f71-03d06dd50162'::uuid
  );

create policy "Portfolio owner can update projects"
  on public.projects
  for update
  to authenticated
  using (
    owner_id = (select auth.uid())
    and (select auth.uid()) = '44f5dbd8-4dfe-436b-8f71-03d06dd50162'::uuid
  )
  with check (
    owner_id = (select auth.uid())
    and (select auth.uid()) = '44f5dbd8-4dfe-436b-8f71-03d06dd50162'::uuid
  );

create policy "Portfolio owner can delete projects"
  on public.projects
  for delete
  to authenticated
  using (
    owner_id = (select auth.uid())
    and (select auth.uid()) = '44f5dbd8-4dfe-436b-8f71-03d06dd50162'::uuid
  );

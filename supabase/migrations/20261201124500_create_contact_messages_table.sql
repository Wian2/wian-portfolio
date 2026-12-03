-- Applied in the Supabase SQL Editor on 1 December 2026.
-- Visitors can submit messages; only the configured portfolio owner can read them.

create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 1 and 120),
  email text not null check (char_length(trim(email)) between 3 and 320),
  message text not null check (char_length(trim(message)) between 1 and 5000),
  created_at timestamptz not null default now()
);

create index contact_messages_created_at_idx
  on public.contact_messages (created_at desc);

alter table public.contact_messages enable row level security;

revoke all on table public.contact_messages from public, anon, authenticated;
grant insert on table public.contact_messages to anon;
grant select on table public.contact_messages to authenticated;

create policy "Visitors can submit contact messages"
  on public.contact_messages
  for insert
  to anon
  with check (true);

create policy "Portfolio owner can read contact messages"
  on public.contact_messages
  for select
  to authenticated
  using (
    (select auth.uid()) = '44f5dbd8-4dfe-436b-8f71-03d06dd50162'::uuid
  );

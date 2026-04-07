-- Run in Supabase SQL editor (or migration) before using URL Shortener.
-- Enable RLS and policies so anon can insert links and read/update for redirects.

create table if not exists public.links (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  original_url text not null,
  clicks integer default 0 not null,
  created_at timestamptz default now() not null
);

alter table public.links enable row level security;

create policy "Allow anon insert links"
  on public.links for insert
  to anon
  with check (true);

create policy "Allow anon select by slug"
  on public.links for select
  to anon
  using (true);

create policy "Allow anon update clicks"
  on public.links for update
  to anon
  using (true)
  with check (true);

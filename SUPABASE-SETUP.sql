-- Run once in YOUR Supabase project SQL editor. No public access to user backups.
create table if not exists public.vuhub_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.vuhub_backups enable row level security;
revoke all on public.vuhub_backups from anon;
revoke all on public.vuhub_backups from authenticated;
grant select, insert, update on public.vuhub_backups to authenticated;
drop policy if exists "vuhub own select" on public.vuhub_backups;
drop policy if exists "vuhub own insert" on public.vuhub_backups;
drop policy if exists "vuhub own update" on public.vuhub_backups;
create policy "vuhub own select" on public.vuhub_backups for select to authenticated using ((select auth.uid()) = user_id);
create policy "vuhub own insert" on public.vuhub_backups for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "vuhub own update" on public.vuhub_backups for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

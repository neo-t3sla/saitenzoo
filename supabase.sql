-- Saitenzoo: Datenbank für das Familienkonto
-- Einmal im Supabase-Dashboard unter "SQL Editor" einfügen und mit "Run" ausführen.
-- Jedes Konto sieht und ändert nur seine eigene Zeile (Zeilenschutz / Row Level Security).

create table if not exists public.saitenzoo_familie (
  user_id    uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  data       jsonb not null check (pg_column_size(data) < 3000000),
  rev        integer not null default 1,
  updated_at timestamptz not null default now()
);

alter table public.saitenzoo_familie enable row level security;

drop policy if exists "eigene Daten lesen"   on public.saitenzoo_familie;
drop policy if exists "eigene Daten anlegen" on public.saitenzoo_familie;
drop policy if exists "eigene Daten aendern" on public.saitenzoo_familie;
drop policy if exists "eigene Daten loeschen" on public.saitenzoo_familie;

create policy "eigene Daten lesen" on public.saitenzoo_familie
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "eigene Daten anlegen" on public.saitenzoo_familie
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "eigene Daten aendern" on public.saitenzoo_familie
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "eigene Daten loeschen" on public.saitenzoo_familie
  for delete to authenticated using ((select auth.uid()) = user_id);

revoke all on public.saitenzoo_familie from anon;
grant select, insert, update, delete on public.saitenzoo_familie to authenticated;

create or replace function public.saitenzoo_touch() returns trigger
  language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists saitenzoo_touch on public.saitenzoo_familie;
create trigger saitenzoo_touch before update on public.saitenzoo_familie
  for each row execute function public.saitenzoo_touch();

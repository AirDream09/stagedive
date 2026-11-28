-- Im Supabase-Dashboard: SQL Editor -> New query -> einfügen -> Run.
create table if not exists public.submissions (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  approved boolean not null default false,   -- auf true setzen, damit das Event für alle sichtbar wird
  data jsonb not null
);

alter table public.submissions enable row level security;

-- Jeder darf ein Event EINREICHEN, aber nur als "nicht freigegeben" und mit begrenzter Größe.
create policy "anon insert" on public.submissions for insert to anon
  with check (approved = false and pg_column_size(data) < 6000);

-- Jeder darf nur FREIGEGEBENE Events lesen.
create policy "anon read approved" on public.submissions for select to anon
  using (approved = true);

-- Freigeben: Table Editor -> submissions -> Haken bei "approved" setzen.
-- Sofort-Veröffentlichung ohne Prüfung (nicht empfohlen wegen Spam):
--   alter table public.submissions alter column approved set default true;
--   und die Insert-Policy ohne "approved = false" neu anlegen.

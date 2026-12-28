create table if not exists public.bmpc_entries (
 id text primary key, created timestamptz not null default now(), kind text not null,
 shop text not null, ref text not null default '', amount numeric(14,2) not null default 0 check(amount>=0), detail text not null default ''
);
alter table public.bmpc_entries enable row level security;
revoke all on public.bmpc_entries from anon, authenticated;
grant select,insert,update,delete on public.bmpc_entries to service_role;
create index if not exists bmpc_created on public.bmpc_entries(created desc);
-- Schedule daily in the private SQL console.
-- delete from public.bmpc_entries where created < now()-interval '90 days' and id ~ '^[a-f0-9]{8}-';

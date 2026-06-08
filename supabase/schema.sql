-- Bin Ghannam — Supabase schema
-- Run this once in your Supabase project: Dashboard → SQL Editor → New query → paste → Run.
-- It creates the `consultations` table that the website's contact/consultation
-- form writes to via app/api/consultations/route.ts.

create table if not exists public.consultations (
  id                 uuid primary key default gen_random_uuid(),
  created_at         timestamptz not null default now(),
  name               text not null,
  email              text not null,
  phone              text,
  service            text,
  company            text,
  entity_type        text,
  preferred_contact  text,
  consent            boolean default false,
  message            text,
  source             text default 'website'
);

-- If the table already existed from an earlier version, add the new columns.
alter table public.consultations add column if not exists company           text;
alter table public.consultations add column if not exists entity_type       text;
alter table public.consultations add column if not exists preferred_contact text;
alter table public.consultations add column if not exists consent           boolean default false;

-- Helpful for sorting submissions newest-first in the dashboard.
create index if not exists consultations_created_at_idx
  on public.consultations (created_at desc);

-- Enable Row Level Security. The website talks to this table ONLY from the
-- server using the SUPABASE_SERVICE_ROLE_KEY, which bypasses RLS. With RLS on
-- and no public policies, the anon/public key cannot read or write this table —
-- so consultation submissions stay private. This is the secure default.
alter table public.consultations enable row level security;

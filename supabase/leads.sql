-- Leads captured by AI Sarvesh. One row per chat, updated as the visitor shares more.
create table if not exists public.portfolio_leads (
  id          bigint generated always as identity primary key,
  session_id  text not null unique,
  type        text not null default 'project' check (type in ('project','consulting','team','job')),
  status      text not null default 'partial' check (status in ('partial','complete')),
  name        text not null default '',
  email       text not null default '',
  phone       text not null default '',
  company     text not null default '',
  country     text not null default '',
  need        text not null default '',
  budget      text not null default '',
  timeline    text not null default '',
  meeting     text not null default '',  -- call slot the visitor asked for; confirm it and email the invite
  source      text not null default 'chat' check (source in ('chat','voice')),
  transcript  jsonb not null default '[]'::jsonb,
  followed_up boolean not null default false,  -- tick this in the Supabase table editor once you've replied
  notes       text not null default '',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists portfolio_leads_created_at_idx on public.portfolio_leads (created_at desc);
create index if not exists portfolio_leads_status_idx on public.portfolio_leads (status);

-- Private: only the website's server (service role key) can read or write. No public access.
alter table public.portfolio_leads enable row level security;
revoke all on public.portfolio_leads from anon, authenticated;

-- Already created the table before? Add the call-slot column:
alter table public.portfolio_leads add column if not exists meeting text not null default '';

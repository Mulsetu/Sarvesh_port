-- Mentored students: they register themselves on /students and appear in the public register there.
-- Phone and email are stored privately and are NEVER shown on the site; only name, designation,
-- project and status are public. Untick "visible" in the Supabase table editor to hide an entry.
create table if not exists public.mentored_students (
  id          bigint generated always as identity primary key,
  name        text not null,
  phone       text not null,
  email       text not null,
  designation text not null default '',   -- e.g. "B.Tech CSE, 3rd year, PCU"
  project     text not null default '',   -- what they are building
  status      text not null default 'Idea' check (status in ('Idea','Learning','Building','Prototype ready','Live')),
  ai_status   text not null default '',   -- how AI is used in the project right now
  visible     boolean not null default true,
  created_at  timestamptz not null default now()
);
create index if not exists mentored_students_created_at_idx on public.mentored_students (created_at desc);
create unique index if not exists mentored_students_email_idx on public.mentored_students (lower(email));

-- Private: only the website's server (service role key) can read or write. No public access.
alter table public.mentored_students enable row level security;
revoke all on public.mentored_students from anon, authenticated;

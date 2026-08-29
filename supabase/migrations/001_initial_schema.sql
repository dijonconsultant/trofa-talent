create extension if not exists "pgcrypto";

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  location text not null,
  sector text not null check (sector in ('Industrial & Manufacturing', 'Logistics & Distribution', 'Hospitality & Services', 'Administrative & Commercial')),
  employment_type text not null check (employment_type in ('Full-time', 'Part-time', 'Temporary', 'Permanent')),
  experience text not null,
  description text not null,
  requirements text[] not null default '{}',
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  email text not null,
  city text not null,
  preferred_position text not null,
  experience text not null,
  languages text[] not null,
  availability text not null,
  skills text,
  additional_information text,
  cv_path text not null,
  gdpr_consent_at timestamptz not null,
  status text not null default 'new' check (status in ('new', 'reviewing', 'contacted', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  email text not null,
  audience text not null check (audience in ('Job Seeker', 'Employer')),
  message text not null,
  created_at timestamptz not null default now()
);

insert into storage.buckets (id, name, public) values ('candidate-cvs', 'candidate-cvs', false) on conflict (id) do update set public = false;

alter table public.jobs enable row level security;
alter table public.applications enable row level security;
alter table public.contact_messages enable row level security;

drop policy if exists "Published jobs are publicly readable" on public.jobs;
create policy "Published jobs are publicly readable" on public.jobs for select using (published = true);

-- Applications, contact messages and the candidate-cvs bucket deliberately have no public policies.
-- Only server routes using SUPABASE_SECRET_KEY bypass RLS to write them. Never expose that key to the browser.

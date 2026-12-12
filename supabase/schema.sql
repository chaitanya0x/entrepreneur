-- Eluru Entrepreneur Club (EEC) - Supabase PostgreSQL Schema & Row Level Security
-- Run this SQL in your Supabase SQL Editor when connecting your live Supabase project.

create extension if not exists pgcrypto;

-- 1. Admin allowlist table (populate with your Supabase Auth user UUIDs)
create table if not exists public.eec_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.eec_admins enable row level security;

-- Only admins can check their own admin membership
create policy "Admins can view own admin record"
  on public.eec_admins
  for select
  to authenticated
  using (auth.uid() = user_id);

-- 2. Main submissions table
create table if not exists public.entrepreneur_submissions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  age integer check (age is null or (age >= 13 and age <= 100)),
  email text not null,
  phone text not null,
  location text not null default 'Eluru',
  instagram_username text,
  entrepreneur_status text not null,
  business_name text,
  industry text not null,
  business_idea text not null,
  problem_solved text not null,
  idea_stage text not null,
  looking_for text[] not null default '{}',
  additional_information text,
  approval_status text not null default 'pending' check (approval_status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists idx_entrepreneur_submissions_status_created
  on public.entrepreneur_submissions (approval_status, created_at desc);

create index if not exists idx_entrepreneur_submissions_industry
  on public.entrepreneur_submissions (industry);

alter table public.entrepreneur_submissions enable row level security;

-- Helper function to check admin privilege safely
create or replace function public.is_eec_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.eec_admins
    where user_id = auth.uid()
  );
$$;

-- RLS Policy: Anyone can submit an idea, strictly forced to 'pending'
create policy "Public can insert pending idea submissions"
  on public.entrepreneur_submissions
  for insert
  to anon, authenticated
  with check (approval_status = 'pending');

-- RLS Policy: Only authorized admins can read full submission rows (with PII)
create policy "Only admins can view full submissions"
  on public.entrepreneur_submissions
  for select
  to authenticated
  using (public.is_eec_admin());

-- RLS Policy: Only authorized admins can update submission status
create policy "Only admins can update submissions"
  on public.entrepreneur_submissions
  for update
  to authenticated
  using (public.is_eec_admin())
  with check (public.is_eec_admin());

-- RLS Policy: Only authorized admins can delete submissions
create policy "Only admins can delete submissions"
  on public.entrepreneur_submissions
  for delete
  to authenticated
  using (public.is_eec_admin());

-- 3. Public read-only RPC/View exposing ONLY approved ideas without private PII
-- (Never exposes email, phone, age, instagram_username, or additional_information)
create or replace function public.get_approved_entrepreneur_ideas()
returns table (
  id uuid,
  full_name text,
  business_name text,
  industry text,
  business_idea text,
  problem_solved text,
  idea_stage text,
  looking_for text[],
  location text,
  created_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select
    id,
    full_name,
    business_name,
    industry,
    business_idea,
    problem_solved,
    idea_stage,
    looking_for,
    location,
    created_at
  from public.entrepreneur_submissions
  where approval_status = 'approved'
  order by created_at desc;
$$;

grant execute on function public.get_approved_entrepreneur_ideas() to anon, authenticated;

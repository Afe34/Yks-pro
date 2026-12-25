-- YKS PRO başlangıç şeması
-- Supabase SQL Editor içinde çalıştırın.
-- Her kayıt auth.uid() ile sahibine bağlanır; bu yapı ileride çok kullanıcılı B aşamasına hazırdır.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  subject text,
  scheduled_at timestamptz,
  duration_minutes integer not null default 30 check (duration_minutes > 0),
  is_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.study_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  started_at timestamptz not null,
  ended_at timestamptz,
  duration_minutes integer check (duration_minutes is null or duration_minutes >= 0),
  session_type text not null default 'focus',
  created_at timestamptz not null default now()
);

create table if not exists public.exam_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_name text not null,
  exam_date date not null,
  exam_type text not null check (exam_type in ('TYT','AYT','YDT')),
  total_net numeric(6,2) not null default 0,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_subject_results (
  id uuid primary key default gen_random_uuid(),
  exam_result_id uuid not null references public.exam_results(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  subject text not null,
  correct_count integer not null default 0,
  wrong_count integer not null default 0,
  blank_count integer not null default 0,
  net numeric(6,2) generated always as (correct_count - wrong_count::numeric / 4) stored
);

create table if not exists public.study_topics (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_type text not null check (exam_type in ('TYT','AYT','YDT')),
  subject text not null,
  topic text not null,
  status text not null default 'not_started' check (status in ('not_started','learning','review','completed')),
  mastery smallint not null default 0 check (mastery between 0 and 100),
  updated_at timestamptz not null default now(),
  unique(user_id, exam_type, subject, topic)
);

create index if not exists tasks_user_scheduled_idx on public.tasks(user_id, scheduled_at);
create index if not exists sessions_user_started_idx on public.study_sessions(user_id, started_at desc);
create index if not exists exams_user_date_idx on public.exam_results(user_id, exam_date desc);
create index if not exists topics_user_subject_idx on public.study_topics(user_id, subject);

alter table public.profiles enable row level security;
alter table public.tasks enable row level security;
alter table public.study_sessions enable row level security;
alter table public.exam_results enable row level security;
alter table public.exam_subject_results enable row level security;
alter table public.study_topics enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "tasks_all_own" on public.tasks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "sessions_all_own" on public.study_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "exams_all_own" on public.exam_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "exam_subjects_all_own" on public.exam_subject_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "topics_all_own" on public.study_topics for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.email));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();
-- ============================================================
-- ByteBraniacs — core schema (0001_init)
-- Run in Supabase SQL Editor. Idempotent-ish: safe on a fresh DB.
-- ============================================================

-- ── Enums ────────────────────────────────────────────────────
do $$ begin
  create type user_role as enum ('admin','core_team','mentor','judge','participant');
exception when duplicate_object then null; end $$;

do $$ begin
  create type reg_status as enum ('pending','approved','rejected');
exception when duplicate_object then null; end $$;

do $$ begin
  create type team_type as enum ('solo','team');
exception when duplicate_object then null; end $$;

-- ── Profiles (1:1 with auth.users) ───────────────────────────
create table if not exists profiles (
  id            uuid primary key references auth.users(id) on delete cascade,
  full_name     text not null default '',
  email         text unique not null,
  phone         text,
  college       text,
  department    text,
  academic_year text,
  role          user_role not null default 'participant',
  bc_balance    integer not null default 0,
  created_at    timestamptz not null default now()
);

-- ── Teams ────────────────────────────────────────────────────
create table if not exists teams (
  id            uuid primary key default gen_random_uuid(),
  team_code     text unique not null,           -- BB2026-XXXXX
  team_name     text not null,
  team_type     team_type not null default 'team',
  college       text not null,
  department    text,
  academic_year text,
  track         text not null,
  leader_id     uuid not null references profiles(id) on delete cascade,
  status        reg_status not null default 'pending',
  bc_balance    integer not null default 0,
  reviewed_by   uuid references profiles(id),
  reviewed_at   timestamptz,
  created_at    timestamptz not null default now()
);
create index if not exists idx_teams_status on teams(status);
create index if not exists idx_teams_leaderboard on teams(bc_balance desc);

-- ── Team members (member records incl. leader; for export) ───
create table if not exists team_members (
  id           uuid primary key default gen_random_uuid(),
  team_id      uuid not null references teams(id) on delete cascade,
  user_id      uuid references profiles(id) on delete set null,
  full_name    text not null,
  email        text not null,
  phone        text,
  is_leader    boolean not null default false,
  member_order integer not null default 0,
  joined_at    timestamptz not null default now(),
  unique(team_id, member_order)
);
create index if not exists idx_team_members_team on team_members(team_id);
create index if not exists idx_team_members_user on team_members(user_id);

-- ── Solo pool (auto-match later) ─────────────────────────────
create table if not exists solo_participants (
  id              uuid primary key default gen_random_uuid(),
  user_id         uuid not null unique references profiles(id) on delete cascade,
  full_name       text not null,
  email           text not null,
  phone           text,
  college         text,
  department      text,
  academic_year   text,
  preferred_track text not null default 'open_innovation',
  matched         boolean not null default false,
  created_at      timestamptz not null default now()
);

-- ── ByteCoins ledger ─────────────────────────────────────────
create table if not exists bc_transactions (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid references profiles(id) on delete set null,
  team_id     uuid references teams(id) on delete set null,
  reason      text not null,
  amount      integer not null,
  note        text,
  created_by  uuid references profiles(id),
  created_at  timestamptz not null default now()
);
create index if not exists idx_bc_user on bc_transactions(user_id, created_at desc);
create index if not exists idx_bc_team on bc_transactions(team_id, created_at desc);

-- ============================================================
-- Functions & triggers
-- ============================================================

-- Auto-create a profile row when a user signs up.
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into profiles (id, full_name, email, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    new.email,
    new.raw_user_meta_data->>'phone'
  )
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists trg_new_user on auth.users;
create trigger trg_new_user
  after insert on auth.users
  for each row execute function handle_new_user();

-- Ledger → balance. Every BC transaction updates the relevant balance(s).
create or replace function apply_bc()
returns trigger
language plpgsql
as $$
begin
  if new.user_id is not null then
    update profiles set bc_balance = bc_balance + new.amount where id = new.user_id;
  end if;
  if new.team_id is not null then
    update teams set bc_balance = bc_balance + new.amount where id = new.team_id;
    -- propagate team rewards to each member's personal balance
    update profiles p
      set bc_balance = p.bc_balance + new.amount
      from team_members m
      where m.team_id = new.team_id and m.user_id = p.id;
  end if;
  return new;
end; $$;

drop trigger if exists trg_apply_bc on bc_transactions;
create trigger trg_apply_bc
  after insert on bc_transactions
  for each row execute function apply_bc();

-- Role helper (SECURITY DEFINER avoids RLS recursion on profiles).
create or replace function is_staff()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from profiles
    where id = auth.uid() and role in ('admin','core_team')
  );
$$;

-- ============================================================
-- Row Level Security
-- ============================================================
alter table profiles          enable row level security;
alter table teams             enable row level security;
alter table team_members      enable row level security;
alter table solo_participants enable row level security;
alter table bc_transactions   enable row level security;

-- profiles
drop policy if exists profiles_self_read on profiles;
create policy profiles_self_read on profiles
  for select using (id = auth.uid() or is_staff());

drop policy if exists profiles_self_update on profiles;
create policy profiles_self_update on profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- teams: any signed-in user can read (leaderboard); staff manage.
drop policy if exists teams_read on teams;
create policy teams_read on teams
  for select using (auth.uid() is not null);

drop policy if exists teams_staff_write on teams;
create policy teams_staff_write on teams
  for update using (is_staff()) with check (is_staff());

-- team_members: members see their own team; staff see all.
drop policy if exists members_read on team_members;
create policy members_read on team_members
  for select using (
    is_staff()
    or team_id in (select team_id from team_members where user_id = auth.uid())
  );

-- solo_participants: self + staff
drop policy if exists solo_self on solo_participants;
create policy solo_self on solo_participants
  for select using (user_id = auth.uid() or is_staff());

-- bc_transactions: self + staff (inserts happen via service role)
drop policy if exists bc_read on bc_transactions;
create policy bc_read on bc_transactions
  for select using (user_id = auth.uid() or is_staff());

-- NOTE: writes to teams/team_members/solo/bc on registration & admin actions
-- are performed with the service-role key inside trusted route handlers,
-- which bypasses RLS. The policies above govern client-side reads.

 -- ══════════════════════════════════════════════════════════════════
-- LIMCA Mumbai CRM — Supabase Setup SQL v3
-- Run this in: Supabase Dashboard → SQL Editor → Run
-- ══════════════════════════════════════════════════════════════════

create table if not exists staff (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  color text default '#006D77',
  initials text,
  created_at timestamptz default now()
);

create table if not exists services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  duration integer not null default 60,
  icon text default '🏥',
  created_at timestamptz default now()
);

create table if not exists clients (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null unique,
  notes text default '',
  created_at timestamptz default now()
);

-- receptionist table — managed by admin
create table if not exists receptionists (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz default now()
);

create table if not exists appointments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references clients(id) on delete cascade,
  service_ids jsonb default '[]',       -- array of service UUIDs
  staff_id uuid references staff(id) on delete set null,
  date date not null,
  time text not null,
  status text not null default 'confirmed',
  price text not null default 'ND',     -- numeric string or "ND"
  notes text default '',
  created_by text default 'admin',      -- receptionist name or role
  created_at timestamptz default now()
);

create table if not exists admin_settings (
  id integer primary key default 1,
  admin_name text not null default 'Dr Priya Lotwani',
  clinic_name text not null default 'LIMCA Mumbai',
  password_hash text not null default 'Admin@123'
);

-- Seed admin settings
insert into admin_settings (id, admin_name, clinic_name, password_hash)
values (1, 'Dr Priya Lotwani', 'LIMCA Mumbai', 'Admin@123')
on conflict (id) do update set
  admin_name = excluded.admin_name,
  clinic_name = excluded.clinic_name,
  password_hash = excluded.password_hash;

-- Seed default receptionists
insert into receptionists (name) values ('Rukaiya'), ('Neha')
on conflict do nothing;

-- Seed default "Consultation" service
insert into services (name, duration, icon)
values ('Consultation', 30, '🩺')
on conflict do nothing;

-- Enable RLS
alter table staff          enable row level security;
alter table services       enable row level security;
alter table clients        enable row level security;
alter table appointments   enable row level security;
alter table admin_settings enable row level security;
alter table receptionists  enable row level security;

-- Drop old policies
drop policy if exists "allow all staff"        on staff;
drop policy if exists "allow all services"     on services;
drop policy if exists "allow all clients"      on clients;
drop policy if exists "allow all appointments" on appointments;
drop policy if exists "allow all admin"        on admin_settings;
drop policy if exists "allow all receptionists" on receptionists;

-- Open policies
create policy "allow all staff"          on staff          for all using (true) with check (true);
create policy "allow all services"       on services       for all using (true) with check (true);
create policy "allow all clients"        on clients        for all using (true) with check (true);
create policy "allow all appointments"   on appointments   for all using (true) with check (true);
create policy "allow all admin"          on admin_settings for all using (true) with check (true);
create policy "allow all receptionists"  on receptionists  for all using (true) with check (true);

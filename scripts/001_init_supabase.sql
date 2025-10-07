-- Extensions (for UUID if not already enabled)
create extension if not exists "pgcrypto";
create extension if not exists "uuid-ossp";

-- Contacts
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

-- Bookings (pre-call submissions)
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  business_type text not null,
  lead_volume text not null,
  challenge text not null,
  created_at timestamptz not null default now()
);

-- Enable RLS
alter table public.contact_messages enable row level security;
alter table public.bookings enable row level security;

-- Policies: allow inserts from both anon and authenticated
do $$
begin
  if not exists (
    select 1 from pg_policies where polname = 'contact_insert_any'
  ) then
    create policy contact_insert_any
      on public.contact_messages
      for insert
      to anon, authenticated
      with check (true);
  end if;

  if not exists (
    select 1 from pg_policies where polname = 'booking_insert_any'
  ) then
    create policy booking_insert_any
      on public.bookings
      for insert
      to anon, authenticated
      with check (true);
  end if;
end $$;

-- Note: No select/update/delete policies are created to protect data by default.

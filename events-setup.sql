-- Manglor Sayedan Events: run this once in Supabase SQL Editor.
-- Event photographs reuse the existing public "family-gallery" storage bucket.
create table if not exists public.family_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_date date not null,
  location text,
  description text not null,
  image_path text,
  created_by uuid,
  created_at timestamptz not null default now()
);

alter table public.family_events enable row level security;

drop policy if exists "Public can view family events" on public.family_events;
create policy "Public can view family events"
on public.family_events for select
to anon, authenticated
using (true);

drop policy if exists "Admins can add family events" on public.family_events;
create policy "Admins can add family events"
on public.family_events for insert
to authenticated
with check (
  exists (
    select 1 from public.family_admins
    where family_admins.user_id = auth.uid()
  )
);

drop policy if exists "Admins can edit family events" on public.family_events;
create policy "Admins can edit family events"
on public.family_events for update
to authenticated
using (
  exists (
    select 1 from public.family_admins
    where family_admins.user_id = auth.uid()
  )
)
with check (
  exists (
    select 1 from public.family_admins
    where family_admins.user_id = auth.uid()
  )
);

drop policy if exists "Admins can delete family events" on public.family_events;
create policy "Admins can delete family events"
on public.family_events for delete
to authenticated
using (
  exists (
    select 1 from public.family_admins
    where family_admins.user_id = auth.uid()
  )
);

grant select on public.family_events to anon, authenticated;
grant insert, update, delete on public.family_events to authenticated;

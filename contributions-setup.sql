-- Manglor Sadat community contributions showcase.
-- Run once in the Supabase SQL Editor. Existing family_events records are not changed.
create table if not exists public.community_contributions (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  category text not null,
  role_title text,
  contribution text not null,
  achievements text,
  photo_path text,
  published boolean not null default true,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.community_contributions enable row level security;

drop policy if exists "Public can view published contributions" on public.community_contributions;
create policy "Public can view published contributions"
on public.community_contributions for select
to anon, authenticated
using (
  published = true
  or exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

drop policy if exists "Admins can add community contributions" on public.community_contributions;
create policy "Admins can add community contributions"
on public.community_contributions for insert
to authenticated
with check (
  exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

drop policy if exists "Admins can edit community contributions" on public.community_contributions;
create policy "Admins can edit community contributions"
on public.community_contributions for update
to authenticated
using (
  exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
)
with check (
  exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

drop policy if exists "Admins can delete community contributions" on public.community_contributions;
create policy "Admins can delete community contributions"
on public.community_contributions for delete
to authenticated
using (
  exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

grant select on public.community_contributions to anon, authenticated;
grant insert, update, delete on public.community_contributions to authenticated;

-- Contribution photographs use the existing public family-gallery storage bucket.
drop policy if exists "Contribution admins upload photos" on storage.objects;
create policy "Contribution admins upload photos"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'family-gallery'
  and (storage.foldername(name))[1] = 'contributions'
  and exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

drop policy if exists "Contribution admins update photos" on storage.objects;
create policy "Contribution admins update photos"
on storage.objects for update to authenticated
using (
  bucket_id = 'family-gallery'
  and (storage.foldername(name))[1] = 'contributions'
  and exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
)
with check (
  bucket_id = 'family-gallery'
  and (storage.foldername(name))[1] = 'contributions'
  and exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

drop policy if exists "Contribution admins delete photos" on storage.objects;
create policy "Contribution admins delete photos"
on storage.objects for delete to authenticated
using (
  bucket_id = 'family-gallery'
  and (storage.foldername(name))[1] = 'contributions'
  and exists (select 1 from public.family_admins where family_admins.user_id = auth.uid())
);

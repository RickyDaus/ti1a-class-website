-- ============================================================
-- TI 1A UHAMKA — Skema Database, RLS, dan Storage Bucket
-- Jalankan file ini di SQL Editor Supabase.
-- ============================================================

-- 1. Tabel Admin & Fungsi Pengecekan
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admins
    where user_id = auth.uid()
  );
$$;

-- Hanya admin (atau pemilik user_id itu sendiri) yang boleh membaca barisnya di admins
create policy "Admins can read own row"
  on public.admins
  for select
  to authenticated
  using (auth.uid() = user_id);

-- 2. Gallery Photos
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  image_path text not null,
  width int not null default 800,
  height int not null default 800,
  caption text not null default '',
  tags text[] not null default '{}',
  shape text not null default 'auto'
    check (shape in ('auto', 'portrait', 'square', 'landscape', 'tall')),
  taken_on date,
  show_on_home boolean not null default false,
  sample boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_gallery_photos_created_at
  on public.gallery_photos (created_at desc);
create index if not exists idx_gallery_photos_tags
  on public.gallery_photos using gin (tags);
create index if not exists idx_gallery_photos_show_on_home
  on public.gallery_photos (show_on_home);

alter table public.gallery_photos enable row level security;

create policy "Public can read gallery photos"
  on public.gallery_photos
  for select
  to anon, authenticated
  using (true);

create policy "Admins can insert gallery photos"
  on public.gallery_photos
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update gallery photos"
  on public.gallery_photos
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete gallery photos"
  on public.gallery_photos
  for delete
  to authenticated
  using (public.is_admin());

-- 3. Profiles (Tell Me Girls & Boys)
create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  space text not null check (space in ('girls', 'boys')),
  slug text not null,
  nickname text not null,
  photo_path text,
  tagline text not null default '',
  answers jsonb not null default '[]'::jsonb,
  stats jsonb not null default '[]'::jsonb,
  funfacts text[] not null default '{}',
  social jsonb,
  consent boolean not null default false,
  published boolean not null default false,
  featured boolean not null default false,
  sort_order int not null default 0,
  sample boolean not null default false,
  created_at timestamptz not null default now(),
  unique (space, slug)
);

create index if not exists idx_profiles_space_order
  on public.profiles (space, featured desc, sort_order asc, created_at desc);

alter table public.profiles enable row level security;

create policy "Public can read published and consented profiles"
  on public.profiles
  for select
  to anon, authenticated
  using (published = true and consent = true);

create policy "Admins can read all profiles"
  on public.profiles
  for select
  to authenticated
  using (public.is_admin());

create policy "Admins can insert profiles"
  on public.profiles
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update profiles"
  on public.profiles
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete profiles"
  on public.profiles
  for delete
  to authenticated
  using (public.is_admin());

-- 4. Archive Items (Girls & Boys)
create table if not exists public.archive_items (
  id uuid primary key default gen_random_uuid(),
  space text not null check (space in ('girls', 'boys')),
  category text not null,
  title text not null,
  description text not null default '',
  media_type text not null default 'image' check (media_type in ('image', 'video', 'motion')),
  media_path text,
  thumbnail_path text,
  tags text[] not null default '{}',
  date text not null default 'TANGGAL BELUM DIISI',
  featured boolean not null default false,
  sample boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_archive_items_space
  on public.archive_items (space, featured desc, created_at desc);

alter table public.archive_items enable row level security;

create policy "Public can read archive items"
  on public.archive_items
  for select
  to anon, authenticated
  using (true);

create policy "Admins can insert archive items"
  on public.archive_items
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update archive items"
  on public.archive_items
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete archive items"
  on public.archive_items
  for delete
  to authenticated
  using (public.is_admin());

-- 5. Home Slots (hero-1, hero-2, hero-3, featured-memory)
create table if not exists public.home_slots (
  key text primary key,
  image_path text,
  caption text not null default '',
  alt text not null default 'Foto dokumentasi kelas TI 1A UHAMKA',
  updated_at timestamptz not null default now()
);

alter table public.home_slots enable row level security;

create policy "Public can read home slots"
  on public.home_slots
  for select
  to anon, authenticated
  using (true);

create policy "Admins can insert home slots"
  on public.home_slots
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update home slots"
  on public.home_slots
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete home slots"
  on public.home_slots
  for delete
  to authenticated
  using (public.is_admin());

-- 6. Contributors (Credits)
create table if not exists public.contributors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  description text not null default '',
  links jsonb not null default '[]'::jsonb,
  confirmed boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_contributors_order
  on public.contributors (sort_order asc, created_at asc);

alter table public.contributors enable row level security;

create policy "Public can read confirmed contributors"
  on public.contributors
  for select
  to anon, authenticated
  using (confirmed = true);

create policy "Admins can read all contributors"
  on public.contributors
  for select
  to authenticated
  using (public.is_admin());

create policy "Admins can insert contributors"
  on public.contributors
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update contributors"
  on public.contributors
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete contributors"
  on public.contributors
  for delete
  to authenticated
  using (public.is_admin());

-- 7. Storage Bucket "photos" (publik baca, hanya admin upload & hapus)
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'photos',
  'photos',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

create policy "Public can view photos bucket"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'photos');

create policy "Admins can upload to photos bucket"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'photos'
    and public.is_admin()
  );

create policy "Admins can update photos bucket"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'photos'
    and public.is_admin()
  )
  with check (
    bucket_id = 'photos'
    and public.is_admin()
  );

create policy "Admins can delete from photos bucket"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'photos'
    and public.is_admin()
  );

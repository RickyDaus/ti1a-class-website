-- ============================================================
-- TI 1A UHAMKA — Tabel Biodata Mahasiswa & Link Website Pribadi
-- Jalankan file ini di SQL Editor Supabase.
-- ============================================================

create table if not exists public.biodata_students (
  id uuid primary key default gen_random_uuid(),
  nim text not null,
  nama text not null,
  panggilan text not null default '',
  domisili text not null default '',
  asal text not null default '',
  space text not null default 'Boys' check (space in ('Girls', 'Boys')),
  kategori text not null default 'Web Dev',
  kelompok text not null default '',
  website_url text not null default '',
  sample boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_biodata_students_order
  on public.biodata_students (sort_order asc, nama asc);

alter table public.biodata_students enable row level security;

-- Publik boleh membaca daftar biodata
create policy "Public can read biodata students"
  on public.biodata_students
  for select
  to anon, authenticated
  using (true);

-- Hanya admin yang boleh menambah, mengubah, dan menghapus
create policy "Admins can insert biodata students"
  on public.biodata_students
  for insert
  to authenticated
  with check (public.is_admin());

create policy "Admins can update biodata students"
  on public.biodata_students
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

create policy "Admins can delete biodata students"
  on public.biodata_students
  for delete
  to authenticated
  using (public.is_admin());

-- Pastikan hak akses skema/tabel tersedia untuk evaluasi RLS
grant all on table public.biodata_students to anon, authenticated, service_role;

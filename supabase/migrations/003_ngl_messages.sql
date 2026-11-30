-- ============================================================
-- TI 1A UHAMKA — Tabel Pesan NGL (Hanya Admin yang Bisa Membaca)
-- Jalankan file ini di SQL Editor Supabase.
-- ============================================================

create table if not exists public.ngl_messages (
  id uuid primary key default gen_random_uuid(),
  space text not null check (space in ('girls', 'boys')),
  message text not null check (char_length(trim(message)) between 1 and 280),
  created_at timestamptz not null default now()
);

create index if not exists idx_ngl_messages_created_at
  on public.ngl_messages (created_at desc);

alter table public.ngl_messages enable row level security;

-- Publik boleh mengirim (INSERT), tetapi TIDAK boleh membaca (SELECT)
create policy "Anyone can insert ngl message"
  on public.ngl_messages
  for insert
  to anon, authenticated
  with check (
    space in ('girls', 'boys')
    and char_length(trim(message)) between 1 and 280
  );

-- Hanya admin yang boleh membaca dan menghapus pesan NGL
create policy "Admins can read ngl messages"
  on public.ngl_messages
  for select
  to authenticated
  using (public.is_admin());

create policy "Admins can delete ngl messages"
  on public.ngl_messages
  for delete
  to authenticated
  using (public.is_admin());

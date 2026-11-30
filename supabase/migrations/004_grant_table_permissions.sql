-- ============================================================
-- TI 1A UHAMKA — Grant Permissions on Schema Public
-- Jalankan file ini di SQL Editor Supabase.
-- ============================================================

-- 1. Berikan USAGE pada schema public
grant usage on schema public to anon, authenticated, service_role;

-- 2. Berikan hak akses tabel ke role anon, authenticated, dan service_role
-- CATATAN KEAMANAN:
-- RLS (Row Level Security) tetap aktif di seluruh tabel (public.gallery_photos,
-- public.profiles, public.archive_items, public.home_slots, public.contributors,
-- public.ngl_messages, dan public.admins).
-- 'GRANT' di Postgres adalah izin tingkat skema/tabel dasar agar PostgreSQL
-- dapat memproses query dan mengevaluasi aturan RLS (RLS Policies).
-- Akses baca/tulis sebenarnya tetap dibatasi secara ketat oleh RLS policies.
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
grant all on all routines in schema public to anon, authenticated, service_role;

-- 3. Atur default privileges untuk objek baru di masa mendatang
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant all on routines to anon, authenticated, service_role;

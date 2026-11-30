# Perubahan Scope — TI 1A UHAMKA (Iterasi Backend & Admin)

Dokumen ini mencatat pelonggaran scope dari PRD V1 sebelumnya.

## Latar Belakang Perubahan
Pada PRD V1 awal, database produksi, autentikasi, upload media asli, dan dashboard admin masih berada di luar scope. Untuk kebutuhan kelas TI 1A saat ini, pengguna meminta penambahan fitur berikut secara resmi:

1. **Backend Supabase** (`@supabase/supabase-js` & `@supabase/ssr`): Postgres, Auth, dan Storage bucket publik `photos` dengan **Row Level Security (RLS)** aktif di seluruh tabel.
2. **Autentikasi Admin (`/login`)**: Login email/password khusus admin yang terdaftar di tabel `public.admins` (tanpa pendaftaran publik / sign-up).
3. **Dashboard Admin (`/admin`)**: Pengelolaan Gallery (multi-upload + resize gambar di browser), Tell Me Girls & Boys, Archive Girls & Boys, slot foto Beranda (`home_slots`), dan Credits (`contributors`).
4. **Halaman Publik Terhubung Database**:
   - Beranda membaca `home_slots` & `gallery_photos`.
   - `/gallery` membaca `gallery_photos` dengan filter multi-tag di URL (`?tag=...`), bentuk kartu beragam, paginasi, dan Lightbox.
   - `/girls/tell-me` & `/boys/tell-me` membaca `profiles` (`published = true` dan `consent = true`).
   - Slider 9 kartu pada halaman utama Girls' Space.
   - Penghapusan fitur **Lagi Rame** di Boys' Space (dengan redirect ke `/boys`).
   - Archive Girls/Boys & Credits membaca `archive_items` & `contributors`.

## Batasan Tetap Berlaku
- Tidak ada pendaftaran publik (sign-up).
- Tidak menampilkan NIM, nomor telepon, atau alamat pribadi pada modul Tell Me.
- `service_role` key tidak dipakai di kode klien maupun server aplikasi; akses tulis hanya melalui sesi admin yang lolos `public.is_admin()`.
- Fitur **NGL** tetap berstatus demo frontend kecuali disetujui pada tahap opsional terakhir.

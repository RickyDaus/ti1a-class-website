# TI 1A UHAMKA — Website Kelas & Dashboard Admin (V3)

Ruang digital dan direktori interaktif kelas **TI 1A Teknik Informatika UHAMKA** dengan konsep editorial visual *Class Zine*, didukung oleh Next.js 16 (App Router), Tailwind CSS v4, dan backend Supabase (Postgres, Auth, Storage, & Row Level Security).

---

## 🎨 Konsep Visual & Struktur Halaman

Desain mengusung tema **Class Zine** dengan garis border tegas (1.5px ink), aksen bayangan kartun, tipografi editorial (*Bricolage Grotesque* & *Instrument Sans*), dan palet tematik:

### 1. Ruang Publik
- **Beranda (`/`)** — *Netral (#F2F3EE & #14171F)*: Titik temu komunitas, slot foto hero dinamis dari Supabase (`home_slots`), pratinjau gallery kelas, ringkasan biodata formal, dan banner Credits.
- **Gallery (`/gallery`)** — *Netral*: Grid foto kebersamaan kelas dengan dukungan multi-tag filter via URL (`?tag=...`), bentuk kartu dinamis (portrait, landscape, square), paginasi, dan Lightbox modal interaktif.
- **Biodata Formal (`/biodata`)** — *Netral*: Direktori biodata formal untuk dosen dan kelas (pencarian nama/NIM/asal sekolah, filter kategori, modal profil lengkap, dan mode cetak PDF).
- **Girls' Space (`/girls`)** — *Strawberry Milk (#FFF0F6, #FF5FA2, #C2185B)*:
  - Tampilan utama dengan **karusel geser kartu fokus** (kartu samping blur).
  - **Tell Me (`/girls/tell-me` & `/girls/tell-me/[slug]`)**: Biodata santai (Q&A) dan Funfact (hanya menampilkan profil yang telah disetujui & dipublikasikan).
  - **Archive Girls (`/girls/archive`)**: Arsip foto/video/momen khusus Girls' Space.
  - **NGL Girls (`/girls/ngl`)**: Pengiriman pesan anonim langsung ke database.
- **Boys' Space (`/boys`)** — *Electric Blue & Lime (#EAF1FF, #2457FF, #D7FF3F)*:
  - Tampilan utama dengan **Player Spotlight Carousel**.
  - **Player Card (`/boys/player-card` & `/boys/player-card/[slug]`)**: Kartu profil bergaya *player stats*, tanya-jawab santai, dan Funfact.
  - **Archive Boys (`/boys/archive`)**: Arsip momen khusus Boys' Space.
  - **NGL Boys (`/boys/ngl`)**: Pengiriman pesan anonim langsung ke database.
  - *(Fitur lama 'Lagi Rame' dialihkan otomatis ke `/boys`)*.
- **Credits (`/credits`)**: Daftar kontributor pengembang dan pembuat konten website kelas.

### 2. Panel Admin (`/admin`)
Area khusus pengurus kelas yang terlindungi autentikasi ketat:
- **Login Admin (`/login`)**: Autentikasi email dan password khusus admin yang terdaftar di database `public.admins`.
- **Ringkasan Admin (`/admin`)**: Statistik jumlah foto, profil, arsip, dan notifikasi profil yang belum disetujui.
- **Kelola Gallery (`/admin/gallery`)**: Multi-upload foto ke Supabase Storage, auto-resize di browser sebelum upload, edit caption/tags/shape/slot beranda, dan hapus foto.
- **Atur Beranda (`/admin/home`)**: Pemilihan foto untuk slot `hero-1`, `hero-2`, `hero-3`, dan `featured-memory`.
- **Kelola Tell Me (`/admin/profiles`)**: Manajemen profil Girls & Boys, toggle izin tampil (`consent`), toggle publikasi (`published`), dan penentuan profil unggulan (`featured`).
- **Kelola Archive (`/admin/archive`)**: Unggah dan kelola item dokumentasi kegiatan khusus Girls & Boys.
- **Kelola Credits (`/admin/credits`)**: Tambah, ubah, dan susun urutan kontributor website.
- **Kotak Masuk NGL (`/admin/ngl`)**: Baca dan hapus pesan anonim yang dikirimkan ke Girls' Space dan Boys' Space.

---

## 🔒 Keamanan & Kebijakan Privasi

1. **Row Level Security (RLS)** aktif di 100% tabel PostgreSQL (`gallery_photos`, `profiles`, `archive_items`, `home_slots`, `contributors`, `ngl_messages`, `admins`) dan Storage bucket `photos`.
2. **Tanpa Pendaftaran Publik (Sign-Up)**: Hanya pengguna yang diundang dan didaftarkan langsung ke tabel `public.admins` oleh pengelola database yang dapat masuk ke `/admin`.
3. **Privasi Siswa**: Data pribadi sensitif seperti NIM, nomor telepon, dan alamat domisili **dilarang keras** ditampilkan di modul Tell Me maupun Player Card publik.
4. **Kunci Rahasia Terlindungi**: Aplikasi hanya menggunakan `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Kunci `service_role` **tidak pernah disematkan** pada kode sumber frontend maupun server.

---

## 🛠️ Panduan Instalasi & Pengembangan Lokal

### 1. Persyaratan Sistem
- Node.js versi 20 atau lebih baru.
- Akun Supabase aktif.

### 2. Clone & Install Dependensi
```bash
git clone <url-repository>
cd ti1a-class-website
npm install
```

### 3. Konfigurasi Environment Variables
Salin file `.env.example` menjadi `.env.local`:
```bash
cp .env.example .env.local
```
Isi konfigurasi Supabase Anda:
```env
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-id>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<your-anon-key>
```

### 4. Eksekusi Migrasi Database di Supabase
Buka **SQL Editor** pada Dashboard proyek Supabase Anda dan jalankan file migrasi berikut secara berurutan:
1. `supabase/migrations/001_schema_and_rls.sql` — Membuat skema tabel, fungsi `is_admin()`, kebijakan RLS, dan Storage bucket `photos`.
2. `supabase/migrations/002_seed_sample.sql` — Mengisi data awal percontohan (biodata, slot beranda, gallery).
3. `supabase/migrations/003_ngl_messages.sql` — Membuat tabel pesan anonim NGL beserta proteksi RLS.
4. `supabase/migrations/004_grant_table_permissions.sql` — Memberikan izin skema PostgreSQL untuk role `anon` dan `authenticated`.

### 5. Menambahkan Akun Admin Pertama
1. Buka menu **Authentication -> Users** di dashboard Supabase.
2. Klik **Add User** -> **Create User**, masukkan email dan password (misal: `admin@ti1a.ac.id`), lalu aktifkan **Auto Confirm User**.
3. Buka **SQL Editor** di Supabase, lalu jalankan query berikut untuk mendaftarkan user tersebut sebagai admin:
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'admin@ti1a.ac.id';
   ```

### 6. Menjalankan Server Pengembangan
```bash
npm run dev
```
Buka browser di `http://localhost:3000`.

---

## 🧪 Pengujian & Quality Assurance (QA)

Aplikasi dilengkapi dengan test suite dan validator standar industri:

```bash
# 1. Jalankan linter ESLint
npm run lint

# 2. Uji keamanan Row Level Security (RLS) otomatis
npm run test:rls

# 3. Uji kompilasi build produksi Next.js
npm run build
```

---

## 🚀 Panduan Deployment ke Vercel

### Langkah 1: Hubungkan Repositori ke Vercel
1. Masuk ke dashboard [Vercel](https://vercel.com) dan klik **Add New Project**.
2. Impor repositori GitHub `ti1a-class-website`.
3. Pada bagian **Framework Preset**, pastikan terdeteksi **Next.js**.

### Langkah 2: Konfigurasi Environment Variables di Vercel
Pada menu **Environment Variables**, tambahkan dua variabel berikut untuk lingkungan **Production**, **Preview**, dan **Development**:
- `NEXT_PUBLIC_SUPABASE_URL`: `https://<your-project-id>.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: `<your-supabase-anon-key>`

Klik **Deploy**. Vercel akan otomatis melakukan proses build dan menerbitkan domain produksi (misal: `https://ti1a-class-website.vercel.app`).

### Langkah 3: Konfigurasi URL Redirect di Supabase Auth
Agar sesi login admin dan cookie SSR berjalan sempurna di domain Vercel:
1. Buka Dashboard Supabase -> **Authentication** -> **URL Configuration**.
2. Di bagian **Site URL**, masukkan URL produksi Vercel:
   `https://ti1a-class-website.vercel.app`
3. Di bagian **Redirect URLs**, tambahkan:
   - `https://ti1a-class-website.vercel.app/**`
   - `http://localhost:3000/**` (untuk pengembangan lokal)
4. Klik **Save**.

---

## 👥 Pengembang & Kontributor
- **Kelas TI 1A** — Teknik Informatika, Fakultas Teknik, Universitas Muhammadiyah Prof. DR. HAMKA (UHAMKA).

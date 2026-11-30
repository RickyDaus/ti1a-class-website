-- ============================================================
-- TI 1A UHAMKA — Seed Data Contoh (Opsional)
-- Semua entri ditandai sample = true agar jelas sebagai data contoh.
-- ============================================================

-- Home Slots awal (tanpa image_path agar tampil placeholder FOTO CONTOH)
insert into public.home_slots (key, image_path, caption, alt)
values
  ('hero-1', null, 'Kuliah Umum · P.01', 'Contoh foto kegiatan kuliah umum TI 1A'),
  ('hero-2', null, 'Foto Angkatan Edisi 01', 'Contoh foto angkatan kelas TI 1A UHAMKA'),
  ('hero-3', null, 'Lab Komputer', 'Contoh foto suasana lab komputer TI 1A'),
  ('featured-memory', null, 'Momen Awal Semester 1', 'Contoh foto momen pilihan kelas TI 1A')
on conflict (key) do nothing;

-- Contoh Gallery Photos
insert into public.gallery_photos (image_path, width, height, caption, tags, shape, taken_on, show_on_home, sample)
values
  ('', 1200, 900, 'Maba Day & Pengenalan Kampus (Contoh)', array['kampus', 'kelas'], 'landscape', null, true, true),
  ('', 900, 1200, 'Praktikum Algoritma Perdana (Contoh)', array['kelas'], 'portrait', null, true, true),
  ('', 1000, 1000, 'Nongkrong Kantin B2 (Contoh)', array['random'], 'square', null, true, true),
  ('', 1200, 900, 'Latihan Futsal Kelas (Contoh)', array['kegiatan'], 'landscape', null, true, true),
  ('', 900, 1350, 'Belajar Kalkulus Bareng (Contoh)', array['kelas'], 'tall', null, true, true),
  ('', 1000, 1000, 'Foto Angkatan Edisi 01 (Contoh)', array['kegiatan', 'kampus'], 'square', null, true, true);

-- Contoh Profiles Girls & Boys (published = true & consent = true agar langsung terlihat sebagai contoh)
insert into public.profiles (space, slug, nickname, photo_path, tagline, answers, stats, funfacts, social, consent, published, featured, sort_order, sample)
values
  (
    'girls',
    'contoh-1',
    'Nama Panggilan 01 (Contoh)',
    null,
    'Contoh tagline singkat mahasiswi TI 1A.',
    '[{"q":"Panggilan","a":"Diisi nanti"},{"q":"Zodiak","a":"Diisi nanti"},{"q":"Hobi","a":"Diisi nanti"},{"q":"Lagu on repeat","a":"Diisi nanti"},{"q":"Comfort food","a":"Diisi nanti"},{"q":"Pesan buat TI 1A","a":"Semangat terus sampai lulus bareng!"}]'::jsonb,
    '[]'::jsonb,
    array['Contoh funfact 1: Selalu bawa catatan warna-warni setiap kuliah pagi.', 'Contoh funfact 2: Suka ngerjain UI sambil minum matcha.'],
    null,
    true,
    true,
    true,
    1,
    true
  ),
  (
    'girls',
    'contoh-2',
    'Nama Panggilan 02 (Contoh)',
    null,
    'Contoh profil santai mahasiswi TI 1A.',
    '[{"q":"Panggilan","a":"Diisi nanti"},{"q":"Zodiak","a":"Diisi nanti"},{"q":"Hobi","a":"Diisi nanti"},{"q":"Pesan buat TI 1A","a":"Jangan lupa sarapan sebelum masuk lab."}]'::jsonb,
    '[]'::jsonb,
    array['Contoh funfact 1: Paling sering jadi pengingat jadwal kuis dan tugas lab.'],
    null,
    true,
    true,
    false,
    2,
    true
  ),
  (
    'boys',
    'player-1',
    'Nama Panggilan 01 (Contoh)',
    null,
    'Contoh tagline singkat ala player card.',
    '[{"q":"Panggilan","a":"Diisi nanti"},{"q":"Hobi","a":"Diisi nanti"},{"q":"Playlist andalan","a":"Diisi nanti"},{"q":"Pesan buat TI 1A","a":"Gas terus praktikum dan mabarnya!"}]'::jsonb,
    '[{"label":"MAIN GAME","value":"-"},{"label":"ROLE","value":"-"},{"label":"TIM FAVORIT","value":"-"},{"label":"POSISI FUTSAL","value":"-"},{"label":"SETUP","value":"-"},{"label":"MAKANAN ANDALAN","value":"-"}]'::jsonb,
    array['Contoh funfact 1: Pernah nyari bug 1 jam ternyata cuma lupa save file.'],
    null,
    true,
    true,
    true,
    1,
    true
  )
on conflict (space, slug) do nothing;

-- Contoh Archive Items
insert into public.archive_items (space, category, title, description, media_type, media_path, thumbnail_path, tags, date, featured, sample)
values
  ('girls', 'Photo Dump', 'Contoh: Photo Dump Lab Komputer', 'Potret meja praktikum dan catatan di tengah tugas Alpro.', 'image', null, null, array['lab', 'alpro'], 'TANGGAL BELUM DIISI', true, true),
  ('boys', 'Momen Lab', 'Contoh: Momen Ngoding & Debug di Lab', 'Dokumentasi anak-anak cowok mengerjakan modul pemrograman dasar.', 'image', null, null, array['lab', 'coding'], 'TANGGAL BELUM DIISI', true, true);

-- Contoh Contributors (confirmed = true agar tampil sebagai placeholder awal)
insert into public.contributors (name, role, description, links, confirmed, sort_order)
values
  ('Nama Anggota (Contoh)', 'Frontend Developer', 'Pengembangan antarmuka website kelas TI 1A.', '[]'::jsonb, true, 1),
  ('Nama Anggota (Contoh)', 'UI/UX & Design System', 'Perancangan tata letak Class Zine.', '[]'::jsonb, true, 2),
  ('Nama Anggota (Contoh)', 'Deployment / Hosting', 'Pengelolaan domain dan deployment Vercel.', '[]'::jsonb, true, 3);

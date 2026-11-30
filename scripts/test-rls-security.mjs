import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

// Baca .env.local secara manual tanpa dependensi tambahan
function loadEnv() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    console.error("❌ File .env.local tidak ditemukan!");
    process.exit(1);
  }

  const content = fs.readFileSync(envPath, "utf-8");
  const env = {};
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx !== -1) {
      const key = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim();
      env[key] = val;
    }
  }
  return env;
}

const env = loadEnv();
const supabaseUrl = env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ NEXT_PUBLIC_SUPABASE_URL atau NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi di .env.local!");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
});

let passedCount = 0;
let failedCount = 0;

function assert(condition, testName, detail = "") {
  if (condition) {
    console.log(`  ✅ PASS: ${testName} ${detail ? `(${detail})` : ""}`);
    passedCount++;
  } else {
    console.error(`  ❌ FAIL: ${testName} ${detail ? `— ${detail}` : ""}`);
    failedCount++;
  }
}

async function runTests() {
  console.log("============================================================");
  console.log("🔒 PENGUJIAN KEAMANAN RLS (ROW LEVEL SECURITY) TI 1A UHAMKA");
  console.log(`🎯 Target URL: ${supabaseUrl}`);
  console.log("👤 Role: anon (Pengunjung publik tanpa autentikasi admin)");
  console.log("============================================================\n");

  // TEST 1: Baca tabel publik
  console.log("--- 1. Uji Baca Tabel Publik (Anon Read Permissions) ---");
  {
    const { error } = await supabase.from("gallery_photos").select("id").limit(1);
    assert(!error, "Publik bisa membaca tabel gallery_photos", error?.message);
  }
  {
    const { error } = await supabase.from("archive_items").select("id").limit(1);
    assert(!error, "Publik bisa membaca tabel archive_items", error?.message);
  }
  {
    const { error } = await supabase.from("home_slots").select("key").limit(1);
    assert(!error, "Publik bisa membaca tabel home_slots", error?.message);
  }
  {
    const { data, error } = await supabase.from("profiles").select("id, published, consent").limit(5);
    const allValid = !error && (data?.every((p) => p.published === true && p.consent === true) ?? true);
    assert(
      !error && allValid,
      "Publik hanya bisa membaca profil yang published=true & consent=true",
      error?.message || `Terbaca: ${data?.length || 0} profil`
    );
  }
  {
    const { data, error } = await supabase.from("contributors").select("id, confirmed").limit(5);
    const allConfirmed = !error && (data?.every((c) => c.confirmed === true) ?? true);
    assert(
      !error && allConfirmed,
      "Publik hanya bisa membaca kontributor yang confirmed=true",
      error?.message || `Terbaca: ${data?.length || 0} kontributor`
    );
  }

  // TEST 2: Isolasi Data Rahasia
  console.log("\n--- 2. Uji Isolasi Data Rahasia & Privasi ---");
  {
    const { data, error } = await supabase.from("ngl_messages").select("id, message");
    // Anon tidak boleh melihat isi ngl_messages (harus kosong atau error)
    const isProtected = error || (data && data.length === 0);
    assert(
      isProtected,
      "Publik TIDAK BISA membaca pesan NGL (wajib kosong/ditolak RLS)",
      `Jumlah terbaca: ${data?.length ?? 0}`
    );
  }
  {
    const { data, error } = await supabase.from("admins").select("user_id");
    const isProtected = error || (data && data.length === 0);
    assert(
      isProtected,
      "Publik TIDAK BISA membaca daftar user di tabel admins",
      `Jumlah terbaca: ${data?.length ?? 0}`
    );
  }
  {
    const { data, error } = await supabase.rpc("is_admin");
    assert(
      !error && data === false,
      "RPC is_admin mengembalikan false untuk sesi anon",
      `Hasil is_admin: ${data}`
    );
  }

  // TEST 3: Blokir Akses Tulis Publik (Mutasi Ilegal)
  console.log("\n--- 3. Uji Blokir Akses Tulis Publik (Anon Write Block) ---");
  {
    const { error } = await supabase.from("gallery_photos").insert({
      image_path: "https://example.com/hacker.jpg",
      caption: "Injeksi ilegal",
    });
    assert(
      Boolean(error),
      "Publik DITOLAK saat mencoba INSERT ke gallery_photos",
      error ? `Pesan: ${error.message}` : "BOCOR! Anon berhasil insert!"
    );
  }
  {
    const { error } = await supabase.from("profiles").insert({
      space: "girls",
      slug: "hacker-test",
      nickname: "Hacker",
    });
    assert(
      Boolean(error),
      "Publik DITOLAK saat mencoba INSERT ke profiles",
      error ? `Pesan: ${error.message}` : "BOCOR! Anon berhasil insert!"
    );
  }
  {
    const { error } = await supabase.from("archive_items").insert({
      space: "boys",
      category: "Test",
      title: "Ilegal",
    });
    assert(
      Boolean(error),
      "Publik DITOLAK saat mencoba INSERT ke archive_items",
      error ? `Pesan: ${error.message}` : "BOCOR! Anon berhasil insert!"
    );
  }
  {
    const { error } = await supabase.from("home_slots").insert({
      key: "hacker-slot",
      caption: "Ilegal",
    });
    assert(
      Boolean(error),
      "Publik DITOLAK saat mencoba INSERT ke home_slots",
      error ? `Pesan: ${error.message}` : "BOCOR! Anon berhasil insert!"
    );
  }
  {
    const { error } = await supabase.from("contributors").insert({
      name: "Hacker",
      role: "Impostor",
    });
    assert(
      Boolean(error),
      "Publik DITOLAK saat mencoba INSERT ke contributors",
      error ? `Pesan: ${error.message}` : "BOCOR! Anon berhasil insert!"
    );
  }

  // TEST 4: Izin Kirim Pesan NGL (Public Insert Allowed)
  console.log("\n--- 4. Uji Pengiriman Pesan Anonim NGL ---");
  {
    const testMsg = `Pesan uji QA otomatis [${new Date().toISOString()}]`;
    const { error } = await supabase.from("ngl_messages").insert({
      space: "girls",
      message: testMsg,
    });

    assert(
      !error,
      "Publik DIIZINKAN mengirim pesan NGL yang valid (1-280 karakter)",
      error?.message
    );
  }
  {
    // Validasi space salah
    const { error } = await supabase.from("ngl_messages").insert({
      space: "invalid_space",
      message: "Halo",
    });
    assert(
      Boolean(error),
      "Publik DITOLAK mengirim pesan NGL dengan kategori space tidak valid",
      error ? `Ditolak: ${error.message}` : "Bocor!"
    );
  }

  // TEST 5: Storage Bucket Photos
  console.log("\n--- 5. Uji Keamanan Supabase Storage (Bucket 'photos') ---");
  {
    const { data: bucketFiles, error } = await supabase.storage.from("photos").list();
    assert(
      !error,
      "Publik bisa melihat/list file di bucket photos",
      error?.message || `File terdaftar: ${bucketFiles?.length || 0}`
    );
  }
  {
    // Publik mencoba upload langsung file ke storage tanpa login admin
    const dummyBuffer = Buffer.from("fake image data");
    const { error } = await supabase.storage
      .from("photos")
      .upload("test-anon-exploit.jpg", dummyBuffer, { contentType: "image/jpeg" });

    assert(
      Boolean(error),
      "Publik DITOLAK saat upload langsung ke bucket photos",
      error ? `Ditolak: ${error.message}` : "BOCOR! Anon bisa upload langsung!"
    );
  }

  console.log("\n============================================================");
  console.log(`HASIL AKHIR: ${passedCount} PASS, ${failedCount} FAIL`);
  console.log("============================================================");

  if (failedCount > 0) {
    process.exit(1);
  } else {
    process.exit(0);
  }
}

runTests().catch((err) => {
  console.error("Terjadi kesalahan runtime pengujian:", err);
  process.exit(1);
});

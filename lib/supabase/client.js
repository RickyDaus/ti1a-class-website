import { createBrowserClient } from "@supabase/ssr";

/**
 * Membuat Supabase client untuk komponen di browser (Client Components).
 * Hanya memakai anon key publik; seluruh proteksi data diatur lewat RLS di Postgres.
 */
export function createClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi di .env.local"
    );
  }

  return createBrowserClient(url, anonKey);
}

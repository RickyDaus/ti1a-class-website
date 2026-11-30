import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { connection } from "next/server";

/**
 * Membuat Supabase client untuk Server Components, Server Actions, dan Route Handlers.
 * Di Next.js 16 (dengan cacheComponents), connection() dan cookies() di-await
 * agar eksekusi berjalan pada request-time di dalam boundary <Suspense>.
 */
export async function createClient() {
  await connection();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY belum diisi di .env.local"
    );
  }

  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Aman diabaikan saat dipanggil dari Server Component read-only;
          // penyegaran cookie sesi ditangani oleh proxy.js.
        }
      },
    },
  });
}

/**
 * Mengecek apakah user yang sedang login terdaftar di tabel public.admins.
 */
export async function getCurrentAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { user: null, isAdmin: false };
  }

  const { data: isAdmin, error: adminErr } = await supabase.rpc("is_admin");

  return {
    user,
    isAdmin: Boolean(!adminErr && isAdmin),
  };
}

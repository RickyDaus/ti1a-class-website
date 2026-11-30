import { Suspense } from "react";
import { redirect } from "next/navigation";
import Container from "../../components/ui/Container";
import LoginForm from "../../components/auth/LoginForm";
import { getCurrentAdmin } from "../../lib/supabase/server";

export const metadata = {
  title: "Login Admin — TI 1A UHAMKA",
  description: "Halaman masuk khusus admin website kelas TI 1A UHAMKA.",
};

async function LoginContent({ searchParams }) {
  const params = await searchParams;
  const initialError = typeof params?.error === "string" ? params.error : "";

  try {
    const { isAdmin } = await getCurrentAdmin();
    if (isAdmin) {
      redirect("/admin");
    }
  } catch {
    // Jika env Supabase belum diisi, tetap tampilkan form login dengan aman
  }

  return <LoginForm initialError={initialError} />;
}

export default function LoginPage({ searchParams }) {
  return (
    <Container className="py-10 md:py-16">
      <Suspense
        fallback={
          <div className="max-w-md mx-auto bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
            Memuat halaman login...
          </div>
        }
      >
        <LoginContent searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}

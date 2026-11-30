import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentAdmin } from "../../lib/supabase/server";
import AdminShell from "../../components/admin/AdminShell";

async function AdminGuard({ children }) {
  let auth = { user: null, isAdmin: false };
  try {
    auth = await getCurrentAdmin();
  } catch {
    redirect("/login");
  }

  if (!auth.user) {
    redirect("/login");
  }

  if (!auth.isAdmin) {
    redirect("/login?error=unauthorized");
  }

  return <AdminShell userEmail={auth.user.email || ""}>{children}</AdminShell>;
}

export default function AdminLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-10 font-mono text-xs uppercase">
          Memeriksa sesi admin...
        </div>
      }
    >
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}

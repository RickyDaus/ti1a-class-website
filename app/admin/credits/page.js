import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminCreditsClient from "../../../components/admin/AdminCreditsClient";

export const metadata = {
  title: "Kelola Credits — Admin TI 1A UHAMKA",
};

async function AdminCreditsContent() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("contributors")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat daftar kontributor: {error.message}
      </div>
    );
  }

  return <AdminCreditsClient initialContributors={data || []} />;
}

export default function AdminCreditsPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat data credits...
        </div>
      }
    >
      <AdminCreditsContent />
    </Suspense>
  );
}

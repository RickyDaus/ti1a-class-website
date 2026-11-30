import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminProfilesClient from "../../../components/admin/AdminProfilesClient";

export const metadata = {
  title: "Kelola Tell Me — Admin TI 1A UHAMKA",
};

async function AdminProfilesContent() {
  const supabase = await createClient();
  const { data: profiles, error } = await supabase
    .from("profiles")
    .select("*")
    .order("space", { ascending: true })
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat daftar profil: {error.message}
      </div>
    );
  }

  return <AdminProfilesClient initialProfiles={profiles || []} />;
}

export default function AdminProfilesPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat data profil...
        </div>
      }
    >
      <AdminProfilesContent />
    </Suspense>
  );
}

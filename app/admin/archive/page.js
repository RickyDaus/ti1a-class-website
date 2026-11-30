import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminArchiveClient from "../../../components/admin/AdminArchiveClient";

export const metadata = {
  title: "Kelola Archive — Admin TI 1A UHAMKA",
};

async function AdminArchiveContent() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("archive_items")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat archive: {error.message}
      </div>
    );
  }

  return <AdminArchiveClient initialItems={data || []} />;
}

export default function AdminArchivePage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat data archive...
        </div>
      }
    >
      <AdminArchiveContent />
    </Suspense>
  );
}

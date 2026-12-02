import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminBiodataClient from "../../../components/admin/AdminBiodataClient";

export const metadata = {
  title: "Kelola Biodata — Admin TI 1A UHAMKA",
};

async function AdminBiodataContent() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("biodata_students")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("nama", { ascending: true });

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat daftar biodata: {error.message}
      </div>
    );
  }

  return <AdminBiodataClient initialStudents={data || []} />;
}

export default function AdminBiodataPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat data biodata mahasiswa...
        </div>
      }
    >
      <AdminBiodataContent />
    </Suspense>
  );
}

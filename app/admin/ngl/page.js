import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminNglClient from "../../../components/admin/AdminNglClient";

export const metadata = {
  title: "Kotak Masuk NGL — Admin TI 1A UHAMKA",
};

async function AdminNglContent() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("ngl_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat pesan NGL: {error.message}
      </div>
    );
  }

  return <AdminNglClient initialMessages={data || []} />;
}

export default function AdminNglPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat kotak masuk NGL...
        </div>
      }
    >
      <AdminNglContent />
    </Suspense>
  );
}

import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminHomeSlotsClient from "../../../components/admin/AdminHomeSlotsClient";

export const metadata = {
  title: "Atur Beranda — Admin TI 1A UHAMKA",
};

async function AdminHomeContent() {
  const supabase = await createClient();
  const { data: slots, error } = await supabase
    .from("home_slots")
    .select("*");

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat slot beranda: {error.message}
      </div>
    );
  }

  return <AdminHomeSlotsClient initialSlots={slots || []} />;
}

export default function AdminHomePage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat slot foto beranda...
        </div>
      }
    >
      <AdminHomeContent />
    </Suspense>
  );
}

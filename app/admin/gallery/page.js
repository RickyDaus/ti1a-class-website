import { Suspense } from "react";
import { createClient } from "../../../lib/supabase/server";
import AdminGalleryClient from "../../../components/admin/AdminGalleryClient";

export const metadata = {
  title: "Kelola Gallery — Admin TI 1A UHAMKA",
};

async function AdminGalleryContent() {
  const supabase = await createClient();
  const { data: photos, error } = await supabase
    .from("gallery_photos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <div className="bg-surface-card border-[1.5px] border-status-error rounded-xl p-5 text-sm text-status-error">
        Gagal memuat data gallery: {error.message}
      </div>
    );
  }

  return <AdminGalleryClient initialPhotos={photos || []} />;
}

export default function AdminGalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-6 font-mono text-xs uppercase">
          Memuat daftar foto gallery...
        </div>
      }
    >
      <AdminGalleryContent />
    </Suspense>
  );
}

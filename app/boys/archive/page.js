import { Suspense } from "react";
import SpaceArchiveClient from "../../../components/archive/SpaceArchiveClient";
import { boysSubNavItems } from "../../../components/boys/BoysClient";
import { getArchiveItems } from "../../../lib/supabase/queries";

export const metadata = {
  title: "Archive Boys — TI 1A UHAMKA",
  description: "Arsip foto dan momen khusus Boys' Space TI 1A UHAMKA.",
};

async function BoysArchiveContent() {
  const items = await getArchiveItems("boys");
  return (
    <SpaceArchiveClient
      space="boys"
      subNavItems={boysSubNavItems}
      categories={["Momen Lab", "Futsal", "Vlog", "Photo Dump", "Memories"]}
      items={items}
      title="// Archive Boys' Space"
      subtitle="Dokumentasi foto, vlog, futsal, dan momen lab khusus Boys' Space TI 1A."
    />
  );
}

export default function BoysArchivePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[920px] mx-auto px-4 py-10 font-mono text-xs uppercase">
          Memuat Archive Boys...
        </div>
      }
    >
      <BoysArchiveContent />
    </Suspense>
  );
}

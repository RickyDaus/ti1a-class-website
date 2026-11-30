import { Suspense } from "react";
import SpaceArchiveClient from "../../../components/archive/SpaceArchiveClient";
import { girlsSubNavItems } from "../../../components/girls/GirlsClient";
import { getArchiveItems } from "../../../lib/supabase/queries";

export const metadata = {
  title: "Archive Girls — TI 1A UHAMKA",
  description: "Arsip foto dan momen khusus Girls' Space TI 1A UHAMKA.",
};

async function GirlsArchiveContent() {
  const items = await getArchiveItems("girls");
  return (
    <SpaceArchiveClient
      space="girls"
      subNavItems={girlsSubNavItems}
      categories={["TikTok/Video", "Live Photo", "Vlog", "Photo Dump", "Memories"]}
      items={items}
      title="Archive Girls' Space"
      subtitle="Koleksi foto, video, dan momen khusus Girls' Space TI 1A."
    />
  );
}

export default function GirlsArchivePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[920px] mx-auto px-4 py-10 font-mono text-xs uppercase">
          Memuat Archive Girls...
        </div>
      }
    >
      <GirlsArchiveContent />
    </Suspense>
  );
}

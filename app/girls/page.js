import { Suspense } from "react";
import GirlsClient from "../../components/girls/GirlsClient";
import { getPublishedProfiles } from "../../lib/supabase/queries";
import { girlsProfiles } from "../../data/girls/profiles";

export const metadata = {
  title: "Girls' Space — TI 1A UHAMKA",
  description:
    "Ruang khusus mahasiswi TI 1A: Tell Me (biodata + funfact), Archive Girls, dan NGL demo.",
};

async function GirlsContent() {
  const dbProfiles = await getPublishedProfiles("girls");
  // Prioritas utama: data langsung dari Supabase backend.
  // Fallback: data contoh girlsProfiles jika database masih kosong.
  const activeProfiles = dbProfiles && dbProfiles.length > 0 ? dbProfiles : girlsProfiles;

  return (
    <GirlsClient
      sliderProfiles={activeProfiles.slice(0, 9)}
      totalProfilesCount={activeProfiles.length}
    />
  );
}

export default function GirlsPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-10 font-mono text-xs uppercase">
          Memuat Girls&apos; Space...
        </div>
      }
    >
      <GirlsContent />
    </Suspense>
  );
}

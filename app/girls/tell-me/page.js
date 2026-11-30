import { Suspense } from "react";
import ProfileDirectory from "../../../components/profile/ProfileDirectory";
import { girlsSubNavItems } from "../../../components/girls/GirlsClient";
import { getPublishedProfiles } from "../../../lib/supabase/queries";

export const metadata = {
  title: "Tell Me (Biodata & Funfact) — Girls' Space TI 1A",
  description:
    "Kenalan santai dengan mahasiswi TI 1A melalui kartu Tell Me dan funfact.",
};

async function GirlsTellMeContent() {
  const profiles = await getPublishedProfiles("girls");
  return (
    <ProfileDirectory
      space="girls"
      profiles={profiles}
      subNavItems={girlsSubNavItems}
      basePath="/girls/tell-me"
      heading="Tell Me"
      subtext="Kenalan sama anak TI 1A, versi"
    />
  );
}

export default function GirlsTellMePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-10 font-mono text-xs uppercase">
          Memuat profil Tell Me...
        </div>
      }
    >
      <GirlsTellMeContent />
    </Suspense>
  );
}

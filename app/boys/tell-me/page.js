import { Suspense } from "react";
import ProfileDirectory from "../../../components/profile/ProfileDirectory";
import { getPublishedProfiles } from "../../../lib/supabase/queries";

export const metadata = {
  title: "Tell Me (Player Card & Funfact) — Boys' Space TI 1A",
  description:
    "Daftar Player Card mahasiswa TI 1A lengkap dengan stat block, tanya-jawab santai, dan funfact.",
};

const boysNav = [
  { label: "Utama", href: "/boys", exact: true },
  { label: "Tell Me", href: "/boys/tell-me" },
  { label: "Archive", href: "/boys/archive" },
  { label: "NGL", href: "/boys/ngl" },
];

async function BoysTellMeContent() {
  const profiles = await getPublishedProfiles("boys");
  return (
    <ProfileDirectory
      space="boys"
      profiles={profiles}
      subNavItems={boysNav}
      basePath="/boys/tell-me"
      heading="// Tell Me"
      subtext="Kenalan sama anak TI 1A, versi"
    />
  );
}

export default function BoysTellMePage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1120px] mx-auto px-4 md:px-10 py-10 font-mono text-xs uppercase">
          Memuat profil Boys...
        </div>
      }
    >
      <BoysTellMeContent />
    </Suspense>
  );
}

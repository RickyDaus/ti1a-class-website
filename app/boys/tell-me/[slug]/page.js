import { Suspense } from "react";
import Link from "next/link";
import ProfileDetail from "../../../../components/profile/ProfileDetail";
import Container from "../../../../components/ui/Container";
import { getPublishedProfiles } from "../../../../lib/supabase/queries";

const boysNav = [
  { label: "Utama", href: "/boys", exact: true },
  { label: "Tell Me", href: "/boys/tell-me" },
  { label: "Archive", href: "/boys/archive" },
  { label: "NGL", href: "/boys/ngl" },
];

async function BoysTellMeDetailContent({ params }) {
  const { slug } = await params;
  const profiles = await getPublishedProfiles("boys");
  const profile = profiles.find((p) => p.slug === slug);

  if (!profile) {
    return (
      <Container className="py-12 text-center flex flex-col items-center gap-3">
        <h1 className="font-display text-2xl font-bold text-boys-navy">
          Profil tidak ditemukan
        </h1>
        <p className="text-sm text-boys-muted">
          Data untuk tautan tersebut belum tersedia atau belum dipublikasikan.
        </p>
        <Link
          href="/boys/tell-me"
          className="min-h-[44px] px-4 rounded-lg bg-boys-blue text-white border-[1.5px] border-boys-navy font-mono text-xs font-bold uppercase inline-flex items-center"
        >
          Kembali ke Tell Me
        </Link>
      </Container>
    );
  }

  return (
    <ProfileDetail
      profile={profile}
      allProfiles={profiles}
      space="boys"
      subNavItems={boysNav}
      basePath="/boys/tell-me"
      backLabel="Kembali ke Tell Me"
    />
  );
}

export default function BoysTellMeDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[820px] mx-auto px-4 py-10 font-mono text-xs uppercase">
          Memuat detail profil...
        </div>
      }
    >
      <BoysTellMeDetailContent params={params} />
    </Suspense>
  );
}

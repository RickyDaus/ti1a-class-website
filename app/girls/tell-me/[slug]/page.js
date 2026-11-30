import { Suspense } from "react";
import Link from "next/link";
import ProfileDetail from "../../../../components/profile/ProfileDetail";
import { girlsSubNavItems } from "../../../../components/girls/GirlsClient";
import Container from "../../../../components/ui/Container";
import { getPublishedProfiles } from "../../../../lib/supabase/queries";

async function GirlsTellMeDetailContent({ params }) {
  const { slug } = await params;
  const profiles = await getPublishedProfiles("girls");
  const profile = profiles.find((p) => p.slug === slug);

  if (!profile) {
    return (
      <Container className="py-12 text-center flex flex-col items-center gap-3">
        <h1 className="font-display text-2xl font-bold text-girls-plum">
          Profil Tell Me tidak ditemukan
        </h1>
        <p className="text-sm text-girls-muted">
          Data untuk tautan tersebut belum tersedia atau belum dipublikasikan.
        </p>
        <Link
          href="/girls/tell-me"
          className="min-h-[44px] px-4 rounded-lg bg-girls-raspberry text-white border-[1.5px] border-girls-plum font-mono text-xs font-bold uppercase inline-flex items-center"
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
      space="girls"
      subNavItems={girlsSubNavItems}
      basePath="/girls/tell-me"
      backLabel="Kembali ke Tell Me"
    />
  );
}

export default function GirlsTellMeDetailPage({ params }) {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[820px] mx-auto px-4 py-10 font-mono text-xs uppercase">
          Memuat detail profil...
        </div>
      }
    >
      <GirlsTellMeDetailContent params={params} />
    </Suspense>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { User, ArrowRight, BookOpen } from "lucide-react";
import Container from "../ui/Container";
import SpaceSubNav from "../ui/SpaceSubNav";
import FocusCardCarousel from "../ui/FocusCardCarousel";
import QuickNglBox from "../ngl/QuickNglBox";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

export const girlsSubNavItems = [
  { label: "Utama", href: "/girls", exact: true },
  { label: "Tell Me", href: "/girls/tell-me" },
  { label: "Archive", href: "/girls/archive" },
  { label: "NGL", href: "/girls/ngl" },
];

export default function GirlsClient({
  sliderProfiles = [],
  totalProfilesCount = 0,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-8">
      <SpaceSubNav space="girls" items={girlsSubNavItems} />

      {/* Header */}
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border-[1.5px] border-girls-plum bg-girls-pink rounded-full">
            <span className="w-2 h-2 rounded-full bg-girls-plum" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-girls-plum">
              GIRLS&apos; SPACE · STRAWBERRY MILK
            </span>
          </div>
          <span className="font-mono text-xs bg-surface-card border-[1.5px] border-girls-plum px-2.5 py-1 rounded-full text-girls-plum font-bold">
            {totalProfilesCount} PROFIL AKTIF
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-[42px] font-bold text-girls-plum leading-tight mt-1">
          Cerita kecil dari{" "}
          <span className="relative inline-block px-1.5 z-10">
            <span className="relative z-10">kami.</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1 h-4 bg-girls-marker border border-girls-plum/30 -z-0 -rotate-1 rounded-sm"
            />
          </span>
        </h1>

        <p className="text-sm md:text-base text-girls-muted max-w-[640px] leading-relaxed">
          Kenalan santai lewat Tell Me (biodata &amp; funfact digabung), intip
          arsip foto Girls&apos; Space, atau kirim pesan anonim.
        </p>
      </header>

      {/* Featured Photo-Card Slider (Max 9 Cards) */}
      <section
        aria-label="Slider Tell Me Girls"
        className="bg-surface-card border-[1.5px] border-girls-plum rounded-xl p-4 md:p-6 shadow-[3px_3px_0px_#C2185B]"
      >
        <FocusCardCarousel
          items={sliderProfiles}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          accent="girls"
          categoryPrefix="FEATURED TELL ME · GESER KARTU"
          counterLabel="TELL ME + FUNFACT"
          viewAllHref="/girls/tell-me"
          viewAllText={`Lihat semua Tell Me (${totalProfilesCount})`}
          hintText="KLIK PANAH ATAU KARTU SAMPING YANG BLUR UNTUK MELIHAT PROFIL LAINNYA"
          renderCard={(profile, isCenter) => {
            const photoUrl = profile.photo_path
              ? getPublicPhotoUrl(profile.photo_path)
              : profile.photo || null;
            const quote =
              (Array.isArray(profile.funfacts) && profile.funfacts.length > 0
                ? profile.funfacts[0]
                : null) ||
              profile.shortFunfact ||
              profile.tagline ||
              "Suka ngerjain UI sambil ditemani matcha dan playlist santai.";

            return (
              <div className="p-4 h-[440px] flex flex-col justify-between relative select-text">
                {/* Badge STAR CARD di bibir atas kartu aktif */}
                {isCenter && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FFF385] border-[1.5px] border-girls-plum px-3 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider text-girls-plum uppercase z-30 shadow-[1px_1px_0px_#2B1022]">
                    STAR CARD
                  </div>
                )}

                <div className="flex items-center justify-between pb-1">
                  <span className="font-mono text-[10px] font-bold uppercase bg-girls-pink text-girls-plum px-2.5 py-0.5 rounded-full border border-girls-plum">
                    TELL ME
                  </span>
                  <span className="font-mono text-[10px] text-girls-muted uppercase font-bold">
                    {profile.sample ? "CONTOH" : "PROFIL"}
                  </span>
                </div>

                <div className="relative w-full h-44 bg-[#D9DBD5] rounded-xl border-[1.5px] border-girls-plum overflow-hidden flex flex-col items-center justify-center">
                  {photoUrl ? (
                    <Image
                      src={photoUrl}
                      alt={`Foto profil ${profile.nickname}`}
                      width={360}
                      height={360}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <User size={36} className="text-girls-plum/45" />
                      <span className="font-mono text-[10px] font-bold text-girls-plum/70 uppercase mt-1">
                        FOTO CONTOH
                      </span>
                    </>
                  )}
                  <span className="absolute bottom-2 right-2 font-mono text-[9px] font-bold bg-[#FFF385] text-girls-plum border border-girls-plum px-2 py-0.5 rounded shadow-[1px_1px_0px_#2B1022]">
                    FUNFACT READY
                  </span>
                </div>

                <div className="my-1">
                  <h2 className="font-display text-xl font-bold text-girls-plum truncate">
                    {profile.nickname}
                  </h2>
                  <p className="text-xs italic text-girls-muted line-clamp-2 mt-1 leading-snug">
                    {quote.startsWith("“") ? quote : `“${quote}”`}
                  </p>
                </div>

                <Link
                  href={`/girls/tell-me/${profile.slug}`}
                  className="w-full min-h-[44px] bg-girls-raspberry text-white rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 border-[1.5px] border-girls-plum shadow-[2.5px_2.5px_0px_#2B1022] hover:opacity-95 transition-opacity"
                >
                  <span>Buka Profil &amp; Funfact</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          }}
        />
      </section>

      {/* Sub-navigation rows + Featured Archive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="bg-surface-card border-[1.5px] border-girls-plum rounded-xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-girls-plum">
                <BookOpen size={18} />
                <span>Navigasi Sub-Koleksi</span>
              </div>
              <span className="font-mono text-[10px] text-girls-muted uppercase">
                DIR // G-SPACE
              </span>
            </div>

            {[
              {
                num: "01",
                title: "Tell Me (Biodata + Funfact)",
                desc: "Kenalan santai lewat jawaban singkat dan funfact teman sekelas.",
                href: "/girls/tell-me",
              },
              {
                num: "02",
                title: "Archive Girls",
                desc: "Foto, video, dan momen khusus Girls' Space.",
                href: "/girls/archive",
              },
              {
                num: "03",
                title: "NGL Space (Demo)",
                desc: "Kirim pesan anonim tanpa menampilkan identitas.",
                href: "/girls/ngl",
              },
            ].map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="p-3 rounded-lg border-[1.5px] border-girls-plum/30 hover:border-girls-plum hover:bg-girls-bg/60 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-full bg-girls-pink text-girls-plum border border-girls-plum">
                    [{row.num}]
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-girls-plum">
                      {row.title}
                    </h3>
                    <p className="text-xs text-girls-muted">{row.desc}</p>
                  </div>
                </div>
                <ArrowRight size={16} className="shrink-0 text-girls-raspberry" />
              </Link>
            ))}
          </div>

          <QuickNglBox space="girls" />
        </div>

        <div className="lg:col-span-6 bg-surface-card border-[1.5px] border-girls-plum rounded-xl p-5 shadow-[3px_3px_0px_#C2185B] flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-bold uppercase text-girls-muted">
                SOROTAN ARSIP FOTO
              </span>
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-girls-marker border border-girls-plum rounded">
                CONTOH
              </span>
            </div>

            <div className="w-full aspect-[4/3] bg-[#D9DBD5] border-[1.5px] border-girls-plum rounded-lg flex flex-col items-center justify-center p-4 text-center mb-4">
              <span className="font-mono text-xs font-bold bg-surface-card px-3 py-1 rounded border border-girls-plum text-girls-plum uppercase">
                [ FOTO CONTOH · GIRLS ARCHIVE ]
              </span>
            </div>

            <h3 className="font-display text-xl font-bold text-girls-plum mb-1">
              Koleksi Foto &amp; Momen Girls&apos; Space
            </h3>
            <p className="text-sm text-girls-muted leading-relaxed">
              Arsip terpisah khusus anak-anak cewek TI 1A: photo dump, vlog,
              live photo, dan kenangan semester awal.
            </p>
          </div>

          <Link
            href="/girls/archive"
            className="w-full min-h-[46px] bg-girls-raspberry text-white rounded-lg border-[1.5px] border-girls-plum font-mono text-xs font-bold uppercase flex items-center justify-center gap-2 hover:opacity-95"
          >
            <span>Buka Archive Girls</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </Container>
  );
}

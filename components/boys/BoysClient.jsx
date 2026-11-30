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

export const boysSubNavItems = [
  { label: "Utama", href: "/boys", exact: true },
  { label: "Tell Me", href: "/boys/tell-me" },
  { label: "Archive", href: "/boys/archive" },
  { label: "NGL", href: "/boys/ngl" },
];

export default function BoysClient({
  sliderProfiles = [],
  totalProfilesCount = 0,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-8">
      <SpaceSubNav space="boys" items={boysSubNavItems} />

      {/* Intro with subtle dotted grid pattern */}
      <header className="boys-dot-grid border-[1.5px] border-boys-navy rounded-xl p-5 md:p-6 bg-surface-card/70 flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 border-[1.5px] border-boys-navy bg-boys-lime rounded-[4px]">
            <span className="w-2 h-2 rounded-full bg-boys-navy" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-boys-navy">
              {`// BOYS' SPACE · TI 1A`}
            </span>
          </div>
          <span className="font-mono text-xs bg-surface-card border-[1.5px] border-boys-navy px-2.5 py-1 rounded-[4px] text-boys-navy font-bold">
            {totalProfilesCount} PROFIL AKTIF
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-[42px] font-bold text-boys-navy leading-tight mt-1">
          <span className="bg-marker-highlight px-1.5 py-0.5 border border-boys-navy/30 inline-block">
            Markas
          </span>{" "}
          kecil anak TI 1A.
        </h1>

        <p className="text-sm md:text-base text-boys-muted max-w-[640px] leading-relaxed">
          Kenalan lewat Tell Me bergaya player card (stat block, tanya-jawab
          santai, dan funfact), simpan momen di Archive Boys, atau kirim pesan
          anonim.
        </p>
      </header>

      {/* Player Spotlight Slider */}
      <section
        aria-label="Slider Tell Me Boys' Space"
        className="bg-surface-card border-[1.5px] border-boys-navy rounded-xl p-4 md:p-6 shadow-[3px_3px_0px_#0B1B3F]"
      >
        <FocusCardCarousel
          items={sliderProfiles}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          accent="boys"
          categoryPrefix="FEATURED PLAYER CARD · GESER KARTU"
          counterLabel="PLAYER CARD + FUNFACT"
          viewAllHref="/boys/tell-me"
          viewAllText={`Lihat semua Player Card (${totalProfilesCount})`}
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
              "Paling sering nyari bug satu jam ternyata cuma lupa save file.";

            return (
              <div className="p-4 h-[440px] flex flex-col justify-between relative select-text">
                {/* Badge STAR CARD di bibir atas kartu aktif */}
                {isCenter && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-boys-lime border-[1.5px] border-boys-navy px-3 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider text-boys-navy uppercase z-30 shadow-[1px_1px_0px_#0B1B3F]">
                    STAR CARD
                  </div>
                )}

                <div className="flex items-center justify-between pb-1">
                  <span className="font-mono text-[10px] font-bold uppercase bg-boys-blue text-white px-2.5 py-0.5 rounded-full border border-boys-navy">
                    PLAYER CARD
                  </span>
                  <span className="font-mono text-[10px] text-boys-navy/70 uppercase font-bold">
                    {profile.sample ? "CONTOH" : "PROFIL"}
                  </span>
                </div>

                <div className="relative w-full h-44 bg-[#D9DBD5] rounded-xl border-[1.5px] border-boys-navy overflow-hidden flex flex-col items-center justify-center">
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
                      <User size={36} className="text-boys-navy/45" />
                      <span className="font-mono text-[10px] font-bold text-boys-navy/70 uppercase mt-1">
                        FOTO CONTOH
                      </span>
                    </>
                  )}
                  <span className="absolute bottom-2 right-2 font-mono text-[9px] font-bold bg-boys-lime text-boys-navy border border-boys-navy px-2 py-0.5 rounded shadow-[1px_1px_0px_#0B1B3F]">
                    FUNFACT READY
                  </span>
                </div>

                <div className="my-1">
                  <h2 className="font-display text-xl font-bold text-boys-navy truncate">
                    {profile.nickname}
                  </h2>
                  <p className="text-xs italic text-boys-navy/70 line-clamp-2 mt-1 leading-snug">
                    {quote.startsWith("“") ? quote : `“${quote}”`}
                  </p>
                </div>

                <Link
                  href={`/boys/tell-me/${profile.slug}`}
                  className="w-full min-h-[44px] bg-boys-blue text-white rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 border-[1.5px] border-boys-navy shadow-[2.5px_2.5px_0px_#0B1B3F] hover:opacity-95 transition-opacity"
                >
                  <span>Buka Profil &amp; Funfact</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            );
          }}
        />
      </section>

      {/* Daftar Isi + Inline NGL + Featured Archive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="bg-surface-card border-[1.5px] border-boys-navy rounded-xl p-5 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-display text-lg font-bold text-boys-navy">
                <BookOpen size={18} />
                <span>Daftar Isi</span>
              </div>
              <span className="font-mono text-[10px] font-bold bg-boys-lime text-boys-navy px-2 py-0.5 rounded-[4px] border border-boys-navy">
                AKTIF
              </span>
            </div>

            {[
              {
                num: "01",
                title: "Tell Me (Player Card + Funfact)",
                desc: "Kartu profil santai, stat block, dan funfact.",
                href: "/boys/tell-me",
              },
              {
                num: "02",
                title: "Archive Boys",
                desc: "Foto & momen khusus Boys' Space.",
                href: "/boys/archive",
              },
              {
                num: "03",
                title: "Kotak Anonim NGL (Demo)",
                desc: "Kirim pesan anonim ke anak-anak cowok.",
                href: "/boys/ngl",
              },
            ].map((row) => (
              <Link
                key={row.href}
                href={row.href}
                className="p-3 rounded-lg border-[1.5px] border-boys-navy/25 hover:border-boys-navy hover:bg-boys-bg/70 flex items-center justify-between gap-2 transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] font-bold text-boys-blue">
                    {row.num}. {row.title}
                  </span>
                  <p className="text-xs text-boys-muted">{row.desc}</p>
                </div>
                <ArrowRight size={15} className="shrink-0 text-boys-navy" />
              </Link>
            ))}
          </div>

          <QuickNglBox space="boys" />
        </div>

        <div className="lg:col-span-6 bg-boys-blue text-white border-[1.5px] border-boys-navy rounded-xl p-5 shadow-[3px_3px_0px_#0B1B3F] flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-boys-lime text-boys-navy rounded-[4px] border border-boys-navy">
                CONTOH
              </span>
              <span className="font-mono text-[11px] opacity-85">
                {`// ARCHIVE BOYS`}
              </span>
            </div>

            <div className="w-full aspect-[4/3] bg-[#D9DBD5] border-[1.5px] border-boys-navy rounded-lg flex flex-col items-center justify-center p-4 text-center mb-4">
              <span className="font-mono text-xs font-bold bg-surface-card px-3 py-1 rounded border border-boys-navy text-boys-navy uppercase">
                [ FOTO CONTOH · BOYS ARCHIVE ]
              </span>
            </div>

            <h3 className="font-display text-xl font-bold mb-1">
              Momen Mabar, Futsal &amp; Ngoding Lab
            </h3>
            <p className="text-sm text-white/85">
              Galeri terpisah khusus dokumentasi anak-anak cowok TI 1A.
            </p>
          </div>
          <Link
            href="/boys/archive"
            className="w-full min-h-[46px] px-4 rounded-lg bg-surface-card text-boys-navy border-[1.5px] border-boys-navy font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5 hover:bg-boys-lime transition-colors"
          >
            <span>Buka Archive Boys</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </Container>
  );
}

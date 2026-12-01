import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Image as ImageIcon } from "lucide-react";
import Container from "../ui/Container";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

/**
 * @param {{ homeSlots?: Record<string, any> }} props
 */
export default function HeroSection({ homeSlots = {} }) {
  const slot1 = homeSlots["hero-1"] || {};
  const slot2 = homeSlots["hero-2"] || {};
  const slot3 = homeSlots["hero-3"] || {};

  const url1 = slot1.image_path ? getPublicPhotoUrl(slot1.image_path) : null;
  const url2 = slot2.image_path ? getPublicPhotoUrl(slot2.image_path) : null;
  const url3 = slot3.image_path ? getPublicPhotoUrl(slot3.image_path) : null;

  return (
    <section className="py-8 md:py-12">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 border-[1.5px] border-ink bg-surface-card rounded mb-4">
              <span className="w-2 h-2 rounded-full bg-ink" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                TEKNIK INFORMATIKA · KELAS 1A
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-[1.08] tracking-tight mb-4">
              Kelas kita,{" "}
              <span className="relative inline-block px-1.5 z-10">
                <span className="relative z-10">ruang</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-4 bg-marker-highlight border border-ink/30 -z-0 -rotate-1"
                />
              </span>{" "}
              kita.
            </h1>

            <p className="text-base md:text-lg text-ink-muted max-w-[540px] leading-relaxed mb-6">
              Tempat nyimpen momen, biodata kelas, fakta receh, dan cerita selama
              kuliah di TI 1A UHAMKA. Dari tugas praktikum sampai sesi curhat
              santai.
            </p>

            {/* Split pink/blue strip behind the two space entry buttons */}
            <div className="w-full max-w-[540px] border-[1.5px] border-ink rounded-xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 mb-4">
              <div className="bg-girls-bg p-3 flex items-center justify-center border-b-[1.5px] sm:border-b-0 sm:border-r-[1.5px] border-ink">
                <Link
                  href="/girls"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 bg-girls-pink text-girls-plum font-bold rounded-lg border-[1.5px] border-girls-plum shadow-[3px_3px_0px_#2B1022] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#2B1022] transition-all"
                >
                  <span>Masuk Girls&apos; Space</span>
                  <ArrowRight size={17} strokeWidth={2} />
                </Link>
              </div>

              <div className="bg-boys-bg p-3 flex items-center justify-center">
                <Link
                  href="/boys"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-4 bg-boys-blue text-white font-bold rounded-lg border-[1.5px] border-boys-navy shadow-[3px_3px_0px_#0B1B3F] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_#0B1B3F] transition-all"
                >
                  <span>Masuk Boys&apos; Space</span>
                  <ArrowRight size={17} strokeWidth={2} />
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-ink-muted">
              <Link
                href="/biodata"
                className="inline-flex items-center gap-1.5 font-bold text-ink underline underline-offset-4 hover:opacity-75"
              >
                <Users size={15} />
                <span>Cek Biodata Formal Kelas (Dosen)</span>
              </Link>
              <span>·</span>
              <span>BATCH #2026 · UHAMKA</span>
            </div>
          </div>

          {/* Right Scrapbook Photo Collage */}
          <div className="lg:col-span-5 relative h-[330px] sm:h-[360px] flex items-center justify-center">
            {/* Hero-1 Left */}
            <div className="absolute left-0 sm:left-2 top-8 w-44 sm:w-52 p-2 bg-surface-card border-[1.5px] border-ink rounded-lg -rotate-2 z-10">
              <div className="w-full h-32 sm:h-36 bg-[#D9DBD5] border-[1.5px] border-ink flex items-center justify-center overflow-hidden">
                {url1 ? (
                  <Image
                    src={url1}
                    alt={slot1.alt || "Foto hero kiri TI 1A"}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">
                    [ FOTO CONTOH ]
                  </span>
                )}
              </div>
              <div className="mt-2 flex justify-between items-center px-1">
                <span className="font-mono text-[10px] text-ink font-bold truncate">
                  {slot1.caption || "KULIAH UMUM"}
                </span>
              </div>
            </div>

            {/* Hero-2 Center Featured */}
            <div className="relative w-56 sm:w-64 p-2.5 bg-surface-card border-[1.5px] border-ink rounded-lg shadow-[3px_3px_0px_#14171F] z-20 -mt-4">
              <div
                aria-hidden="true"
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#E6E4C8]/90 border-[1.5px] border-ink/40 -rotate-1 pointer-events-none"
              />
              <div className="w-full h-40 sm:h-44 bg-[#D9DBD5] border-[1.5px] border-ink flex flex-col items-center justify-center overflow-hidden text-center">
                {url2 ? (
                  <Image
                    src={url2}
                    alt={slot2.alt || "Foto utama kelas TI 1A"}
                    width={500}
                    height={380}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-3 flex flex-col items-center justify-center">
                    <ImageIcon
                      size={24}
                      strokeWidth={1.5}
                      className="text-ink-muted mb-1.5"
                    />
                    <span className="font-mono text-[10px] text-ink font-bold uppercase tracking-wider">
                      [ FOTO CONTOH ]
                    </span>
                    <span className="font-mono text-[10px] text-ink-muted mt-0.5">
                      {slot2.caption || "FOTO ANGKATAN EDISI 01"}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-2.5 flex items-center justify-between px-1">
                <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 bg-marker-highlight border-[1.5px] border-ink rounded font-bold">
                  ARSIP 2026
                </span>
                <span className="font-mono text-[10px] text-ink font-bold truncate max-w-[110px]">
                  {slot2.caption || "TI 1A UHAMKA"}
                </span>
              </div>
            </div>

            {/* Hero-3 Right */}
            <div className="absolute right-0 bottom-3 w-44 sm:w-48 p-2 bg-surface-card border-[1.5px] border-ink rounded-lg rotate-2 z-10">
              <div className="w-full h-28 sm:h-32 bg-[#D9DBD5] border-[1.5px] border-ink flex items-center justify-center overflow-hidden">
                {url3 ? (
                  <Image
                    src={url3}
                    alt={slot3.alt || "Foto hero kanan TI 1A"}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="font-mono text-[10px] text-ink-muted uppercase tracking-wider">
                    [ FOTO CONTOH ]
                  </span>
                )}
              </div>
              <div className="mt-1.5 px-1">
                <span className="font-mono text-[10px] text-ink font-bold truncate block">
                  {slot3.caption || "LAB KOMPUTER"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

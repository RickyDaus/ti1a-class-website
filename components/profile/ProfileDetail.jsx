import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, User, Sparkles, ShieldCheck } from "lucide-react";
import Container from "../ui/Container";
import SpaceSubNav from "../ui/SpaceSubNav";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

export default function ProfileDetail({
  profile,
  allProfiles,
  space = "girls",
  subNavItems,
  basePath,
  backLabel,
}) {
  const isGirls = space === "girls";
  const currentIndex = allProfiles.findIndex((p) => p.slug === profile.slug);
  const prevProfile =
    allProfiles.length > 1
      ? allProfiles[(currentIndex - 1 + allProfiles.length) % allProfiles.length]
      : null;
  const nextProfile =
    allProfiles.length > 1
      ? allProfiles[(currentIndex + 1) % allProfiles.length]
      : null;

  const borderClass = isGirls ? "border-girls-plum" : "border-boys-navy";
  const photoUrl = profile.photo_path
    ? getPublicPhotoUrl(profile.photo_path)
    : null;
  const socialText =
    typeof profile.social === "string"
      ? profile.social
      : profile.social?.handle || "";

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-6 max-w-[820px]">
      <SpaceSubNav space={space} items={subNavItems} />

      <div>
        <Link
          href={basePath}
          className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase hover:underline ${
            isGirls ? "text-girls-raspberry" : "text-boys-blue"
          }`}
        >
          <ArrowLeft size={15} />
          <span>{backLabel}</span>
        </Link>
      </div>

      {/* Profile Header */}
      <header
        className={`bg-surface-card border-[1.5px] ${borderClass} rounded-xl p-5 md:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 ${
          isGirls
            ? "shadow-[3px_3px_0px_#C2185B]"
            : "shadow-[3px_3px_0px_#0B1B3F]"
        }`}
      >
        <div
          className={`w-28 h-36 shrink-0 bg-[#D9DBD5] border-[1.5px] ${borderClass} rounded-lg overflow-hidden flex flex-col items-center justify-center gap-1`}
        >
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={`Foto profil ${profile.nickname}`}
              width={240}
              height={320}
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <User size={32} className="opacity-60" />
              <span className="font-mono text-[9px] font-bold uppercase opacity-75">
                FOTO CONTOH
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {profile.sample && (
              <span
                className={`font-mono text-[10px] font-bold uppercase px-2 py-0.5 border ${borderClass} ${
                  isGirls
                    ? "rounded-full bg-girls-pink text-girls-plum"
                    : "rounded-[4px] bg-boys-lime text-boys-navy"
                }`}
              >
                CONTOH
              </span>
            )}
            <span className="font-mono text-[10px] opacity-75 uppercase">
              {isGirls ? "TELL ME PROFILE" : "// PLAYER PROFILE"}
            </span>
          </div>

          <h1 className="font-display text-2xl md:text-3xl font-bold leading-tight">
            {profile.nickname}
          </h1>

          {profile.tagline && (
            <p className="text-sm md:text-base italic opacity-80">
              “{profile.tagline}”
            </p>
          )}
        </div>
      </header>

      {/* Boys Stat Block */}
      {!isGirls && Array.isArray(profile.stats) && profile.stats.length > 0 && (
        <section
          aria-label="Stat Block Pemain"
          className="bg-surface-card border-[1.5px] border-boys-navy rounded-xl p-5 flex flex-col gap-3"
        >
          <span className="font-mono text-xs font-bold uppercase text-boys-blue">
            {`// STAT BLOCK`}
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {profile.stats.map((st, idx) => (
              <div
                key={`${st.label}-${idx}`}
                className="bg-boys-bg border border-boys-navy/30 rounded-[4px] p-2.5"
              >
                <span className="block font-mono text-[10px] text-boys-muted uppercase">
                  {`// ${st.label}`}
                </span>
                <span className="font-display text-sm font-bold text-boys-navy">
                  {st.value || "-"}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Q&A Section */}
      {Array.isArray(profile.answers) && profile.answers.length > 0 && (
        <section
          aria-label={isGirls ? "Jawaban Tell Me" : "Tanya Jawab Player"}
          className={`bg-surface-card border-[1.5px] ${borderClass} rounded-xl p-5 flex flex-col gap-3`}
        >
          <h2 className="font-display text-xl font-bold">
            {isGirls ? "Tell Me" : "// Tanya-Jawab Singkat"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {profile.answers.map((item, idx) => (
              <div
                key={`${item.q}-${idx}`}
                className={`p-3 rounded-lg border ${borderClass}/25 ${
                  isGirls ? "bg-girls-bg/60" : "bg-boys-bg/60"
                }`}
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider opacity-75 mb-0.5">
                  {isGirls ? item.q : `// ${item.q}`}
                </span>
                <span className="text-sm md:text-base font-medium">
                  {item.a}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Merged Funfact Section */}
      {Array.isArray(profile.funfacts) && profile.funfacts.length > 0 && (
        <section
          aria-label="Funfact tentang aku"
          className={`border-[1.5px] ${borderClass} rounded-xl p-5 flex flex-col gap-3 ${
            isGirls ? "bg-girls-soft/60" : "bg-boys-steel/60"
          }`}
        >
          <div className="flex items-center gap-2">
            <Sparkles size={18} />
            <h2 className="font-display text-xl font-bold">
              <span
                className={`px-1.5 py-0.5 rounded-sm ${
                  isGirls
                    ? "bg-girls-marker text-girls-plum"
                    : "bg-marker-highlight text-boys-navy"
                }`}
              >
                Funfact
              </span>{" "}
              tentang aku
            </h2>
          </div>

          <div className="flex flex-col gap-2.5">
            {profile.funfacts.map((fact, idx) => (
              <div
                key={idx}
                className={`bg-surface-card border-[1.5px] ${borderClass} rounded-lg p-3.5 text-sm md:text-base`}
              >
                {fact}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Optional Medsos (tampil hanya bila ada) */}
      {socialText && (
        <aside
          className={`bg-surface-card border-[1.5px] border-dashed ${borderClass}/50 rounded-lg p-4 flex items-start gap-2.5 text-xs md:text-sm`}
        >
          <ShieldCheck size={18} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Medsos: {socialText}</p>
            <p className="opacity-75">
              Ditampilkan atas persetujuan yang bersangkutan. Tanpa NIM, nomor
              HP, atau alamat pribadi.
            </p>
          </div>
        </aside>
      )}

      {/* Prev / Next Navigation */}
      {(prevProfile || nextProfile) && (
        <div className="flex items-center justify-between gap-3 pt-2">
          {prevProfile ? (
            <Link
              href={`${basePath}/${prevProfile.slug}`}
              className={`min-h-[44px] px-4 rounded-lg border-[1.5px] ${borderClass} bg-surface-card font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 hover:opacity-85`}
            >
              <ArrowLeft size={15} />
              <span>Sebelumnya</span>
            </Link>
          ) : (
            <span />
          )}

          {nextProfile && (
            <Link
              href={`${basePath}/${nextProfile.slug}`}
              className={`min-h-[44px] px-4 rounded-lg border-[1.5px] ${borderClass} font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 ${
                isGirls
                  ? "bg-girls-raspberry text-white"
                  : "bg-boys-blue text-white"
              }`}
            >
              <span>Berikutnya</span>
              <ArrowRight size={15} />
            </Link>
          )}
        </div>
      )}
    </Container>
  );
}

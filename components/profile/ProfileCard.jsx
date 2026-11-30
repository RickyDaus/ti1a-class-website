import Link from "next/link";
import Image from "next/image";
import { User, ArrowRight } from "lucide-react";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

export default function ProfileCard({ profile, space = "girls", basePath }) {
  const isGirls = space === "girls";
  const photoUrl = profile.photo_path
    ? getPublicPhotoUrl(profile.photo_path)
    : null;
  const firstFunfact =
    Array.isArray(profile.funfacts) && profile.funfacts.length > 0
      ? profile.funfacts[0]
      : profile.shortFunfact || profile.tagline || "";

  return (
    <Link
      href={`${basePath}/${profile.slug}`}
      className={`group flex flex-col justify-between border-[1.5px] rounded-lg overflow-hidden transition-transform hover:-translate-y-0.5 bg-surface-card ${
        isGirls
          ? "border-girls-plum p-3 shadow-[2px_2px_0px_#C2185B]"
          : "border-boys-navy shadow-[2px_2px_0px_#0B1B3F]"
      }`}
    >
      {/* Boys Player Card Top Header Strip */}
      {!isGirls && (
        <div className="px-3 py-1.5 border-b-[1.5px] border-boys-navy flex items-center justify-between bg-boys-blue text-white">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider truncate">
            {`// ${profile.slug.toUpperCase()}`}
          </span>
          {profile.sample && (
            <span className="font-mono text-[9px] font-bold bg-boys-lime text-boys-navy px-1.5 py-0.5 rounded-[4px] border border-boys-navy">
              CONTOH
            </span>
          )}
        </div>
      )}

      <div className={isGirls ? "flex flex-col gap-2.5" : "p-3 flex flex-col gap-2.5"}>
        {/* Portrait 3:4 Photo */}
        <div
          className={`relative w-full aspect-[3/4] bg-[#D9DBD5] border-[1.5px] rounded overflow-hidden flex flex-col items-center justify-center ${
            isGirls ? "border-girls-plum" : "border-boys-navy"
          }`}
        >
          {photoUrl ? (
            <Image
              src={photoUrl}
              alt={`Foto profil ${profile.nickname}`}
              width={450}
              height={600}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          ) : (
            <>
              <User
                size={30}
                className={isGirls ? "text-girls-plum/60" : "text-boys-navy/60"}
              />
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider mt-1 opacity-70">
                FOTO CONTOH
              </span>
            </>
          )}

          {isGirls && profile.sample && (
            <span className="absolute top-2 right-2 font-mono text-[9px] font-bold uppercase px-2 py-0.5 rounded-full bg-girls-pink text-girls-plum border border-girls-plum">
              CONTOH
            </span>
          )}
        </div>

        {/* Nickname & Summary */}
        <div>
          <h2 className="font-display text-base md:text-lg font-bold leading-snug truncate">
            {profile.nickname}
          </h2>

          {isGirls ? (
            <p className="text-xs italic text-girls-muted line-clamp-2 mt-1">
              {firstFunfact ? `“${firstFunfact}”` : ""}
            </p>
          ) : (
            <div className="mt-1.5 flex flex-col gap-1">
              {(profile.stats || []).slice(0, 2).map((st) => (
                <div
                  key={st.label}
                  className="flex items-center justify-between bg-boys-bg px-2 py-1 rounded-[4px] border border-boys-navy/20 font-mono text-[10px]"
                >
                  <span className="text-boys-muted">{`// ${st.label}`}</span>
                  <span className="font-bold text-boys-navy">{st.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Affordance */}
      <div
        className={`flex items-center justify-between font-mono text-xs font-bold uppercase ${
          isGirls
            ? "mt-3 pt-2.5 border-t border-girls-plum/15 text-girls-raspberry"
            : "mx-3 mb-3 px-3 py-2 rounded-[4px] bg-boys-blue text-white border border-boys-navy"
        }`}
      >
        <span>Buka</span>
        <ArrowRight size={14} />
      </div>
    </Link>
  );
}

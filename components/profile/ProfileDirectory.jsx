"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Search, Shuffle } from "lucide-react";
import Container from "../ui/Container";
import SpaceSubNav from "../ui/SpaceSubNav";
import ProfileCard from "./ProfileCard";

export default function ProfileDirectory({
  space = "girls",
  profiles = [],
  subNavItems,
  basePath,
  heading,
  subtext,
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const isGirls = space === "girls";

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return profiles;
    return profiles.filter((p) => {
      const factsText = (p.funfacts || []).join(" ").toLowerCase();
      return (
        (p.nickname || "").toLowerCase().includes(q) ||
        (p.tagline || "").toLowerCase().includes(q) ||
        factsText.includes(q)
      );
    });
  }, [profiles, query]);

  function handleRandom() {
    if (profiles.length === 0) return;
    const random = profiles[Math.floor(Math.random() * profiles.length)];
    router.push(`${basePath}/${random.slug}`);
  }

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-6">
      <SpaceSubNav space={space} items={subNavItems} />

      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`font-mono text-[11px] font-bold uppercase px-2 py-0.5 border-[1.5px] ${
              isGirls
                ? "rounded-full bg-girls-pink text-girls-plum border-girls-plum"
                : "rounded-[4px] bg-boys-lime text-boys-navy border-boys-navy"
            }`}
          >
            {isGirls ? "TELL ME · GIRLS" : "// TELL ME · BOYS"}
          </span>
          <span className="font-mono text-[11px] opacity-75 uppercase">
            [ {profiles.length} PROFIL ]
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-[40px] font-bold tracking-tight">
          {heading}
        </h1>

        <p className="text-sm md:text-base opacity-80 max-w-[600px]">
          {subtext}{" "}
          <span
            className={`px-1.5 py-0.5 rounded-sm font-semibold ${
              isGirls ? "bg-girls-marker text-girls-plum" : "bg-marker-highlight text-boys-navy"
            }`}
          >
            santai
          </span>{" "}
          beserta funfact yang sudah digabung di dalam tiap kartu.
        </p>
      </header>

      {/* Search + Random Button */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 opacity-60"
          />
          <label htmlFor="profile-search" className="sr-only">
            Cari nama panggilan
          </label>
          <input
            id="profile-search"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama panggilan..."
            className={`w-full h-12 pl-10 pr-4 bg-surface-card border-[1.5px] rounded-lg text-sm md:text-base focus:outline-none ${
              isGirls
                ? "border-girls-plum text-girls-plum placeholder:text-girls-muted"
                : "border-boys-navy text-boys-navy placeholder:text-boys-muted"
            }`}
          />
        </div>

        <button
          type="button"
          disabled={profiles.length === 0}
          onClick={handleRandom}
          className={`min-h-[48px] px-4 rounded-lg border-[1.5px] font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-2 transition-transform active:translate-x-[1px] active:translate-y-[1px] disabled:opacity-50 ${
            isGirls
              ? "bg-girls-pink text-girls-plum border-girls-plum shadow-[3px_3px_0px_#C2185B]"
              : "bg-boys-blue text-white border-boys-navy shadow-[3px_3px_0px_#0B1B3F]"
          }`}
        >
          <Shuffle size={16} />
          <span>Acak satu kartu</span>
        </button>
      </div>

      {/* Cards Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 md:gap-5">
          {filtered.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              space={space}
              basePath={basePath}
            />
          ))}
        </div>
      ) : (
        <div
          className={`w-full bg-surface-card border-[1.5px] border-dashed rounded-lg p-8 text-center ${
            isGirls ? "border-girls-plum" : "border-boys-navy"
          }`}
        >
          <p className="font-display font-bold text-lg mb-1">
            {profiles.length === 0
              ? "Belum ada profil yang dipublikasikan"
              : "Nama panggilan tidak ditemukan"}
          </p>
          <p className="text-sm opacity-75">
            {profiles.length === 0
              ? "Profil akan tampil setelah mendapat persetujuan dan dipublikasikan oleh admin."
              : "Coba kata kunci lain ya."}
          </p>
        </div>
      )}
    </Container>
  );
}

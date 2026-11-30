"use client";

import { useState, useMemo, useEffect } from "react";
import Image from "next/image";
import { Check, Play, Pause, FolderOpen, X, Film, Image as ImageIcon } from "lucide-react";
import Container from "../ui/Container";
import SpaceSubNav from "../ui/SpaceSubNav";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

export default function SpaceArchiveClient({
  space = "girls",
  subNavItems,
  categories = ["Semua"],
  items = [],
  title,
  subtitle,
}) {
  const isGirls = space === "girls";
  const borderClass = isGirls ? "border-girls-plum" : "border-boys-navy";

  const [activeCategory, setActiveCategory] = useState("Semua");
  const [selectedItem, setSelectedItem] = useState(null);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  const dynamicCategories = useMemo(() => {
    const set = new Set(["Semua", ...categories]);
    items.forEach((it) => {
      if (it.category) set.add(it.category);
    });
    return Array.from(set);
  }, [categories, items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "Semua") return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") {
        setSelectedItem(null);
        setIsPlayingDemo(false);
      }
    }
    if (selectedItem) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-6 max-w-[920px]">
      <SpaceSubNav space={space} items={subNavItems} />

      <header className="flex flex-col gap-2">
        <span
          className={`self-start font-mono text-[11px] font-bold uppercase px-2 py-0.5 border-[1.5px] ${borderClass} ${
            isGirls
              ? "rounded-full bg-girls-pink text-girls-plum"
              : "rounded-[4px] bg-boys-lime text-boys-navy"
          }`}
        >
          {isGirls ? "ARCHIVE GIRLS" : "// ARCHIVE BOYS"}
        </span>
        <h1 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
          {title}
        </h1>
        <p className="text-sm md:text-base opacity-80">{subtitle}</p>
      </header>

      {/* Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        {dynamicCategories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 min-h-[40px] px-3.5 py-1.5 border-[1.5px] ${borderClass} font-mono text-xs uppercase inline-flex items-center gap-1.5 transition-colors ${
                isGirls ? "rounded-full" : "rounded-[4px]"
              } ${
                active
                  ? isGirls
                    ? "bg-girls-raspberry text-white font-bold"
                    : "bg-boys-blue text-white font-bold"
                  : "bg-surface-card hover:opacity-85"
              }`}
            >
              {active && <Check size={14} strokeWidth={2.5} />}
              <span>{category}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 md:gap-5">
          {filteredItems.map((item, idx) => {
            const mediaPath = item.media_path || item.thumbnail_path;
            const imgUrl = mediaPath ? getPublicPhotoUrl(mediaPath) : null;
            const mediaType = item.media_type || item.mediaType || "image";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIsPlayingDemo(false);
                  setSelectedItem(item);
                }}
                className={`text-left bg-surface-card border-[1.5px] ${borderClass} rounded-lg p-2.5 flex flex-col gap-2 hover:-translate-y-0.5 transition-transform ${
                  idx === 2 ? "-rotate-1" : ""
                }`}
              >
                <div
                  className={`relative w-full aspect-square bg-[#D9DBD5] border-[1.5px] ${borderClass} rounded overflow-hidden flex flex-col items-center justify-center`}
                >
                  {imgUrl ? (
                    <Image
                      src={imgUrl}
                      alt={item.title || "Item archive kelas TI 1A"}
                      width={500}
                      height={500}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-2 flex flex-col items-center justify-center text-center">
                      <ImageIcon size={22} className="opacity-60" />
                      <span className="font-mono text-[10px] font-bold uppercase opacity-70 mt-1">
                        [ FOTO CONTOH ]
                      </span>
                    </div>
                  )}

                  {item.sample && (
                    <span
                      className={`absolute top-2 right-2 font-mono text-[9px] font-bold px-1.5 py-0.5 border ${borderClass} ${
                        isGirls
                          ? "rounded-full bg-girls-pink text-girls-plum"
                          : "rounded-[4px] bg-boys-lime text-boys-navy"
                      }`}
                    >
                      CONTOH
                    </span>
                  )}

                  {mediaType === "video" && (
                    <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 bg-ink text-white px-2 py-0.5 rounded font-mono text-[9px] font-bold uppercase">
                      <Play size={10} fill="currentColor" />
                      Putar
                    </span>
                  )}
                </div>

                <div>
                  <span className="font-mono text-[10px] opacity-70 uppercase">
                    {isGirls ? `[${item.category}]` : `// ${item.category}`}
                  </span>
                  <h2 className="font-display text-sm md:text-base font-bold leading-snug line-clamp-2">
                    {item.title}
                  </h2>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div
          className={`w-full bg-surface-card border-[1.5px] border-dashed ${borderClass} rounded-lg p-8 text-center flex flex-col items-center gap-2`}
        >
          <FolderOpen size={24} />
          <p className="font-display font-bold text-lg">
            Belum ada isi di kategori ini
          </p>
          {activeCategory !== "Semua" && (
            <button
              type="button"
              onClick={() => setActiveCategory("Semua")}
              className="min-h-[38px] px-4 rounded bg-ink text-white font-mono text-xs font-bold uppercase"
            >
              Tampilkan Semua
            </button>
          )}
        </div>
      )}

      {/* Lightbox */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setSelectedItem(null);
            setIsPlayingDemo(false);
          }}
          className="fixed inset-0 z-50 bg-ink/75 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md bg-surface-card border-[1.5px] ${borderClass} rounded-xl p-5 flex flex-col gap-4 shadow-[4px_4px_0px_#14171F]`}
          >
            <div className="flex items-center justify-between border-b border-current/20 pb-3">
              <span className="font-mono text-xs font-bold uppercase">
                {selectedItem.category}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedItem(null);
                  setIsPlayingDemo(false);
                }}
                aria-label="Tutup"
                className={`w-8 h-8 rounded border-[1.5px] ${borderClass} flex items-center justify-center`}
              >
                <X size={16} />
              </button>
            </div>

            <div
              className={`w-full aspect-[4/3] bg-[#D9DBD5] border-[1.5px] ${borderClass} rounded-lg overflow-hidden flex flex-col items-center justify-center gap-2 text-center`}
            >
              {selectedItem.media_path || selectedItem.thumbnail_path ? (
                <Image
                  src={getPublicPhotoUrl(
                    selectedItem.media_path || selectedItem.thumbnail_path
                  )}
                  alt={selectedItem.title}
                  width={800}
                  height={600}
                  className="w-full h-full object-contain"
                />
              ) : (selectedItem.media_type || selectedItem.mediaType) ===
                "video" ? (
                <div className="p-4 flex flex-col items-center gap-2">
                  <Film size={28} className="opacity-70" />
                  <span className="font-mono text-xs font-bold bg-surface-card px-2.5 py-1 rounded border border-current">
                    {isPlayingDemo
                      ? "MEMUTAR SIMULASI (TANPA SUARA)"
                      : "[ VIDEO CONTOH ]"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPlayingDemo((v) => !v)}
                    className="min-h-[38px] px-3 rounded bg-ink text-white font-mono text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    {isPlayingDemo ? <Pause size={13} /> : <Play size={13} />}
                    <span>{isPlayingDemo ? "Jeda" : "Putar Pratinjau"}</span>
                  </button>
                </div>
              ) : (
                <span className="font-mono text-xs font-bold bg-surface-card px-3 py-1 rounded border border-current">
                  [ FOTO CONTOH // RESOLUSI PENUH ]
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-xl font-bold">
                {selectedItem.title}
              </h3>
              <p className="text-sm opacity-80 mt-1">
                {selectedItem.description}
              </p>
              <span className="block font-mono text-[10px] opacity-60 mt-2">
                {selectedItem.date}
              </span>
            </div>
          </div>
        </div>
      )}
    </Container>
  );
}

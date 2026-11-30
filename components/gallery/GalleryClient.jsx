"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import {
  Check,
  Image as ImageIcon,
  X,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  FolderOpen,
} from "lucide-react";
import Container from "../ui/Container";
import { createClient } from "../../lib/supabase/client";
import { getPublicPhotoUrl } from "../../lib/supabase/storage";

const PAGE_SIZE = 12;

function resolveShape(photo) {
  if (photo.shape && photo.shape !== "auto") return photo.shape;
  const w = Number(photo.width) || 1;
  const h = Number(photo.height) || 1;
  const ratio = w / h;
  if (ratio < 0.65) return "tall";
  if (ratio < 0.9) return "portrait";
  if (ratio > 1.2) return "landscape";
  return "square";
}

function getAspectClass(shape) {
  switch (shape) {
    case "tall":
      return "aspect-[9/16]";
    case "portrait":
      return "aspect-[3/4]";
    case "landscape":
      return "aspect-[4/3]";
    case "square":
    default:
      return "aspect-square";
  }
}

export default function GalleryClient({
  initialPhotos = [],
  initialHasMore = false,
  tagCounts = [],
  initialSelectedTags = [],
}) {
  const router = useRouter();
  const pathname = usePathname();

  const [photos, setPhotos] = useState(initialPhotos);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [selectedTags, setSelectedTags] = useState(initialSelectedTags);
  const [loadingFilter, setLoadingFilter] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const selectedPhoto =
    selectedIndex !== null ? photos[selectedIndex] : null;

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowLeft" && selectedIndex !== null && photos.length > 0) {
        setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
      }
      if (e.key === "ArrowRight" && selectedIndex !== null && photos.length > 0) {
        setSelectedIndex((selectedIndex + 1) % photos.length);
      }
    }
    if (selectedIndex !== null) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, photos.length]);

  const totalPhotosAllTags = useMemo(
    () => tagCounts.reduce((acc, item) => acc + item.count, 0) || photos.length,
    [tagCounts, photos.length]
  );

  async function fetchPhotosForTags(nextTags, offset = 0, append = false) {
    const supabase = createClient();
    let query = supabase
      .from("gallery_photos")
      .select("*")
      .order("created_at", { ascending: false })
      .range(offset, offset + PAGE_SIZE);

    if (nextTags.length > 0) {
      query = query.overlaps("tags", nextTags);
    }

    const { data, error } = await query;
    if (error) {
      return;
    }

    const rows = data || [];
    const moreAvailable = rows.length > PAGE_SIZE;
    const sliced = rows.slice(0, PAGE_SIZE);

    setHasMore(moreAvailable);
    if (append) {
      setPhotos((prev) => [...prev, ...sliced]);
    } else {
      setPhotos(sliced);
      setSelectedIndex(null);
    }
  }

  function updateUrlWithTags(nextTags) {
    const params = new URLSearchParams();
    if (nextTags.length > 0) {
      params.set("tag", nextTags.join(","));
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  async function handleToggleTag(tag) {
    if (loadingFilter) return;
    let nextTags;
    if (tag === "Semua") {
      nextTags = [];
    } else if (selectedTags.includes(tag)) {
      nextTags = selectedTags.filter((t) => t !== tag);
    } else {
      nextTags = [...selectedTags, tag];
    }

    setSelectedTags(nextTags);
    updateUrlWithTags(nextTags);
    setLoadingFilter(true);
    try {
      await fetchPhotosForTags(nextTags, 0, false);
    } finally {
      setLoadingFilter(false);
    }
  }

  async function handleLoadMore() {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    try {
      await fetchPhotosForTags(selectedTags, photos.length, true);
    } finally {
      setLoadingMore(false);
    }
  }

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-6">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <div className="inline-flex self-start items-center gap-2 px-2.5 py-1 rounded border-[1.5px] border-ink bg-surface-card">
          <ShieldCheck size={14} className="text-ink" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
            FOTO TAMPIL ATAS PERSETUJUAN YANG ADA DI FOTO.
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-[40px] font-bold text-ink tracking-tight mt-1">
          Gallery
        </h1>

        <p className="text-sm md:text-base text-ink-muted max-w-[600px]">
          Foto-foto{" "}
          <span className="bg-marker-highlight text-ink px-1.5 py-0.5 rounded-sm font-semibold">
            kebersamaan
          </span>{" "}
          satu kelas TI 1A. Ketuk untuk melihat lebih besar.
        </p>
      </header>

      {/* Multi-Tag Filter Chips */}
      <div
        className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1"
        role="group"
        aria-label="Filter foto berdasarkan tag"
      >
        <button
          type="button"
          onClick={() => handleToggleTag("Semua")}
          className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-lg border-[1.5px] border-ink font-mono text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors ${
            selectedTags.length === 0
              ? "bg-ink text-surface-card font-bold"
              : "bg-surface-card text-ink hover:bg-surface-container"
          }`}
        >
          {selectedTags.length === 0 && <Check size={14} strokeWidth={2.5} />}
          <span>Semua</span>
          <span className="opacity-75">({totalPhotosAllTags})</span>
        </button>

        {tagCounts.map(({ tag, count }) => {
          const active = selectedTags.includes(tag);
          return (
            <button
              key={tag}
              type="button"
              onClick={() => handleToggleTag(tag)}
              className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-lg border-[1.5px] border-ink font-mono text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors ${
                active
                  ? "bg-ink text-surface-card font-bold"
                  : "bg-surface-card text-ink hover:bg-surface-container"
              }`}
            >
              {active && <Check size={14} strokeWidth={2.5} />}
              <span>{tag}</span>
              <span className="opacity-75">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Masonry Grid or Empty State */}
      {loadingFilter ? (
        <div className="bg-surface-card border-[1.5px] border-ink rounded-xl p-8 text-center font-mono text-xs uppercase">
          Memuat foto...
        </div>
      ) : photos.length === 0 ? (
        <div className="w-full bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center flex flex-col items-center gap-2">
          <FolderOpen size={26} className="text-ink-muted" />
          <p className="font-display text-lg font-bold text-ink">
            Belum ada foto untuk tag ini
          </p>
          <p className="text-sm text-ink-muted">
            Coba pilih tag lain atau tampilkan semua foto.
          </p>
          {selectedTags.length > 0 && (
            <button
              type="button"
              onClick={() => handleToggleTag("Semua")}
              className="mt-2 min-h-[40px] px-4 rounded-lg bg-ink text-surface-card font-mono text-xs font-bold uppercase"
            >
              Tampilkan Semua
            </button>
          )}
        </div>
      ) : (
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3.5 space-y-3.5">
          {photos.map((photo, idx) => {
            const shape = resolveShape(photo);
            const aspectClass = getAspectClass(shape);
            const publicUrl = photo.image_path
              ? getPublicPhotoUrl(photo.image_path)
              : null;
            // Maksimal 2 foto sedikit miring per layar
            const slightTilt =
              idx === 1 ? "md:rotate-1" : idx === 5 ? "md:-rotate-1" : "";

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`w-full break-inside-avoid text-left bg-surface-card border-[1.5px] border-ink rounded-lg p-2.5 flex flex-col gap-2 hover:-translate-y-0.5 transition-transform ${slightTilt}`}
              >
                <div
                  className={`relative w-full ${aspectClass} bg-[#D9DBD5] border-[1.5px] border-ink rounded overflow-hidden flex flex-col items-center justify-center`}
                >
                  {publicUrl ? (
                    <Image
                      src={publicUrl}
                      alt={photo.caption || "Foto kebersamaan kelas TI 1A"}
                      width={photo.width || 800}
                      height={photo.height || 800}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="p-2 flex flex-col items-center justify-center text-center">
                      <ImageIcon size={24} className="text-ink-muted" />
                      <span className="font-mono text-[10px] font-bold text-ink-muted uppercase mt-1">
                        [ FOTO CONTOH ]
                      </span>
                    </div>
                  )}

                  {photo.sample && (
                    <span className="absolute top-2 right-2 font-mono text-[9px] font-bold uppercase px-1.5 py-0.5 bg-marker-highlight border border-ink rounded text-ink">
                      CONTOH
                    </span>
                  )}
                </div>

                <div className="px-0.5 flex flex-col gap-1">
                  <h2 className="font-display text-sm font-bold text-ink leading-snug line-clamp-2">
                    {photo.caption || "Dokumentasi TI 1A"}
                  </h2>
                  <div className="flex flex-wrap items-center gap-1">
                    {(photo.tags || []).slice(0, 2).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[9px] uppercase px-1.5 py-0.5 bg-paper-bg border border-ink/40 rounded text-ink-muted"
                      >
                        #{t}
                      </span>
                    ))}
                    {photo.taken_on && (
                      <span className="font-mono text-[9px] text-ink-muted ml-auto">
                        {photo.taken_on}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Load More Pagination */}
      {hasMore && !loadingFilter && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            disabled={loadingMore}
            onClick={handleLoadMore}
            className="min-h-[44px] px-5 rounded-lg bg-surface-card border-[1.5px] border-ink font-mono text-xs font-bold uppercase shadow-[3px_3px_0px_#14171F] hover:bg-marker-highlight transition-colors disabled:opacity-60"
          >
            {loadingMore ? "Memuat..." : "Muat lebih banyak"}
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${selectedPhoto.caption || "Gallery TI 1A"}`}
          onClick={() => setSelectedIndex(null)}
          className="fixed inset-0 z-50 bg-ink/80 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-surface-card border-[1.5px] border-ink rounded-xl p-5 shadow-[4px_4px_0px_#14171F] flex flex-col gap-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b-[1.5px] border-ink pb-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(selectedPhoto.tags || []).map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-ink text-surface-card rounded"
                  >
                    #{t}
                  </span>
                ))}
                {selectedPhoto.sample && (
                  <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-marker-highlight border border-ink rounded">
                    CONTOH
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="min-h-[36px] px-2.5 rounded border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold inline-flex items-center gap-1 hover:bg-ink hover:text-surface-card shrink-0"
              >
                <X size={15} />
                <span>Tutup</span>
              </button>
            </div>

            <div className="w-full bg-[#D9DBD5] border-[1.5px] border-ink rounded-lg overflow-hidden flex flex-col items-center justify-center min-h-[240px]">
              {selectedPhoto.image_path ? (
                <Image
                  src={getPublicPhotoUrl(selectedPhoto.image_path)}
                  alt={selectedPhoto.caption || "Foto gallery kelas TI 1A"}
                  width={selectedPhoto.width || 1200}
                  height={selectedPhoto.height || 900}
                  className="w-full max-h-[55vh] object-contain"
                />
              ) : (
                <div className="p-8 flex flex-col items-center gap-2 text-center">
                  <ImageIcon size={34} className="text-ink-muted" />
                  <span className="font-mono text-xs font-bold text-ink uppercase bg-surface-card px-3 py-1 rounded border border-ink">
                    [ FOTO CONTOH ]
                  </span>
                </div>
              )}
            </div>

            <div>
              <h3 className="font-display text-xl font-bold text-ink">
                {selectedPhoto.caption || "Dokumentasi Kelas TI 1A"}
              </h3>
              <span className="block font-mono text-[11px] text-ink-muted mt-1">
                {selectedPhoto.taken_on || "TANGGAL BELUM DIISI"}
              </span>
            </div>

            {photos.length > 1 && (
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-ink/15">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (selectedIndex - 1 + photos.length) % photos.length
                    )
                  }
                  className="min-h-[40px] px-3 rounded-lg border-[1.5px] border-ink bg-paper-bg font-mono text-xs font-bold inline-flex items-center gap-1"
                >
                  <ArrowLeft size={14} />
                  <span>Sebelumnya</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((selectedIndex + 1) % photos.length)
                  }
                  className="min-h-[40px] px-3 rounded-lg border-[1.5px] border-ink bg-ink text-surface-card font-mono text-xs font-bold inline-flex items-center gap-1"
                >
                  <span>Berikutnya</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Container>
  );
}

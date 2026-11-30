"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function FocusCardCarousel({
  items = [],
  activeIndex = 0,
  onChangeIndex,
  accent = "girls",
  categoryPrefix = "FEATURED TELL ME · GESER KARTU",
  counterLabel = "TELL ME + FUNFACT",
  viewAllHref,
  viewAllText = "Lihat semua Tell Me",
  hintText = "KLIK PANAH ATAU KARTU SAMPING YANG BLUR UNTUK MELIHAT PROFIL LAINNYA",
  renderCard,
  emptyMessage = "Belum ada kartu profil yang dipublikasikan.",
}) {
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });
  const total = items.length;
  const safeIndex = total > 0 ? Math.min(Math.max(activeIndex, 0), total - 1) : 0;

  const isGirls = accent === "girls";
  const borderClass = isGirls ? "border-girls-plum" : "border-boys-navy";
  const textClass = isGirls ? "text-girls-plum" : "text-boys-navy";
  const dotColor = isGirls ? "bg-girls-pink" : "bg-boys-lime";

  function prefersReducedMotion() {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function scrollToIndex(idx) {
    const clamped = Math.min(Math.max(idx, 0), total - 1);
    onChangeIndex(clamped);
    const el = cardRefs.current[clamped];
    if (el && trackRef.current) {
      el.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }

  function goPrev() {
    if (total <= 1) return;
    scrollToIndex((safeIndex - 1 + total) % total);
  }

  function goNext() {
    if (total <= 1) return;
    scrollToIndex((safeIndex + 1) % total);
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  }

  function handlePointerDown(e) {
    if (!trackRef.current) return;
    if (e.target.closest("a, button")) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: trackRef.current.scrollLeft,
      moved: false,
    };
  }

  function handlePointerMove(e) {
    if (!dragState.current.active || !trackRef.current) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 5) dragState.current.moved = true;
    trackRef.current.scrollLeft = dragState.current.scrollLeft - dx;
  }

  function handlePointerUp() {
    dragState.current.active = false;
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track || total === 0) return;

    function handleScroll() {
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const elCenter = el.offsetLeft + el.offsetWidth / 2;
        const dist = Math.abs(trackCenter - elCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      if (closestIdx !== safeIndex) {
        onChangeIndex(closestIdx);
      }
    }

    track.addEventListener("scroll", handleScroll, { passive: true });
    return () => track.removeEventListener("scroll", handleScroll);
  }, [total, safeIndex, onChangeIndex]);

  // Center initial card on mount
  useEffect(() => {
    const el = cardRefs.current[safeIndex];
    if (el && trackRef.current) {
      el.scrollIntoView({
        behavior: "auto",
        inline: "center",
        block: "nearest",
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (total === 0) {
    return (
      <div
        className={`w-full bg-surface-card border-[1.5px] border-dashed ${borderClass} rounded-xl p-8 text-center`}
      >
        <p className={`font-display text-lg font-bold ${textClass} mb-1`}>
          Belum ada profil tampil
        </p>
        <p className="text-sm opacity-75">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div
      className="flex flex-col gap-4 select-none outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label={counterLabel}
    >
      {/* Header Row: Title & Category on left, View All & Counter on right */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="flex flex-col gap-0.5">
          {categoryPrefix && (
            <span
              className={`font-mono text-[11px] font-bold uppercase tracking-wider opacity-60 ${textClass}`}
            >
              {categoryPrefix}
            </span>
          )}
          <div
            className={`flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider ${textClass}`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${dotColor} border-[1.5px] ${borderClass}`}
            />
            <span>{counterLabel}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className={`font-mono text-xs font-bold hover:underline inline-flex items-center gap-1 ${
                isGirls ? "text-girls-raspberry" : "text-boys-blue"
              }`}
            >
              <span>{viewAllText}</span>
              <ArrowRight size={14} />
            </Link>
          )}

          <div
            className={`font-mono text-xs font-bold bg-surface-card px-2.5 py-1 rounded border-[1.5px] ${borderClass} ${textClass}`}
          >
            <span>{String(safeIndex + 1).padStart(2, "0")}</span>
            <span className="opacity-50"> / </span>
            <span>{String(total).padStart(2, "0")}</span>
          </div>
        </div>
      </div>

      {/* Slider Track with Floating Circular Arrows */}
      <div className="relative w-full py-4">
        {/* Floating Left Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Kartu sebelumnya"
            className={`absolute left-0 sm:left-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-card border-[1.5px] ${borderClass} ${
              isGirls
                ? "shadow-[2px_2px_0px_#2B1022]"
                : "shadow-[2px_2px_0px_#0B1B3F]"
            } flex items-center justify-center ${textClass} hover:scale-105 active:scale-95 transition-transform cursor-pointer`}
          >
            <ArrowLeft size={18} strokeWidth={2.5} />
          </button>
        )}

        {/* Scroll-Snap Track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="flex items-center gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar py-4 px-[calc(50%-140px)] sm:px-[calc(50%-160px)] cursor-grab active:cursor-grabbing"
        >
          {items.map((item, idx) => {
            const isCenter = idx === safeIndex;
            return (
              <div
                key={item.id || item.slug || idx}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={(e) => {
                  if (dragState.current.moved) return;
                  if (!isCenter) {
                    e.preventDefault();
                    scrollToIndex(idx);
                  }
                }}
                className={`relative snap-center shrink-0 w-[280px] sm:w-[320px] min-h-[440px] rounded-2xl border-[1.5px] ${borderClass} bg-surface-card transition-all duration-300 motion-reduce:transition-none ${
                  isCenter
                    ? `scale-100 opacity-100 blur-0 z-20 ${
                        isGirls
                          ? "shadow-[4px_4px_0px_#2B1022]"
                          : "shadow-[4px_4px_0px_#0B1B3F]"
                      }`
                    : "scale-[0.88] opacity-60 blur-[1px] z-10 cursor-pointer hover:opacity-80"
                }`}
              >
                {renderCard(item, isCenter, idx)}
              </div>
            );
          })}
        </div>

        {/* Floating Right Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Kartu berikutnya"
            className={`absolute right-0 sm:right-2 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-surface-card border-[1.5px] ${borderClass} ${
              isGirls
                ? "shadow-[2px_2px_0px_#2B1022]"
                : "shadow-[2px_2px_0px_#0B1B3F]"
            } flex items-center justify-center ${textClass} hover:scale-105 active:scale-95 transition-transform cursor-pointer`}
          >
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>
        )}
      </div>

      {/* Pagination Dots & Hint */}
      <div className="flex flex-col items-center gap-3 pt-1">
        {total > 1 && (
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Pilih kartu"
          >
            {items.map((item, idx) => {
              const active = idx === safeIndex;
              return (
                <button
                  key={item.id || item.slug || idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Pilih kartu ${idx + 1}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-2.5 rounded-full border-[1.5px] ${borderClass} transition-all duration-200 motion-reduce:transition-none cursor-pointer ${
                    active
                      ? `w-7 ${dotColor}`
                      : "w-2.5 bg-surface-card hover:opacity-80"
                  }`}
                />
              );
            })}
          </div>
        )}

        <div
          className={`flex items-center justify-center gap-1.5 font-mono text-[10.5px] sm:text-[11px] uppercase tracking-wider ${textClass} opacity-80 text-center px-4`}
        >
          <span className="text-sm">👆</span>
          <span>{hintText}</span>
        </div>
      </div>
    </div>
  );
}

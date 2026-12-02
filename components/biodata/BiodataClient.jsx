"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Check,
  User,
  ExternalLink,
  Printer,
  Shield,
  GraduationCap,
} from "lucide-react";
import Container from "../ui/Container";
import { students as sampleStudents } from "../../data/students";
import { classInfo } from "../../data/classInfo";

const filterOptions = [
  "Semua",
  "A–Z Urut",
  "Girls",
  "Boys",
  "Web Dev",
  "Mobile",
  "AI & Data",
];

function getSafeWebsiteUrl(rawUrl) {
  if (typeof rawUrl !== "string") return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  // Tolak skema berbahaya seperti javascript: atau data:
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return null;
  if (trimmed.includes(".")) return `https://${trimmed}`;
  return null;
}

export default function BiodataClient({ initialStudents = sampleStudents }) {
  const students =
    Array.isArray(initialStudents) && initialStudents.length > 0
      ? initialStudents
      : sampleStudents;

  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Semua");

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = students.filter((s) => {
      const matchesQuery =
        !q ||
        (s.nama || "").toLowerCase().includes(q) ||
        (s.panggilan || "").toLowerCase().includes(q) ||
        (s.nim || "").toLowerCase().includes(q) ||
        (s.asal || "").toLowerCase().includes(q);

      if (!matchesQuery) return false;

      if (activeFilter === "Semua" || activeFilter === "A–Z Urut") return true;
      if (activeFilter === "Girls" || activeFilter === "Boys") {
        return s.space === activeFilter;
      }
      return s.kategori === activeFilter;
    });

    if (activeFilter === "A–Z Urut") {
      list = [...list].sort((a, b) => (a.nama || "").localeCompare(b.nama || ""));
    }

    return list;
  }, [students, searchQuery, activeFilter]);

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-8">
      {/* Header */}
      <header className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-wider text-ink-muted uppercase border-[1.5px] border-ink px-2.5 py-0.5 rounded-full bg-surface-card">
            [ DIREKTORI FORMAL · SEMESTER 1 ]
          </span>
          <span className="font-mono text-[11px] font-bold bg-ink text-surface-card px-2.5 py-0.5 rounded border-[1.5px] border-ink shadow-[2px_2px_0px_#5B6170]">
            ARSIP MAHASISWA
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-[40px] font-bold text-ink leading-tight mt-1">
          <span className="relative inline-block px-1 z-10">
            <span className="relative z-10">Biodata</span>
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1 h-3.5 bg-marker-highlight -z-0 -rotate-1 rounded-sm"
            />
          </span>{" "}
          Mahasiswa TI 1A
        </h1>

        <p className="text-sm md:text-base text-ink-muted max-w-[660px] leading-relaxed">
          Direktori biodata formal kelas TI 1A UHAMKA untuk memudahkan dosen dan
          rekan kelas mengecek NIM, asal sekolah, kelompok praktikum, sekaligus
          mengunjungi website pribadi masing-masing mahasiswa.
        </p>
      </header>

      {/* Search & Filter Controls */}
      <section aria-label="Pencarian dan Filter Biodata" className="flex flex-col gap-3 no-print">
        <div className="relative w-full">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <label htmlFor="directory-search" className="sr-only">
            Cari nama, NIM, atau asal sekolah mahasiswa
          </label>
          <input
            id="directory-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama, NIM, atau asal sekolah..."
            className="w-full h-12 pl-11 pr-16 bg-surface-card border-[1.5px] border-ink rounded-lg text-sm md:text-base text-ink placeholder:text-ink-muted focus:outline-none focus:ring-2 focus:ring-ink"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] text-ink-muted bg-paper-bg px-1.5 py-0.5 rounded border border-ink/30">
            NIM
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {filterOptions.map((option) => {
            const active = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`shrink-0 min-h-[38px] px-3.5 py-1.5 rounded-full font-mono text-xs border-[1.5px] border-ink inline-flex items-center gap-1.5 transition-all ${
                  active
                    ? "bg-ink text-surface-card font-bold"
                    : "bg-surface-card text-ink hover:bg-surface-container"
                }`}
              >
                {active && <Check size={14} strokeWidth={2.5} />}
                <span>
                  {option === "Semua" ? `Semua (${students.length})` : option}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Formal Student Cards Grid */}
      <section aria-label="Grid Biodata Mahasiswa">
        {filteredStudents.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.map((student) => {
              const websiteUrl = getSafeWebsiteUrl(student.website_url);
              const isSample = Boolean(student.sample || student.isSample);

              return (
                <article
                  key={student.id}
                  className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 flex flex-col justify-between gap-4 hover:shadow-[3px_3px_0px_#14171F] transition-shadow"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-ink/15 pb-2.5 mb-3">
                      <span className="font-mono text-[11px] font-bold bg-paper-bg border border-ink px-2 py-0.5 rounded text-ink">
                        NIM: {student.nim}
                      </span>
                      {isSample ? (
                        <span className="font-mono text-[10px] text-ink-muted uppercase">
                          [ CONTOH ]
                        </span>
                      ) : (
                        <span className="font-mono text-[10px] font-bold text-ink-muted uppercase">
                          {student.space}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-14 h-14 shrink-0 rounded-lg bg-[#D9DBD5] border-[1.5px] border-ink flex flex-col items-center justify-center">
                        <User size={22} className="text-ink/70" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="font-display text-lg font-bold text-ink leading-tight truncate">
                          {student.nama}
                        </h2>
                        <p className="font-mono text-[11px] text-ink-muted truncate">
                          {[student.panggilan, student.domisili]
                            .filter(Boolean)
                            .join(" · ") || "Mahasiswa TI 1A"}
                        </p>
                        {student.kategori && (
                          <span className="inline-block mt-1 font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-paper-bg border border-ink/40">
                            {student.kategori}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 bg-paper-bg p-2.5 rounded-lg border border-ink/20 text-xs">
                      <div>
                        <span className="block font-mono text-[9px] text-ink-muted uppercase">
                          Asal Sekolah
                        </span>
                        <span className="font-bold text-ink truncate block">
                          {student.asal || "-"}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] text-ink-muted uppercase">
                          Kelompok
                        </span>
                        <span className="font-bold text-ink truncate block">
                          {student.kelompok || "-"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {websiteUrl ? (
                    <a
                      href={websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print w-full min-h-[42px] bg-ink text-surface-card rounded-lg text-sm font-bold flex items-center justify-center gap-1.5 border-[1.5px] border-ink hover:opacity-90 transition-opacity"
                    >
                      <span>Kunjungi Website</span>
                      <ExternalLink size={15} />
                    </a>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="no-print w-full min-h-[42px] bg-paper-bg text-ink-muted rounded-lg text-xs font-mono font-bold uppercase flex items-center justify-center gap-1.5 border-[1.5px] border-dashed border-ink/40 cursor-not-allowed"
                    >
                      Website Belum Tersedia
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        ) : (
          <div className="w-full bg-paper-bg border-[1.5px] border-dashed border-ink rounded-xl p-8 text-center">
            <p className="font-display text-lg font-bold text-ink mb-1">
              Tidak ada mahasiswa ditemukan
            </p>
            <p className="text-sm text-ink-muted">
              Coba kata kunci lain atau ubah filter di atas.
            </p>
          </div>
        )}
      </section>

      {/* Academic Summary Card */}
      <section className="bg-surface-card border-[1.5px] border-ink rounded-xl p-4 md:p-5 flex flex-col gap-2.5 shadow-[2px_2px_0px_#14171F]">
        <div className="flex items-center gap-2">
          <GraduationCap size={20} className="text-ink" />
          <h2 className="font-display text-lg md:text-xl font-bold text-ink">
            Catatan Akademik Kelas
          </h2>
        </div>
        <p className="text-sm text-ink-muted leading-relaxed">
          Direktori ini merangkum data mahasiswa{" "}
          <strong className="text-ink">
            {classInfo.className} {classInfo.program} {classInfo.university}
          </strong>{" "}
          ({classInfo.semester}) beserta tautan menuju website masing-masing.
        </p>
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="font-mono text-[11px] bg-paper-bg px-2.5 py-1 rounded border border-ink text-ink font-bold">
            {classInfo.totalStudentsLabel}
          </span>
          <span className="font-mono text-[11px] bg-paper-bg px-2.5 py-1 rounded border border-ink text-ink-muted">
            {classInfo.practicumGroupsLabel}
          </span>
          <span className="font-mono text-[11px] bg-paper-bg px-2.5 py-1 rounded border border-ink text-ink-muted">
            {classInfo.coordinatorPlaceholder}
          </span>
        </div>
      </section>

      {/* Quick Directory Index for Lecturers */}
      <section aria-label="Daftar Cepat Mahasiswa" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-xl md:text-2xl font-bold text-ink">
              Daftar Cepat (Index)
            </h2>
            <p className="font-mono text-xs text-ink-muted">
              Tabel rujukan ringkas untuk Dosen &amp; Komti
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="no-print font-mono text-xs font-bold border-[1.5px] border-ink bg-surface-card px-3 py-2 rounded-lg inline-flex items-center gap-1.5 hover:bg-surface-container transition-colors"
          >
            <Printer size={15} />
            <span>Cetak / PDF</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {students.map((student, idx) => {
            const websiteUrl = getSafeWebsiteUrl(student.website_url);
            return (
              <div
                key={student.id}
                className="bg-surface-card border-[1.5px] border-ink rounded-lg p-3 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-paper-bg border border-ink flex items-center justify-center font-mono text-sm font-bold text-ink">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0 flex flex-col">
                    <span className="font-display text-sm md:text-base font-bold text-ink truncate">
                      {student.nama}
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono text-[11px] text-ink-muted">
                        NIM: {student.nim}
                      </span>
                      {student.kelompok && (
                        <>
                          <span className="text-ink-muted">·</span>
                          <span className="font-mono text-[10px] font-bold text-ink">
                            {student.kelompok}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {websiteUrl ? (
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka website ${student.nama}`}
                    title={`Buka website ${student.nama}`}
                    className="no-print min-h-[36px] min-w-[36px] p-2 bg-paper-bg rounded border border-ink text-ink flex items-center justify-center hover:bg-ink hover:text-surface-card transition-colors shrink-0"
                  >
                    <ExternalLink size={16} />
                  </a>
                ) : (
                  <span
                    aria-label={`Website ${student.nama} belum tersedia`}
                    title="Website belum tersedia"
                    className="no-print min-h-[36px] min-w-[36px] p-2 bg-paper-bg/50 rounded border border-dashed border-ink/30 text-ink-muted flex items-center justify-center shrink-0"
                  >
                    <ExternalLink size={16} />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Privacy Disclaimer */}
      <aside className="bg-paper-bg border-[1.5px] border-dashed border-ink/40 p-4 rounded-xl flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-ink">
          <Shield size={17} />
          <span className="font-mono text-xs font-bold uppercase tracking-wider">
            Perhatian Privasi Data Kelas
          </span>
        </div>
        <p className="text-xs md:text-sm leading-relaxed text-ink-muted">
          Data mahasiswa ditampilkan dengan persetujuan pemilik data dan tanpa
          informasi sensitif seperti nomor HP atau alamat rumah. Tombol website
          mengarahkan langsung ke laman portofolio masing-masing mahasiswa.
        </p>
      </aside>
    </Container>
  );
}

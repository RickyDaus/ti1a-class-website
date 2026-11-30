import { Suspense } from "react";
import Link from "next/link";
import { Handshake, ArrowRight, Info } from "lucide-react";
import Container from "../../components/ui/Container";
import { getConfirmedContributors } from "../../lib/supabase/queries";

export const metadata = {
  title: "Credits & Kontributor — TI 1A UHAMKA",
  description:
    "Daftar kontributor dan peran anggota tim pembuat website kelas TI 1A UHAMKA.",
};

async function CreditsContent() {
  const contributors = await getConfirmedContributors();

  return (
    <Container className="py-6 md:py-10 flex flex-col gap-7 max-w-[780px]">
      {/* Page Editorial Intro */}
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-ink text-surface-card font-bold">
            EDISI [07]
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            {`// ARSIP KONTRIBUTOR KELAS`}
          </span>
        </div>

        <h1 className="font-display text-3xl md:text-4xl font-bold text-ink tracking-tight">
          Orang-orang{" "}
          <mark className="bg-marker-highlight text-ink px-1.5 py-0.5 inline-block">
            di balik
          </mark>{" "}
          TI 1A
        </h1>

        <p className="text-base text-ink-muted leading-relaxed">
          Website ini dibuat bareng-bareng. Daftar di bawah hanya menampilkan
          kontributor yang sudah dikonfirmasi oleh pengelola kelas.
        </p>
      </header>

      {/* Featured Team Status Card */}
      <section className="relative pt-2">
        <div
          aria-hidden="true"
          className="absolute top-0 left-8 w-24 h-5 bg-paper-bg/90 -rotate-1 z-10 border-t border-b border-ink/30 pointer-events-none"
        />
        <div className="bg-surface-card border-[1.5px] border-ink rounded-lg p-5 shadow-[3px_3px_0px_#14171F] flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-ink font-bold">
              [ STATUS TIM ]
            </span>
            <span className="font-mono text-[11px] bg-marker-highlight px-2 py-0.5 rounded border border-ink text-ink font-bold">
              SEMESTER 1
            </span>
          </div>
          <p className="text-sm md:text-base text-ink leading-relaxed">
            Dokumentasi peran kerja mandiri untuk pemenuhan tugas proyek dosen
            dan arsip digital angkatan TI 1A UHAMKA.
          </p>
        </div>
      </section>

      {/* Contributors List */}
      <section className="flex flex-col gap-3" aria-label="Daftar kontributor">
        {contributors.length === 0 ? (
          <div className="bg-surface-card border-[1.5px] border-dashed border-ink rounded-xl p-6 text-center flex flex-col items-center gap-2">
            <Info size={20} className="text-ink-muted" />
            <p className="font-display text-lg font-bold text-ink">
              Belum ada kontributor yang dikonfirmasi
            </p>
            <p className="text-sm text-ink-muted">
              Admin dapat menambahkan dan mengonfirmasi daftar kontributor lewat
              menu Credits di dashboard admin.
            </p>
          </div>
        ) : (
          contributors.map((member) => {
            const initials = (member.name || "NA")
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0]?.toUpperCase() || "")
              .join("");

            return (
              <div
                key={member.id}
                className="bg-surface-card border-[1.5px] border-ink rounded-lg p-4 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded bg-paper-bg border border-ink flex items-center justify-center shrink-0">
                    <span className="font-mono text-xs text-ink font-bold">
                      {initials || "TI"}
                    </span>
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-base text-ink font-bold truncate">
                      {member.name}
                    </span>
                    <span className="text-xs md:text-sm text-ink-muted truncate">
                      {member.role}
                    </span>
                    {member.description && (
                      <span className="text-xs text-ink-muted mt-0.5">
                        {member.description}
                      </span>
                    )}
                  </div>
                </div>

                <span className="font-mono text-[10px] px-2 py-1 rounded bg-marker-highlight border border-ink text-ink font-bold uppercase whitespace-nowrap shrink-0">
                  CONFIRMED
                </span>
              </div>
            );
          })
        )}
      </section>

      {/* Closing Callout */}
      <section className="bg-surface-card border-[1.5px] border-ink rounded-lg p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Handshake size={20} className="text-ink shrink-0 mt-0.5" />
          <div>
            <h2 className="font-display text-lg font-bold text-ink">
              Ikut Terlibat
            </h2>
            <p className="text-sm text-ink-muted">
              Mau namamu masuk daftar kontributor? Hubungi koordinator kelas
              untuk konfirmasi peranmu.
            </p>
          </div>
        </div>

        <Link
          href="/biodata"
          className="shrink-0 min-h-[44px] px-4 rounded-lg bg-ink text-surface-card font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1.5"
        >
          <span>Lihat Biodata Kelas</span>
          <ArrowRight size={15} />
        </Link>
      </section>
    </Container>
  );
}

export default function CreditsPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[780px] mx-auto px-4 py-10 font-mono text-xs uppercase">
          Memuat daftar kontributor...
        </div>
      }
    >
      <CreditsContent />
    </Suspense>
  );
}

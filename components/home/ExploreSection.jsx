import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Container from "../ui/Container";

export default function ExploreSection() {
  return (
    <section className="py-8 md:py-10 border-t-[1.5px] border-ink">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-xs font-bold uppercase px-2 py-0.5 border-[1.5px] border-ink bg-ink text-surface-card rounded">
              [ 01 ]
            </span>
            <h2 className="font-display text-2xl md:text-[28px] font-bold text-ink">
              Dua Ruang Komunitas
            </h2>
          </div>
          <span className="font-mono text-[11px] text-ink-muted uppercase tracking-wider">
            PILIH SALURAN KAMU
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Girls' Space Card */}
          <div className="bg-girls-bg border-[1.5px] border-girls-plum rounded-lg p-6 shadow-[3px_3px_0px_#2B1022] flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 bg-girls-pink text-girls-plum border-[1.5px] border-girls-plum rounded">
                  AKTIF
                </span>
                <span className="font-mono text-[11px] text-girls-muted uppercase">
                  PINTU · 01
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-girls-plum mb-1.5">
                Girls&apos; Space
              </h3>
              <p className="text-sm md:text-base text-girls-muted leading-relaxed mb-4">
                Wadah santai mahasiswi TI 1A. Kenalan lewat Tell Me + Funfact,
                simpan momen di Archive, atau kirim pesan anonim.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {["Tell Me", "Archive", "NGL"].map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-surface-card border border-girls-plum text-girls-plum"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/girls"
              className="w-full min-h-[44px] px-4 rounded-lg bg-surface-card text-girls-plum border-[1.5px] border-girls-plum font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between hover:bg-girls-soft transition-colors"
            >
              <span>Buka Ruang Ini</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Boys' Space Card */}
          <div className="bg-boys-bg border-[1.5px] border-boys-navy rounded-lg p-6 shadow-[3px_3px_0px_#0B1B3F] flex flex-col justify-between gap-5">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-bold uppercase px-2 py-0.5 bg-boys-blue text-white border-[1.5px] border-boys-navy rounded">
                  AKTIF
                </span>
                <span className="font-mono text-[11px] text-boys-muted uppercase">
                  PINTU · 02
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold text-boys-navy mb-1.5">
                Boys&apos; Space
              </h3>
              <p className="text-sm md:text-base text-boys-muted leading-relaxed mb-4">
                Markas anak-anak cowok TI 1A. Kenalan lewat Tell Me &amp; Player
                Card, simpan momen di Archive, atau kirim pesan anonim.
              </p>

              <div className="flex flex-wrap gap-1.5">
                {["Tell Me", "Archive", "NGL"].map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-surface-card border border-boys-navy text-boys-navy"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <Link
              href="/boys"
              className="w-full min-h-[44px] px-4 rounded-lg bg-surface-card text-boys-navy border-[1.5px] border-boys-navy font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-between hover:bg-boys-steel transition-colors"
            >
              <span>Buka Ruang Ini</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

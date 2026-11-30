import Link from "next/link";
import Container from "../../components/ui/Container";

const swatches = [
  { name: "Paper Background", hex: "#F2F3EE", text: "text-ink" },
  { name: "Surface Card", hex: "#FFFFFF", text: "text-ink" },
  { name: "Ink (Text & Border)", hex: "#14171F", text: "text-surface-card" },
  { name: "Accent Home / Biodata", hex: "#2B44E0", text: "text-surface-card" },
  { name: "Accent Girls' Space", hex: "#FF6B2C", text: "text-ink" },
  { name: "Accent Boys' Space", hex: "#0F7A5C", text: "text-surface-card" },
  { name: "Marker Highlight", hex: "#F5E663", text: "text-ink" },
];

export default function DesignPreviewPage() {
  return (
    <Container className="py-8 md:py-12 flex flex-col gap-8">
      <header className="bg-surface-card border-[1.5px] border-ink rounded-lg p-6 shadow-[3px_3px_0px_#2B44E0] flex flex-col gap-3">
        <span className="font-mono text-xs font-bold uppercase text-accent-home">
          [ DESIGN SYSTEM · CLASS ZINE ]
        </span>
        <h1 className="font-display text-3xl md:text-4xl font-bold text-ink">
          Palet &amp; Komponen TI 1A UHAMKA
        </h1>
        <p className="text-sm md:text-base text-ink-muted max-w-[600px]">
          Referensi token warna, tipografi (Bricolage Grotesque, Instrument
          Sans, JetBrains Mono), dan gaya border/shadow zine.
        </p>
        <div className="pt-1">
          <Link
            href="/"
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg bg-ink text-surface-card font-bold text-sm border-[1.5px] border-ink"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </header>

      <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {swatches.map((swatch) => (
          <div
            key={swatch.name}
            className="border-[1.5px] border-ink rounded-lg p-4 h-32 flex flex-col justify-end"
            style={{ backgroundColor: swatch.hex }}
          >
            <span className={`font-display text-sm font-bold ${swatch.text}`}>
              {swatch.name}
            </span>
            <span className={`font-mono text-xs ${swatch.text} opacity-85`}>
              {swatch.hex}
            </span>
          </div>
        ))}
      </section>
    </Container>
  );
}

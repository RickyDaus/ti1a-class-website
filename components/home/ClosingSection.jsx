import Link from "next/link";
import { Code2, ArrowRight } from "lucide-react";
import Container from "../ui/Container";

export default function ClosingSection() {
  return (
    <section className="py-6 pb-10">
      <Container>
        <div className="w-full bg-ink text-surface-card border-[1.5px] border-ink rounded-lg p-5 md:p-6 shadow-[3px_3px_0px_#5B6170] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 shrink-0 bg-surface-card text-ink border-[1.5px] border-ink rounded flex items-center justify-center">
              <Code2 size={22} strokeWidth={1.75} />
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-surface-card/75 font-bold block mb-0.5">
                [ KONTRIBUTOR TI 1A ]
              </span>
              <h3 className="font-display text-lg md:text-xl font-bold text-surface-card leading-tight">
                Website ini dibuat bareng-bareng.
              </h3>
            </div>
          </div>

          <Link
            href="/credits"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 bg-surface-card text-ink border-[1.5px] border-ink rounded-lg text-sm font-bold hover:bg-marker-highlight transition-colors shrink-0"
          >
            <span>Lihat siapa saja</span>
            <ArrowRight size={17} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

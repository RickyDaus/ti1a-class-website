"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Container from "../ui/Container";

const footerLinks = [
  { label: "Beranda", href: "/" },
  { label: "Gallery", href: "/gallery" },
  { label: "Biodata", href: "/biodata" },
  { label: "Girls' Space", href: "/girls" },
  { label: "Boys' Space", href: "/boys" },
  { label: "Credits", href: "/credits" },
];

export default function Footer() {
  const pathname = usePathname();
  const isGirls = pathname.startsWith("/girls");
  const isBoys = pathname.startsWith("/boys");

  const themeClass = isGirls
    ? "bg-girls-bg border-girls-plum text-girls-plum"
    : isBoys
    ? "bg-boys-bg border-boys-navy text-boys-navy"
    : "bg-paper-bg border-ink text-ink";

  return (
    <footer className={`w-full border-t-[1.5px] pb-20 md:pb-0 transition-colors ${themeClass}`}>
      <Container className="py-8 md:py-10 flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2">
            <span className="font-display text-xl font-bold tracking-tight">
              TI 1A
            </span>
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest px-1.5 py-0.5 border-[1.5px] border-current bg-surface-card rounded">
              UHAMKA
            </span>
          </Link>

          <nav
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
            aria-label="Navigasi footer"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium hover:underline underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-current/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-mono text-xs opacity-75">
            Proyek kelas TI 1A. Bukan situs resmi kampus.
          </p>
          <p className="font-mono text-[11px] opacity-75 uppercase">
            Teknik Informatika · Angkatan 2026
          </p>
        </div>
      </Container>
    </footer>
  );
}

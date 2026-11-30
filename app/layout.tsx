import { Suspense } from "react";
import { Bricolage_Grotesque, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileBottomNav from "../components/layout/MobileBottomNav";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const metadata = {
  title: "TI 1A UHAMKA — Ruang Digital & Biodata Kelas",
  description:
    "Website komunitas, biodata mahasiswa, arsip kenangan, dan ruang kreatif kelas TI 1A Teknik Informatika UHAMKA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${bricolage.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-paper-bg text-ink font-body flex flex-col antialiased selection:bg-marker-highlight selection:text-ink">
        <Suspense fallback={<div className="h-16 md:h-20" />}>
          <Navbar />
        </Suspense>
        <main className="flex-1 w-full pt-16 md:pt-20 pb-24 md:pb-12">
          {children}
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <Suspense fallback={null}>
          <MobileBottomNav />
        </Suspense>
      </body>
    </html>
  );
}

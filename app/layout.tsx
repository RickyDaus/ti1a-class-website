import { DM_Sans, DM_Serif_Display } from "next/font/google";

import "./globals.css";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "TI 1A - Class Website",
  description: "Digital space for TI 1A UHAMKA students",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={`${dmSans.variable} ${dmSerif.variable}`}>
        <Navbar />

        <main className="site-main">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

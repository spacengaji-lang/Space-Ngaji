import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TombolTrialMengambang from "@/components/TombolTrialMengambang";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });

export const metadata: Metadata = {
  title: { default: "Ngaji Space — ngaji online privat 30 menit", template: "%s — Ngaji Space" },
  description: "Ngaji online privat 1:1 untuk dewasa. Sesi 30 menit, untuk pemula maupun yang mau melancarkan bacaan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={jakarta.variable}>
      <body className="font-sans antialiased">
        <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-krem focus:p-3">
          Lewati ke isi
        </a>
        <Header />
        <main id="isi">{children}</main>
        <Footer />
        <TombolTrialMengambang />
      </body>
    </html>
  );
}

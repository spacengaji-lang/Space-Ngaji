import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Muncul from "@/components/Muncul";
import TombolChat from "@/components/TombolChat";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  title: { default: "Ngaji Space — ngaji online privat 30 menit", template: "%s — Ngaji Space" },
  description: "Ngaji online privat 1:1 untuk dewasa. Sesi 30 menit, untuk pemula maupun yang mau melancarkan bacaan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${inter.variable} ${archivo.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">
        <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:bg-isian focus:p-3">
          Lewati ke isi
        </a>
        <Header />
        <main id="isi">{children}</main>
        <Footer />
        <Muncul />
        <TombolChat />
      </body>
    </html>
  );
}

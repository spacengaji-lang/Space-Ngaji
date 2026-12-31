"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { linkWa } from "@/data/kontak";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/guru", label: "Profil Guru" },
  { href: "/harga", label: "Harga" },
];

export default function Header() {
  const path = usePathname();
  // Menyimpan halaman tempat menu dibuka, lalu dilupakan begitu pindah halaman (termasuk tombol Back).
  const [bukaDi, setBukaDi] = useState<string | null>(null);
  if (bukaDi !== null && bukaDi !== path) setBukaDi(null);
  const buka = bukaDi === path;
  const Ikon = buka ? X : Menu;
  // Bening di atas foto, berkaca setelah digulir.
  const [digulir, setDigulir] = useState(false);
  useEffect(() => {
    const cek = () => setDigulir(window.scrollY > 8);
    cek();
    window.addEventListener("scroll", cek, { passive: true });
    return () => window.removeEventListener("scroll", cek);
  }, []);

  return (
    <header className={`sticky top-0 z-40 transition-colors ${digulir || buka ? "bg-kanvas/90 backdrop-blur-md" : "bg-transparent"}`}>
      <div className="wadah flex min-h-[70px] flex-wrap items-center justify-between gap-x-2">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold text-gading sm:gap-2.5 sm:text-xl">
          <Image src="/logo.svg" alt="" width={32} height={32} />
          Ngaji Space
        </Link>
        <nav
          id="menu-utama"
          aria-label="Utama"
          className={`${buka ? "flex" : "hidden"} order-last w-full flex-col pb-3 md:order-none md:flex md:w-auto md:flex-row md:gap-2 md:pb-0`}
        >
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              aria-current={path === m.href ? "page" : undefined}
              onClick={() => setBukaDi(null)}
              className="flex min-h-11 items-center rounded-full text-[15px] text-abu hover:text-gading aria-[current=page]:text-gading md:px-4 md:aria-[current=page]:bg-gading/10"
            >
              {m.label}
            </Link>
          ))}
        </nav>
        <div className="-mr-2 flex items-center gap-1 md:mr-0 md:gap-2">
          <a href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")} className="tombol tombol-garis hidden min-h-11 text-[15px] lg:inline-flex">
            Chat admin
          </a>
          <Link href="/trial" className="tombol tombol-aksen min-h-11 px-4 text-sm sm:px-5 sm:text-[15px]">Trial Gratis</Link>
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center md:hidden"
            aria-label={buka ? "Tutup" : "Menu"}
            aria-expanded={buka}
            aria-controls="menu-utama"
            onClick={() => setBukaDi(buka ? null : path)}
          >
            <Ikon aria-hidden />
          </button>
        </div>
      </div>
    </header>
  );
}

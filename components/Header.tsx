"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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

  return (
    <header className="sticky top-0 z-40 border-b border-garis bg-krem/90 backdrop-blur">
      <div className="wadah flex min-h-[70px] flex-wrap items-center justify-between gap-x-2">
        <Link href="/" className="flex items-center gap-2 font-serif text-lg sm:gap-2.5 sm:text-xl font-semibold text-hijau">
          <Image src="/logo.svg" alt="" width={32} height={32} />
          Ngaji Space
        </Link>
        <nav
          id="menu-utama"
          aria-label="Utama"
          className={`${buka ? "flex" : "hidden"} order-last w-full flex-col pb-3 md:order-none md:flex md:w-auto md:flex-row md:gap-8 md:pb-0`}
        >
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              aria-current={path === m.href ? "page" : undefined}
              onClick={() => setBukaDi(null)}
              className="flex min-h-11 items-center text-[15px] text-redup hover:text-hijau aria-[current=page]:font-semibold aria-[current=page]:text-hijau"
            >
              {m.label}
            </Link>
          ))}
        </nav>
        <div className="-mr-2 flex items-center gap-1 md:mr-0 md:gap-2">
          <a href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")} className="tombol hidden min-h-11 border border-garis text-[15px] text-hijau-muda hover:bg-white lg:inline-flex">
            Chat admin
          </a>
          <Link href="/trial" className="tombol tombol-emas min-h-11 px-3.5 text-sm sm:px-5 sm:text-[15px]">Trial Gratis</Link>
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

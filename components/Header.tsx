"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  { href: "/", label: "Beranda" },
  { href: "/guru", label: "Profil Guru" },
  { href: "/harga", label: "Harga" },
  { href: "/trial", label: "Trial Gratis" },
];

export default function Header() {
  const path = usePathname();
  // Menyimpan halaman tempat menu dibuka, lalu dilupakan begitu pindah halaman (termasuk tombol Back).
  const [bukaDi, setBukaDi] = useState<string | null>(null);
  if (bukaDi !== null && bukaDi !== path) setBukaDi(null);
  const buka = bukaDi === path;

  return (
    <header className="border-b border-garis">
      <div className="wadah flex min-h-16 flex-wrap items-center justify-between">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-hijau">
          Ngaji Space
        </Link>
        <button
          type="button"
          className="-mr-2 min-h-11 cursor-pointer px-2 font-semibold md:hidden"
          aria-expanded={buka}
          aria-controls="menu-utama"
          onClick={() => setBukaDi(buka ? null : path)}
        >
          {buka ? "Tutup" : "Menu"}
        </button>
        <nav
          id="menu-utama"
          aria-label="Utama"
          className={`${buka ? "flex" : "hidden"} w-full flex-col pb-3 md:flex md:w-auto md:flex-row md:items-center md:gap-8 md:pb-0`}
        >
          {menu.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              aria-current={path === m.href ? "page" : undefined}
              onClick={() => setBukaDi(null)}
              className="flex min-h-11 items-center text-redup hover:text-tinta aria-[current=page]:font-semibold aria-[current=page]:text-hijau"
            >
              {m.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const pilihan = [
  { id: "sibuk", tab: "Sibuk kerja", foto: "belajar-teras", judul: "Setengah jam, bukan setengah hari", isi: "Bisa pagi, jam istirahat, sore, atau malam. Tidak perlu keluar rumah atau mengejar jadwal kajian.", level: "" },
  { id: "nol", tab: "Mulai dari nol", foto: "mushaf-rehal", judul: "Belum hafal huruf juga tidak apa-apa", isi: "Mulai dari hijaiyah, pelan-pelan. Kelasnya cuma kamu dan guru, jadi tidak ada yang menunggu.", level: "nol" },
  { id: "lancar", tab: "Mau lancarin", foto: "baca-mushaf", judul: "Sudah bisa, tapi masih tersendat", isi: "Fokus ke panjang pendek, makhraj, dan bagian yang sering bikin ragu.", level: "lancar" },
];

export default function PilihMulai() {
  const [aktif, setAktif] = useState(0);
  const tombol = useRef<(HTMLButtonElement | null)[]>([]);
  const p = pilihan[aktif];

  function geser(e: React.KeyboardEvent) {
    const arah = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!arah) return;
    e.preventDefault();
    const n = (aktif + arah + pilihan.length) % pilihan.length;
    setAktif(n);
    tombol.current[n]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Kamu yang mana?" onKeyDown={geser} className="flex gap-1 overflow-x-auto border-b border-garis">
        {pilihan.map((x, i) => (
          <button
            key={x.id}
            ref={(el) => { tombol.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-controls="panel-mulai"
            aria-selected={i === aktif}
            tabIndex={i === aktif ? 0 : -1}
            onClick={() => setAktif(i)}
            className="-mb-px min-h-12 shrink-0 cursor-pointer border-b-3 border-transparent px-3 text-redup transition-colors hover:text-biru aria-selected:border-biru-muda aria-selected:font-semibold aria-selected:text-biru sm:px-5"
          >
            {x.tab}
          </button>
        ))}
      </div>
      <div id="panel-mulai" role="tabpanel" aria-labelledby={`tab-${p.id}`} className="mt-8 grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-4/3 overflow-hidden rounded-lg">
          <Image key={p.foto} src={`/foto/${p.foto}.jpg`} alt="" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover transition-opacity duration-500 starting:opacity-0" />
        </div>
        <div>
          <h3 className="text-2xl text-biru sm:text-3xl">{p.judul}</h3>
          <p className="mt-3 text-redup">{p.isi}</p>
          <Link href={p.level ? `/trial?level=${p.level}` : "/trial"} className="tombol tombol-biru mt-6">Coba Trial Gratis</Link>
        </div>
      </div>
    </div>
  );
}

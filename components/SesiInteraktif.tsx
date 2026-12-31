"use client";

import { useState } from "react";

const bagian = [
  { menit: 5, mulai: 0, judul: "Ulang sebentar", isi: "Bacaan pertemuan lalu dibaca lagi, supaya tidak hilang." },
  { menit: 20, mulai: 5, judul: "Baca dan dibetulkan", isi: "Kamu membaca, guru menyimak, membetulkan makhraj dan panjang pendek, lalu mencontohkan." },
  { menit: 5, mulai: 25, judul: "Catatan", isi: "Satu dua hal untuk dilatih sendiri sampai sesi berikutnya." },
];

export default function SesiInteraktif() {
  const [aktif, setAktif] = useState(1);
  const b = bagian[aktif];
  return (
    <div>
      <div className="bilah flex gap-1">
        {bagian.map((x, i) => (
          <button
            key={x.judul}
            type="button"
            aria-pressed={i === aktif}
            aria-label={`${x.judul}, ${x.menit} menit`}
            onClick={() => setAktif(i)}
            style={{ flexGrow: x.menit }}
            className="h-14 min-w-14 basis-0 cursor-pointer rounded-full bg-isian text-sm tabular-nums transition-[background-color,color,translate,scale] duration-300 ease-[cubic-bezier(0.3,1.8,0.5,1)] hover:bg-batas aria-pressed:bg-tinta aria-pressed:text-kanvas"
          >
            {x.menit}&prime;
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 min-h-36">
        <div key={aktif} className="berganti">
        <p className="text-sm text-redup">Menit {b.mulai}–{b.mulai + b.menit}</p>
        <h3 className="mt-1 text-2xl">{b.judul}</h3>
        <p className="mt-2 text-tinta">{b.isi}</p>
        </div>
      </div>
      <p className="text-sm text-redup">Ketuk bagiannya. Ini contoh susunan, guru menyesuaikan dengan kemampuanmu.</p>
    </div>
  );
}

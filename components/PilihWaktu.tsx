"use client";

import Link from "next/link";
import { useState } from "react";

const waktu = [
  ["pagi", "Pagi", "sebelum berangkat"],
  ["siang", "Siang", "jam istirahat"],
  ["sore", "Sore", "sepulang kerja"],
  ["malam", "Malam", "sebelum tidur"],
] as const;

export default function PilihWaktu() {
  const [pilih, setPilih] = useState<(typeof waktu)[number] | null>(null);
  return (
    <div className="rounded-lg border border-garis bg-white p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
      <div>
        <p id="tanya-waktu" className="font-semibold text-biru">Biasanya sempat kapan?</p>
        <div role="group" aria-labelledby="tanya-waktu" className="mt-3 flex flex-wrap gap-2">
          {waktu.map((w) => (
            <button
              key={w[0]}
              type="button"
              aria-pressed={pilih?.[0] === w[0]}
              onClick={() => setPilih(w)}
              className="min-h-11 cursor-pointer rounded-lg border border-garis px-4 transition-colors hover:border-biru-muda aria-pressed:border-biru-muda aria-pressed:bg-biru-muda aria-pressed:text-white"
            >
              {w[1]}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 sm:mt-0 sm:text-right">
        <p aria-live="polite" className="text-sm text-redup">{pilih ? `Sip, ${pilih[2]}.` : "Pilih satu, nanti terisi di form."}</p>
        <Link href={pilih ? `/trial?waktu=${pilih[0]}` : "/trial"} className="tombol tombol-biru mt-2 w-full sm:w-auto">
          Lanjut daftar
        </Link>
      </div>
    </div>
  );
}

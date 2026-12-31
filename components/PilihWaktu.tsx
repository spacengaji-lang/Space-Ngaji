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
    <div className="max-w-xl">
      <p id="tanya-waktu" className="text-sm text-white/80">Biasanya sempat kapan?</p>
      <div className="mt-3 flex flex-col items-stretch gap-3 rounded-3xl bg-white p-2 text-tinta shadow-kartu sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
        <div role="group" aria-labelledby="tanya-waktu" className="grid grid-cols-4 gap-1 sm:flex">
          {waktu.map((w) => (
            <button
              key={w[0]}
              type="button"
              aria-pressed={pilih?.[0] === w[0]}
              onClick={() => setPilih(w)}
              className="min-h-11 cursor-pointer rounded-full px-2 transition-colors hover:bg-tinta/10 focus-visible:!outline-tinta aria-pressed:bg-malam aria-pressed:text-white sm:px-3.5"
            >
              {w[1]}
            </button>
          ))}
        </div>
        <Link href={pilih ? `/trial?waktu=${pilih[0]}` : "/trial"} className="tombol tombol-aksen">
          Coba Trial Gratis
        </Link>
      </div>
      <div aria-live="polite" className="mt-3 text-sm text-white/80">
        <div key={pilih?.[0] ?? "kosong"} className="berganti"><p>{pilih ? `Sip, ${pilih[2]}. Pilihanmu sudah terisi di form.` : "Pilih satu, nanti terisi di form."}</p></div>
      </div>
    </div>
  );
}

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
    <div className="mx-auto max-w-2xl">
      <p id="tanya-waktu" className="text-sm text-abu">Biasanya sempat kapan?</p>
      <div className="mt-3 flex flex-col items-stretch gap-3 rounded-3xl border border-gading/25 bg-kanvas/70 p-2 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:rounded-full">
        <div role="group" aria-labelledby="tanya-waktu" className="grid grid-cols-4 gap-1 sm:flex">
          {waktu.map((w) => (
            <button
              key={w[0]}
              type="button"
              aria-pressed={pilih?.[0] === w[0]}
              onClick={() => setPilih(w)}
              className="min-h-11 cursor-pointer rounded-full px-2 transition-colors hover:bg-gading/10 aria-pressed:bg-gading aria-pressed:text-kanvas sm:px-4"
            >
              {w[1]}
            </button>
          ))}
        </div>
        <Link href={pilih ? `/trial?waktu=${pilih[0]}` : "/trial"} className="tombol tombol-aksen">
          Coba Trial Gratis
        </Link>
      </div>
      <p aria-live="polite" className="mt-3 text-sm text-abu">{pilih ? `Sip, ${pilih[2]}. Pilihanmu sudah terisi di form.` : "Pilih satu, nanti terisi di form."}</p>
    </div>
  );
}

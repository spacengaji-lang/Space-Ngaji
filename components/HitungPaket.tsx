"use client";

import Link from "next/link";
import { useState } from "react";
import { aturanSisaSesi } from "@/data/paket";
import { formatRupiah, perSesi } from "@/lib/harga";
import { hemat, saranPaket } from "@/lib/saran";

const sering = ["Sesekali", "1× seminggu", "2× seminggu", "3× seminggu"];

export default function HitungPaket() {
  const [n, setN] = useState(2);
  const p = saranPaket(n);
  return (
    <div className="rounded-lg border border-garis bg-white p-6 sm:p-8">
      <p id="tanya-sering" className="font-semibold text-biru">Mau ngaji seberapa sering?</p>
      <div role="group" aria-labelledby="tanya-sering" className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {sering.map((label, i) => (
          <button
            key={label}
            type="button"
            aria-pressed={i === n}
            onClick={() => setN(i)}
            className="min-h-11 cursor-pointer rounded-lg border border-garis px-2 text-sm transition-colors hover:border-biru-muda aria-pressed:border-biru-muda aria-pressed:bg-biru-muda aria-pressed:text-white"
          >
            {label}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-7 border-t border-garis pt-6">
        <p className="text-redup">{p.nama}, {p.sesi} sesi{p.bulanan && " per bulan"}</p>
        <p className="mt-1 text-4xl font-semibold tabular-nums text-biru">{formatRupiah(p.harga)}</p>
        <p className="mt-1 text-sm text-redup">
          {formatRupiah(perSesi(p))} per sesi 30 menit
          {hemat(p) > 0 && <span className="font-semibold text-biru-muda"> · hemat {formatRupiah(hemat(p))} dari beli satuan</span>}
        </p>
      </div>
      <Link href="/trial" className="tombol tombol-biru mt-6 w-full">Coba Trial Gratis dulu</Link>
      {p.bulanan && <p className="mt-3 text-sm text-redup">{aturanSisaSesi}</p>}
    </div>
  );
}

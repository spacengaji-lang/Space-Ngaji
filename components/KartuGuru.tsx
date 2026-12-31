import { Clock, BookOpen } from "lucide-react";
import Link from "next/link";
import type { Guru } from "@/data/guru";

const namaFokus = { pemula: "Pemula", kelancaran: "Kelancaran" } as const;

export default function KartuGuru({ guru: g }: { guru: Guru }) {
  const inisial = g.nama.split(" ")[1]?.[0] ?? g.nama[0];
  return (
    <article className="angkat flex h-full flex-col overflow-hidden rounded-2xl border border-tinta/10 bg-kanvas">
      <div className="pola relative flex items-center gap-4 bg-malam p-6 text-white">
        <span aria-hidden className="grid size-16 shrink-0 place-items-center rounded-full border border-white/40 font-judul text-2xl">
          {inisial}
        </span>
        <div>
          <h3 className="text-xl">{g.nama}</h3>
          <p className="text-sm text-white/70">Profil contoh</p>
        </div>
      </div>
      <p className="grow px-6 pt-5 text-redup">{g.latar}</p>
      <dl className="mx-6 mt-5 divide-y divide-tinta/10 border-y border-tinta/10 text-sm">
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="flex items-center gap-2 text-redup"><BookOpen aria-hidden className="size-4" />Fokus</dt>
          <dd className="text-right font-semibold">{g.fokus.map((f) => namaFokus[f]).join(" & ")}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="flex items-center gap-2 text-redup"><Clock aria-hidden className="size-4" />Waktu</dt>
          <dd className="text-right font-semibold capitalize">{g.waktu.join(", ")}</dd>
        </div>
      </dl>
      <div className="p-6">
        <Link href="/trial" className="tombol w-full border border-tinta/25 hover:border-kobalt hover:bg-kobalt hover:text-white" aria-label={`Coba Trial Gratis, ${g.nama}`}>Coba Trial Gratis</Link>
      </div>
    </article>
  );
}

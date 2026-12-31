import Image from "next/image";
import Link from "next/link";
import type { Guru } from "@/data/guru";

const namaFokus = { pemula: "Pemula", kelancaran: "Kelancaran" } as const;

export default function KartuGuru({ guru: g }: { guru: Guru }) {
  const inisial = g.nama.split(" ")[1]?.[0] ?? g.nama[0];
  return (
    <article className="kartu flex flex-col">
      <div className="relative h-28">
        <Image src={`/foto/${g.gender === "ustadz" ? "mushaf-sajadah" : "mushaf-tasbih"}.jpg`} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
      </div>
      <div className="flex grow flex-col px-6 pb-5">
        <span aria-hidden className="relative -mt-12 grid size-24 place-items-center rounded-full border-4 border-white bg-mint font-serif text-4xl text-hijau shadow-kartu">
          {inisial}
        </span>
        <h3 className="mt-4 text-xl">{g.nama} <span className="font-sans text-sm text-redup">(contoh)</span></h3>
        <p className="mt-2 grow text-sm text-redup">{g.latar}</p>
      </div>
      <dl className="grid grid-cols-2 divide-x divide-garis border-y border-garis text-center">
        <div className="flex flex-col-reverse px-2 py-3"><dt className="text-xs text-redup">Fokus</dt><dd className="text-sm font-bold">{g.fokus.map((f) => namaFokus[f]).join(" & ")}</dd></div>
        <div className="flex flex-col-reverse px-2 py-3"><dt className="text-xs text-redup">Waktu</dt><dd className="text-sm font-bold capitalize">{g.waktu.join(", ")}</dd></div>
      </dl>
      <div className="p-4">
        <Link href="/trial" className="tombol tombol-hijau min-h-11 w-full text-sm" aria-label={`Coba Trial Gratis, ${g.nama}`}>Coba Trial Gratis</Link>
      </div>
    </article>
  );
}

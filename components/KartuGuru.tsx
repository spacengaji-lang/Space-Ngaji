import Link from "next/link";
import type { Guru } from "@/data/guru";

const namaFokus = { pemula: "pemula", kelancaran: "kelancaran bacaan" } as const;

export default function KartuGuru({ guru: g }: { guru: Guru }) {
  return (
    <article className="flex flex-col border-t-2 border-biru pt-4">
      <h3 className="text-xl text-biru">{g.nama} <span className="text-sm text-redup">(contoh)</span></h3>
      <p className="mt-2 grow text-[15px]">{g.latar}</p>
      <p className="mt-3 text-sm text-redup">Mengajar {g.waktu.join(", ")} · {g.fokus.map((f) => namaFokus[f]).join(" dan ")}</p>
      <Link href="/trial" className="tautan mt-2 inline-flex min-h-11 items-center self-start text-[15px]" aria-label={`Coba Trial Gratis, ${g.nama}`}>
        Coba Trial Gratis
      </Link>
    </article>
  );
}

import type { Guru } from "@/data/guru";

const namaFokus = { pemula: "pemula", kelancaran: "kelancaran bacaan" } as const;

export default function KartuGuru({ guru: g }: { guru: Guru }) {
  const inisial = g.nama.split(" ")[1]?.[0] ?? g.nama[0];
  return (
    <article className="flex gap-4 border-t border-garis py-5">
      <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-krem-tua text-lg font-bold text-hijau">
        {inisial}
      </span>
      <div>
        <h3 className="font-bold">{g.nama} <span className="font-normal text-redup">(contoh)</span></h3>
        <p className="mt-1 text-sm text-redup">{g.latar}</p>
        <dl className="mt-2 text-sm">
          <div className="flex gap-1.5"><dt className="font-semibold">Fokus:</dt><dd>{g.fokus.map((f) => namaFokus[f]).join(", ")}</dd></div>
          <div className="flex gap-1.5"><dt className="font-semibold">Waktu:</dt><dd>{g.waktu.join(", ")}</dd></div>
        </dl>
      </div>
    </article>
  );
}

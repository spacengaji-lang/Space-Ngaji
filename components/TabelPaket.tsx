import Link from "next/link";
import { paket } from "@/data/paket";
import { formatRupiah, perSesi } from "@/lib/harga";

const keterangan: Record<number, string> = {
  1: "Satu kali sesi, tanpa paket",
  4: "Sekitar seminggu sekali",
  8: "Sekitar dua kali seminggu",
  12: "Sekitar tiga kali seminggu",
};

export default function TabelPaket({ denganTombol = false }: { denganTombol?: boolean }) {
  return (
    <ul className="border-t-2 border-tinta">
      {paket.map((p) => (
        <li key={p.id} className="grid grid-cols-[1fr_auto] items-baseline gap-x-4 border-b border-garis py-4 sm:grid-cols-[1.4fr_1fr_8rem]">
          <div>
            <p className="text-lg font-bold">
              {p.sesi} sesi{p.bulanan && <span className="font-normal text-redup"> per bulan</span>}
            </p>
            <p className="text-sm text-redup">{keterangan[p.sesi]}</p>
          </div>
          <p className="order-last col-span-2 text-sm tabular-nums text-redup sm:order-none sm:col-span-1">
            {formatRupiah(perSesi(p))} per sesi
          </p>
          <p className="text-right text-xl font-extrabold tabular-nums">{formatRupiah(p.harga)}</p>
          {denganTombol && (
            <Link
              href="/trial"
              aria-label={`Coba Trial Gratis: ${p.sesi} sesi${p.bulanan ? " per bulan" : ""}`}
              className="tautan order-last col-span-full mt-1 inline-flex min-h-11 items-center justify-self-start"
            >
              Coba Trial Gratis
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}

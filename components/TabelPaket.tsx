import { Check } from "lucide-react";
import Link from "next/link";
import { paket } from "@/data/paket";
import { formatRupiah, perSesi } from "@/lib/harga";
import { hemat } from "@/lib/saran";

const keterangan: Record<number, string> = {
  1: "Satu kali sesi, tanpa paket",
  4: "Sekitar seminggu sekali",
  8: "Sekitar dua kali seminggu",
  12: "Sekitar tiga kali seminggu",
};

export default function TabelPaket({ denganTombol = false }: { denganTombol?: boolean }) {
  return (
    <ul className="berurutan grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {paket.map((p) => {
        const utama = p.sesi === 8;
        const isi = [
          "Privat 1:1, 30 menit per sesi",
          "Ustadz atau ustadzah sesuai kamu",
          p.sesi > 1 ? "Sisa sesi pindah ke bulan depan" : "Bayar satu sesi saja",
        ];
        return (
          <li key={p.id} className="flex">
            <div className={`angkat flex w-full flex-col rounded-2xl border p-7 ${utama ? "latar-gelap border-malam bg-malam text-white shadow-kartu" : "border-tinta/10 bg-kanvas"}`}>
              <div className="flex min-h-7 items-center justify-between gap-2">
                <p className="font-judul text-xl">{p.nama}</p>
                {utama && <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-malam">Disarankan</span>}
              </div>
              <p className={`text-sm ${utama ? "text-white/75" : "text-redup"}`}>{p.sesi} sesi · {keterangan[p.sesi]}</p>
              <p className="mt-6 font-judul text-[2.25rem] tabular-nums">{formatRupiah(p.harga)}</p>
              <p className={`text-sm tabular-nums ${utama ? "text-white/75" : "text-redup"}`}>{formatRupiah(perSesi(p))} per sesi</p>
              <p className="mt-2 min-h-6 text-sm font-semibold">{hemat(p) > 0 && `Hemat ${formatRupiah(hemat(p))}`}</p>
              <ul className={`mt-5 grow space-y-3 border-t pt-5 text-sm ${utama ? "border-white/15" : "border-tinta/10"}`}>
                {isi.map((x) => (
                  <li key={x} className="flex gap-2.5">
                    <Check aria-hidden className={`size-5 shrink-0 ${utama ? "text-white" : "text-kobalt"}`} />
                    {x}
                  </li>
                ))}
              </ul>
              {denganTombol && (
                <Link
                  href="/trial"
                  aria-label={`Coba Trial Gratis: ${p.nama} ${p.sesi} sesi`}
                  className={`tombol mt-7 ${utama ? "bg-white text-malam hover:bg-isian" : "border border-tinta/25 hover:border-kobalt hover:bg-kobalt hover:text-white"}`}
                >
                  Coba Trial Gratis
                </Link>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

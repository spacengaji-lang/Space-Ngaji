import type { Metadata } from "next";
import Link from "next/link";
import Gelombang from "@/components/Gelombang";
import KepalaHalaman from "@/components/KepalaHalaman";
import TabelPaket from "@/components/TabelPaket";
import { aturanSisaSesi } from "@/data/paket";

export const metadata: Metadata = { title: "Harga" };

export default function Harga() {
  return (
    <>
      <KepalaHalaman label="Biaya" judul="Harga">Semua paket berisi sesi privat 1:1 selama 30 menit per sesi.</KepalaHalaman>
      <div className="bagian bg-putih pt-8!">
        <Gelombang className="text-white" />
        <div className="wadah max-w-3xl">
          <div className="kartu px-6 py-4 sm:px-8"><TabelPaket denganTombol /></div>
          <p className="mt-6 text-sm text-redup">{aturanSisaSesi} Lewat dari itu, sisa sesi hangus. Aturan ini berlaku untuk paket bulanan.</p>
          <p className="mt-8">Belum yakin? Coba dulu satu sesi tanpa biaya.</p>
          <Link href="/trial" className="tombol tombol-biru mt-3 w-full sm:w-auto">Coba Trial Gratis</Link>
        </div>
      </div>
    </>
  );
}

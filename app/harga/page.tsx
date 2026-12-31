import type { Metadata } from "next";
import Link from "next/link";
import TabelPaket from "@/components/TabelPaket";
import { aturanSisaSesi } from "@/data/paket";

export const metadata: Metadata = { title: "Harga" };

export default function Harga() {
  return (
    <div className="wadah py-10 sm:py-16">
      <h1 className="judul-halaman">Harga</h1>
      <p className="mt-4 max-w-xl text-redup">Semua paket berisi sesi privat 1:1 selama 30 menit per sesi.</p>
      <div className="mt-10 max-w-3xl">
        <TabelPaket denganTombol />
        <p className="mt-4 text-sm text-redup">
          {aturanSisaSesi} Lewat dari itu, sisa sesi hangus. Aturan ini berlaku untuk paket bulanan.
        </p>
        <p className="mt-8">Belum yakin? Coba dulu satu sesi tanpa biaya.</p>
        <Link href="/trial" className="tombol mt-3 w-full sm:w-auto">Coba Trial Gratis</Link>
      </div>
    </div>
  );
}

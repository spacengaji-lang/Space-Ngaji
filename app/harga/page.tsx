import type { Metadata } from "next";
import Link from "next/link";
import DaftarFaq from "@/components/DaftarFaq";
import KepalaHalaman from "@/components/KepalaHalaman";
import TabelPaket from "@/components/TabelPaket";
import { aturanSisaSesi } from "@/data/paket";

export const metadata: Metadata = { title: "Harga" };

export default function Harga() {
  return (
    <>
      <KepalaHalaman judul="Harga" foto="mushaf-kisi">Semua paket berisi sesi privat 1:1 selama 30 menit per sesi.</KepalaHalaman>
      <div className="latar-gelap bg-malam pb-16 text-white">
        <div className="wadah relative -mt-12">
          <TabelPaket denganTombol />
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-white/70">{aturanSisaSesi} Lewat dari itu, sisa sesi hangus. Aturan ini berlaku untuk paket bulanan.</p>
        </div>
      </div>
      <section className="wadah bagian muncul grid gap-10 md:grid-cols-[2fr_3fr] md:gap-14">
        <div>
          <h2 className="judul-bagian">Sering ditanyakan</h2>
          <p className="mt-3 text-redup">Belum yakin? Coba dulu satu sesi tanpa biaya.</p>
          <Link href="/trial" className="tombol tombol-aksen mt-6">Daftar Trial Gratis</Link>
        </div>
        <DaftarFaq />
      </section>
    </>
  );
}

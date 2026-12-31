import type { Metadata } from "next";
import FormTrial from "@/components/FormTrial";
import KepalaHalaman from "@/components/KepalaHalaman";

export const metadata: Metadata = { title: "Daftar Trial Gratis" };

export default function Trial() {
  return (
    <>
      <KepalaHalaman judul="Daftar Trial Gratis">
        Satu sesi privat 30 menit tanpa biaya. Isi data di bawah, admin yang akan menghubungi kamu.
      </KepalaHalaman>
      <div className="bagian bg-putih">
        <div className="wadah max-w-2xl"><div className="kartu p-6 sm:p-9"><FormTrial /></div></div>
      </div>
    </>
  );
}

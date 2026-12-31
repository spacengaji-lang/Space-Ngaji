import type { Metadata } from "next";
import FormTrial from "@/components/FormTrial";
import Gelombang from "@/components/Gelombang";
import KepalaHalaman from "@/components/KepalaHalaman";

export const metadata: Metadata = { title: "Daftar Trial Gratis" };

export default function Trial() {
  return (
    <>
      <KepalaHalaman label="Coba dulu 30 menit" judul="Daftar Trial Gratis">
        Satu sesi privat 30 menit tanpa biaya. Isi data di bawah, admin yang akan menghubungi kamu.
      </KepalaHalaman>
      <div className="bagian bg-putih pt-8!">
        <Gelombang className="text-white" />
        <div className="wadah max-w-2xl"><div className="kartu p-6 sm:p-9"><FormTrial /></div></div>
      </div>
    </>
  );
}

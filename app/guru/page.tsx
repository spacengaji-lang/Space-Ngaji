import type { Metadata } from "next";
import DaftarGuru from "@/components/DaftarGuru";

export const metadata: Metadata = { title: "Profil Guru" };

export default function ProfilGuru() {
  return (
    <div className="wadah py-10 sm:py-16">
      <h1 className="judul-halaman">Profil Guru</h1>
      <p className="mt-4 max-w-xl text-redup">
        Murid laki-laki belajar dengan ustadz, murid perempuan dengan ustadzah. Data guru masih contoh.
      </p>
      <div className="mt-8"><DaftarGuru /></div>
    </div>
  );
}

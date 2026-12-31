import type { Metadata } from "next";
import DaftarGuru from "@/components/DaftarGuru";
import Gelombang from "@/components/Gelombang";
import KepalaHalaman from "@/components/KepalaHalaman";

export const metadata: Metadata = { title: "Profil Guru" };

export default function ProfilGuru() {
  return (
    <>
      <KepalaHalaman label="Pengajar" judul="Profil Guru">
        Murid laki-laki belajar dengan ustadz, murid perempuan dengan ustadzah. Data guru masih contoh.
      </KepalaHalaman>
      <div className="bagian bg-krem pt-8!">
        <Gelombang className="text-krem" />
        <div className="wadah"><DaftarGuru /></div>
      </div>
    </>
  );
}

import type { Metadata } from "next";
import DaftarGuru from "@/components/DaftarGuru";
import KepalaHalaman from "@/components/KepalaHalaman";

export const metadata: Metadata = { title: "Profil Guru" };

export default function ProfilGuru() {
  return (
    <>
      <KepalaHalaman judul="Profil Guru" foto="belajar-teras">
        Murid laki-laki belajar dengan ustadz, murid perempuan dengan ustadzah. Data guru masih contoh.
      </KepalaHalaman>
      <div className="bagian">
        <div className="wadah"><DaftarGuru /></div>
      </div>
    </>
  );
}

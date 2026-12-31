import Link from "next/link";
import KepalaHalaman from "@/components/KepalaHalaman";

export default function TidakAda() {
  return (
    <>
      <KepalaHalaman judul="Halaman tidak ada" foto="mushaf-rak">Alamatnya mungkin salah ketik.</KepalaHalaman>
      <div className="wadah bagian text-center">
        <Link href="/" className="tombol tombol-aksen">Kembali ke beranda</Link>
      </div>
    </>
  );
}

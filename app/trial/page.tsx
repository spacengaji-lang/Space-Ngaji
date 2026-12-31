import type { Metadata } from "next";
import FormTrial from "@/components/FormTrial";
import KepalaHalaman from "@/components/KepalaHalaman";

export const metadata: Metadata = { title: "Daftar Trial Gratis" };

export default function Trial() {
  return (
    <>
      <KepalaHalaman judul="Daftar Trial Gratis" foto="baca-mushaf">
        Satu sesi privat 30 menit tanpa biaya. Isi data di bawah, admin yang akan menghubungi kamu.
      </KepalaHalaman>
      <div className="wadah masuk relative -mt-16 max-w-2xl pb-18">
        <div className="rounded-2xl border border-tinta/10 bg-kanvas p-6 shadow-kartu sm:p-9"><FormTrial /></div>
      </div>
    </>
  );
}

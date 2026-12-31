import type { Metadata } from "next";
import FormTrial from "@/components/FormTrial";

export const metadata: Metadata = { title: "Daftar Trial Gratis" };

export default function Trial() {
  return (
    <div className="wadah grid gap-10 py-10 sm:py-16 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
      <div>
        <h1 className="judul-halaman">Daftar Trial Gratis</h1>
        <p className="mt-4 text-redup">Satu sesi privat 30 menit tanpa biaya. Isi data di bawah, admin yang akan menghubungi kamu.</p>
      </div>
      <FormTrial />
    </div>
  );
}

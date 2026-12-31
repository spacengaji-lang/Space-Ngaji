import type { Metadata } from "next";
import Image from "next/image";
import FormTrial from "@/components/FormTrial";

export const metadata: Metadata = { title: "Daftar Trial Gratis" };

export default function Trial() {
  return (
    <div className="wadah grid gap-10 py-10 sm:py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <div>
        <h1 className="text-4xl text-biru">Daftar Trial Gratis</h1>
        <p className="mt-3 text-redup">Satu sesi privat 30 menit tanpa biaya. Isi data di samping atau di bawah ini, admin yang akan menghubungi kamu.</p>
        <div className="relative mt-8 hidden aspect-4/5 overflow-hidden rounded-lg lg:block">
          <Image src="/foto/perempuan.jpg" alt="" fill sizes="460px" className="object-cover" />
        </div>
      </div>
      <FormTrial />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import DaftarFaq from "@/components/DaftarFaq";
import KartuGuru from "@/components/KartuGuru";
import TabelPaket from "@/components/TabelPaket";
import { guru } from "@/data/guru";
import { aturanSisaSesi } from "@/data/paket";

const keadaan = [
  { judul: "Pulang kerja sudah capek", isi: "Setengah jam saja. Bisa pagi sebelum berangkat, jam istirahat, atau malam." },
  { judul: "Terakhir ngaji waktu SD", isi: "Mulai lagi dari huruf hijaiyah juga boleh. Kelasnya cuma kamu dan guru." },
  { judul: "Bisa baca, tapi masih tersendat", isi: "Fokus ke panjang pendek, makhraj, dan bagian yang sering bikin ragu." },
];

const susunanSesi = [
  { menit: 5, isi: "Mengulang bacaan pertemuan lalu" },
  { menit: 20, isi: "Kamu membaca, guru menyimak dan membetulkan" },
  { menit: 5, isi: "Catatan untuk dilatih sampai sesi berikutnya" },
];

const langkah = [
  "Isi form Trial Gratis: nama, nomor WhatsApp, dan waktu yang cocok.",
  "Admin menghubungi lewat WhatsApp untuk menyepakati jadwal.",
  "Ikuti sesi 30 menit. Kalau cocok, baru pilih paket.",
];

export default function Beranda() {
  return (
    <>
      <section className="grid lg:min-h-[36rem] lg:grid-cols-2">
        <div className="relative aspect-4/3 lg:order-last lg:aspect-auto">
          <Image src="/foto/hero.jpg" alt="Seorang perempuan berkerudung tersenyum sambil memegang buku" fill preload sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="self-center px-5 py-12 lg:pr-14 lg:pl-[max(1.25rem,calc(50vw-538px))]">
          <h1 className="text-[2.25rem] text-biru sm:text-5xl">Belajar ngaji lagi, 30&nbsp;menit sekali duduk.</h1>
          <p className="mt-5 max-w-md text-lg text-redup">Kelas online satu guru satu murid untuk dewasa. Buat yang mulai dari nol maupun yang mau melancarkan.</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
            <Link href="/trial" className="tombol tombol-biru">Coba Trial Gratis</Link>
            <Link href="/harga" className="tautan text-center">Lihat harga</Link>
          </div>
        </div>
      </section>

      <section id="untuk-siapa" className="wadah scroll-mt-20 py-20">
        <h2 className="judul-bagian max-w-md">Mungkin ini yang bikin kamu menunda</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="relative aspect-4/3 overflow-hidden rounded-lg">
            <Image src="/foto/sibuk.jpg" alt="Seorang pria bekerja di depan laptop" fill sizes="(min-width: 1024px) 580px, 100vw" className="object-cover" />
          </div>
          <dl className="self-center">
            {keadaan.map((k) => (
              <div key={k.judul} className="border-t border-garis py-5 first:border-t-0 first:pt-0">
                <dt className="text-xl font-semibold">{k.judul}</dt>
                <dd className="mt-1 text-redup">{k.isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="latar-gelap bg-biru text-white">
        <div className="grid lg:grid-cols-2">
          <div className="px-5 py-16 lg:py-20 lg:pr-14 lg:pl-[max(1.25rem,calc(50vw-538px))]">
            <h2 className="text-3xl sm:text-4xl">Isi 30 menitnya</h2>
            <ol className="mt-8">
              {susunanSesi.map((s) => (
                <li key={s.isi} className="grid grid-cols-[5rem_1fr] items-baseline border-t border-white/20 py-5">
                  <span className="text-3xl tabular-nums text-terang">{s.menit}&prime;</span>
                  <span>{s.isi}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm text-terang">Contoh susunan. Guru menyesuaikan dengan kemampuanmu.</p>
          </div>
          <div className="relative min-h-80">
            <Image src="/foto/berdua.jpg" alt="Dua perempuan membaca Al-Qur'an di masjid" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section id="cara" className="wadah scroll-mt-20 py-20">
        <h2 className="judul-bagian">Cara mulai</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {langkah.map((isi, i) => (
            <li key={isi} className="border-t border-garis pt-4">
              <span className="block text-5xl text-biru-muda">{i + 1}</span>
              <p className="mt-3">{isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-es py-20">
        <div className="wadah grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <h2 className="judul-bagian">Harga</h2>
            <p className="mt-4 text-redup">{aturanSisaSesi}</p>
            <Link href="/harga" className="tautan mt-3 inline-flex min-h-11 items-center">Rincian harga</Link>
          </div>
          <TabelPaket />
        </div>
      </section>

      <section className="wadah py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="judul-bagian">Guru</h2>
          <Link href="/guru" className="tautan inline-flex min-h-11 items-center">Semua guru</Link>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {guru.slice(0, 3).map((g) => <KartuGuru key={g.id} guru={g} />)}
        </div>
      </section>

      <section id="faq" className="wadah grid scroll-mt-20 gap-8 border-t border-garis py-20 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="judul-bagian">Sering ditanyakan</h2>
        <DaftarFaq />
      </section>

      <section className="wadah">
        <div className="latar-gelap grid overflow-hidden rounded-lg bg-biru text-white md:grid-cols-[1.4fr_1fr]">
          <div className="p-8 sm:p-12">
            <h2 className="text-3xl">Coba satu sesi dulu</h2>
            <p className="mt-3 max-w-md text-langit">Gratis, 30 menit. Lanjut atau tidak, kamu yang tentukan.</p>
            <Link href="/trial" className="tombol tombol-terang mt-7">Daftar Trial Gratis</Link>
          </div>
          <div className="relative min-h-64">
            <Image src="/foto/pria-mushaf.jpg" alt="Seorang pria berpeci tersenyum sambil memegang mushaf" fill sizes="(min-width: 768px) 440px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
    </>
  );
}

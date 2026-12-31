import Image from "next/image";
import Link from "next/link";
import DaftarFaq from "@/components/DaftarFaq";
import HitungPaket from "@/components/HitungPaket";
import KartuGuru from "@/components/KartuGuru";
import PilihMulai from "@/components/PilihMulai";
import PilihWaktu from "@/components/PilihWaktu";
import SesiInteraktif from "@/components/SesiInteraktif";
import { guru } from "@/data/guru";

const alasan = [
  { judul: "Bacaanmu disimak penuh", isi: "Tidak bergiliran dengan murid lain. Tiga puluh menit itu seluruhnya giliranmu." },
  { judul: "Tempo mengikuti kamu", isi: "Mau mengulang satu halaman tiga kali, silakan. Sudah lancar, lanjut." },
  { judul: "Tidak perlu sungkan", isi: "Hanya ada kamu dan guru. Murid laki-laki dengan ustadz, perempuan dengan ustadzah." },
];

const langkah = [
  { foto: "buka-ponsel", posisi: "", judul: "Daftar Trial Gratis", isi: "Isi nama, nomor WhatsApp, dan waktu yang cocok." },
  { foto: "admin-laptop", posisi: "object-[50%_65%]", judul: "Admin menghubungi", isi: "Jadwal disepakati bersama, lalu guru disiapkan." },
  { foto: "mushaf-sajadah", posisi: "", judul: "Mulai ngaji", isi: "Ikuti sesi 30 menit. Kalau cocok, pilih paketnya." },
];

export default function Beranda() {
  return (
    <>
      <section className="latar-gelap relative overflow-hidden bg-biru text-white">
        <div className="relative h-72 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[55%]">
          <Image src="/foto/hero.jpg" alt="Seorang perempuan menyapa gurunya lewat panggilan video" fill preload sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[35%_center]" />
        </div>
        <div className="wadah relative">
          <div className="py-12 lg:w-[45%] lg:py-28 lg:pr-10">
            <h1 className="text-[2.25rem] sm:text-5xl">Belajar ngaji lagi, cukup 30&nbsp;menit.</h1>
            <p className="mt-5 text-lg text-langit">Kelas online satu guru satu murid untuk dewasa, dari nol atau untuk melancarkan.</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Link href="/trial" className="tombol tombol-terang">Coba Trial Gratis</Link>
              <Link href="#harga" className="text-center font-semibold underline underline-offset-4">Hitung biayanya</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="wadah relative -mt-6">
        <PilihWaktu />
      </div>

      <section id="untuk-siapa" className="wadah scroll-mt-24 py-20">
        <h2 className="judul-bagian mb-6">Kamu yang mana?</h2>
        <PilihMulai />
      </section>

      <section className="latar-gelap grid bg-biru text-white md:grid-cols-2">
        <div className="px-5 py-16 md:py-20 md:pr-12 md:pl-[max(1.25rem,calc(50vw-538px))]">
          <h2 className="mb-8 text-3xl sm:text-4xl">30 menit itu isinya apa?</h2>
          <SesiInteraktif />
        </div>
        <div className="relative min-h-80">
          <Image src="/foto/baca-pria.jpg" alt="Seorang pria membaca mushaf" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="wadah grid items-center gap-10 py-20 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-4/5 overflow-hidden rounded-lg">
          <Image src="/foto/belajar-kafe.jpg" alt="Seorang perempuan berkerudung duduk di meja kafe" fill sizes="(min-width: 768px) 520px, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className="judul-bagian">Kenapa satu guru satu murid?</h2>
          <dl className="mt-6">
            {alasan.map((a) => (
              <div key={a.judul} className="border-t border-garis py-5">
                <dt className="text-xl font-semibold">{a.judul}</dt>
                <dd className="mt-1 text-redup">{a.isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="cara" className="scroll-mt-16 bg-es py-20">
        <div className="wadah">
          <h2 className="judul-bagian">Cara mulai</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {langkah.map((l, i) => (
              <li key={l.judul}>
                <div className="relative aspect-4/3 overflow-hidden rounded-lg"><Image src={`/foto/${l.foto}.jpg`} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className={`object-cover ${l.posisi}`} /></div>
                <h3 className="mt-4 text-xl text-biru">{i + 1}. {l.judul}</h3>
                <p className="mt-1 text-redup">{l.isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="harga" className="wadah grid scroll-mt-20 items-start gap-10 py-20 md:grid-cols-[1fr_1.2fr] md:gap-14">
        <div>
          <h2 className="judul-bagian">Berapa biayanya?</h2>
          <p className="mt-3 text-redup">Pilih seberapa sering, harganya langsung kelihatan.</p>
          <Link href="/harga" className="tautan mt-2 inline-flex min-h-11 items-center">Lihat semua paket</Link>
          <div className="relative mt-6 hidden aspect-4/3 overflow-hidden rounded-lg md:block">
            <Image src="/foto/mushaf-kisi.jpg" alt="Sepasang tangan memegang mushaf" fill sizes="440px" className="object-cover" />
          </div>
        </div>
        <HitungPaket />
      </section>

      <section className="wadah border-t border-garis py-20">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="judul-bagian">Guru ngaji kami</h2>
          <Link href="/guru" className="tautan inline-flex min-h-11 items-center">Semua guru</Link>
        </div>
        <p className="mt-2 text-redup">Profil di bawah masih contoh.</p>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {guru.slice(0, 3).map((g) => <KartuGuru key={g.id} guru={g} />)}
        </div>
      </section>

      <section className="latar-gelap bg-biru text-white">
        <div className="grid md:grid-cols-2">
          <div className="self-center px-5 py-14 md:pr-12 md:pl-[max(1.25rem,calc(50vw-538px))]">
            <h2 className="text-3xl sm:text-4xl">Coba dulu 30 menit</h2>
            <p className="mt-3 max-w-md text-langit">Tanpa biaya. Lanjut atau tidak, kamu yang tentukan.</p>
            <Link href="/trial" className="tombol tombol-terang mt-7">Daftar Trial Gratis</Link>
          </div>
          <div className="relative order-first h-96 md:order-last md:h-[30rem]">
            <Image src="/foto/pria-peci.jpg" alt="Seorang pria berpeci tersenyum" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
          </div>
        </div>
      </section>

      <section id="faq" className="wadah grid scroll-mt-20 gap-10 py-20 md:grid-cols-[2fr_3fr] md:gap-14">
        <div>
          <h2 className="judul-bagian">Sering ditanyakan</h2>
          <div className="relative mt-6 hidden aspect-4/3 overflow-hidden rounded-lg md:block">
            <Image src="/foto/mushaf-rak.jpg" alt="" fill sizes="430px" className="object-cover" />
          </div>
        </div>
        <DaftarFaq />
      </section>
    </>
  );
}

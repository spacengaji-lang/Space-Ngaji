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
      <section className="latar-gelap relative -mt-[70px] flex min-h-[min(100svh,48rem)] items-end overflow-hidden bg-malam pt-[70px] text-white lg:items-center">
        <Image src="/foto/hero.jpg" alt="Seorang perempuan menyapa gurunya lewat panggilan video" fill preload sizes="100vw" className="dekat-pelan object-cover object-[68%_30%]" />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-malam via-malam/70 to-malam/30 lg:bg-linear-to-r lg:from-malam/95 lg:via-malam/70 lg:to-malam/5" />
        <div className="wadah masuk relative py-12">
          <h1 className="max-w-2xl text-[2.625rem] font-[530] sm:text-[4rem]">Belajar ngaji lagi, cukup 30&nbsp;menit.</h1>
          <p className="mt-5 max-w-lg text-lg text-white/85">Kelas online satu guru satu murid untuk dewasa, dari nol atau untuk melancarkan.</p>
          <div className="mt-9"><PilihWaktu /></div>
          <Link href="#harga" className="mt-2 inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2">Hitung biayanya</Link>
        </div>
      </section>

      <section id="untuk-siapa" className="wadah bagian muncul scroll-mt-16">
        <h2 className="judul-bagian mb-6">Kamu yang mana?</h2>
        <PilihMulai />
      </section>

      <section className="wadah bagian muncul grid gap-4 md:grid-cols-2">
        <div className="kartu angkat-kartu p-6 sm:p-8">
          <h2 className="mb-8 text-[2rem]">30 menit itu isinya apa?</h2>
          <SesiInteraktif />
        </div>
        <div className="kartu angkat-kartu relative min-h-80">
          <Image src="/foto/baca-pria.jpg" alt="Seorang pria membaca mushaf" fill sizes="(min-width: 768px) 600px, 100vw" className="dekat-pelan object-cover" />
        </div>
      </section>

      <section className="wadah bagian muncul grid items-center gap-10 md:grid-cols-2 md:gap-14">
        <div className="relative aspect-4/5 overflow-hidden rounded-xl">
          <Image src="/foto/belajar-kafe.jpg" alt="Seorang perempuan berkerudung duduk di meja kafe" fill sizes="(min-width: 768px) 520px, 100vw" className="dekat-pelan object-cover" />
        </div>
        <div>
          <h2 className="judul-bagian">Kenapa satu guru satu murid?</h2>
          <dl className="berurutan mt-6">
            {alasan.map((a) => (
              <div key={a.judul} className="border-t border-tinta/10 py-5">
                <dt className="text-xl font-semibold">{a.judul}</dt>
                <dd className="mt-1 text-redup">{a.isi}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="cara" className="bagian muncul scroll-mt-16">
        <div className="wadah">
          <h2 className="judul-bagian">Cara mulai</h2>
          <ol className="berurutan mt-8 grid gap-4 md:grid-cols-3">
            {langkah.map((l, i) => (
              <li key={l.judul} className="kartu angkat-kartu">
                <div className="relative aspect-4/3 overflow-hidden"><Image src={`/foto/${l.foto}.jpg`} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className={`dekat-pelan object-cover ${l.posisi}`} /></div>
                <h3 className="px-8 pt-6 text-xl">{i + 1}. {l.judul}</h3>
                <p className="px-8 pb-8 pt-2 text-redup">{l.isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="harga" className="wadah bagian muncul grid scroll-mt-16 items-start gap-10 md:grid-cols-[1fr_1.2fr] md:gap-14">
        <div>
          <h2 className="judul-bagian">Berapa biayanya?</h2>
          <p className="mt-3 text-redup">Pilih seberapa sering, harganya langsung kelihatan.</p>
          <Link href="/harga" className="tautan mt-2 inline-flex min-h-11 items-center">Lihat semua paket</Link>
          <div className="relative mt-6 hidden aspect-4/3 overflow-hidden rounded-xl md:block">
            <Image src="/foto/mushaf-kisi.jpg" alt="Sepasang tangan memegang mushaf" fill sizes="440px" className="dekat-pelan object-cover" />
          </div>
        </div>
        <HitungPaket />
      </section>

      <section className="wadah bagian muncul">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="judul-bagian">Guru ngaji kami</h2>
          <Link href="/guru" className="tautan inline-flex min-h-11 items-center">Semua guru</Link>
        </div>
        <p className="mt-2 text-redup">Profil di bawah masih contoh.</p>
        <div className="berurutan mt-8 grid gap-4 md:grid-cols-3">
          {guru.slice(0, 3).map((g) => <div key={g.id}><KartuGuru guru={g} /></div>)}
        </div>
      </section>

      <section className="wadah bagian muncul">
        <div className="kartu grid md:grid-cols-2">
          <div className="self-center p-8 md:p-14">
            <h2 className="judul-bagian">Coba dulu 30 menit</h2>
            <p className="mt-3 max-w-md text-redup">Tanpa biaya. Lanjut atau tidak, kamu yang tentukan.</p>
            <Link href="/trial" className="tombol tombol-aksen mt-8">Daftar Trial Gratis</Link>
          </div>
          <div className="relative order-first h-96 overflow-hidden md:order-last md:h-[30rem]">
            <Image src="/foto/pria-peci.jpg" alt="Seorang pria berpeci tersenyum" fill sizes="(min-width: 768px) 600px, 100vw" className="dekat-pelan object-cover object-[50%_20%]" />
          </div>
        </div>
      </section>

      <section id="faq" className="wadah bagian muncul grid scroll-mt-16 gap-10 md:grid-cols-[2fr_3fr] md:gap-14">
        <div>
          <h2 className="judul-bagian">Sering ditanyakan</h2>
          <div className="relative mt-6 hidden aspect-4/3 overflow-hidden rounded-xl md:block">
            <Image src="/foto/mushaf-rak.jpg" alt="" fill sizes="430px" className="dekat-pelan object-cover" />
          </div>
        </div>
        <DaftarFaq />
      </section>
    </>
  );
}

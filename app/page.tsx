import { CalendarClock, Gift, Headphones, Heart, RefreshCw, Timer, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import DaftarFaq from "@/components/DaftarFaq";
import Gelombang from "@/components/Gelombang";
import KartuGuru from "@/components/KartuGuru";
import { guru } from "@/data/guru";
import { linkWa } from "@/data/kontak";
import { aturanSisaSesi, paket } from "@/data/paket";
import { formatRupiah, perSesi } from "@/lib/harga";

const keunggulan = [
  { Ikon: Users, judul: "Privat 1:1", isi: "satu guru satu murid" },
  { Ikon: Timer, judul: "Sesi 30 menit", isi: "muat di hari yang padat" },
  { Ikon: CalendarClock, judul: "Sisa sesi aman", isi: "berlaku 1 bulan tambahan" },
  { Ikon: Gift, judul: "Trial Gratis", isi: "coba dulu, baru pilih paket" },
];

const alasan = [
  { Ikon: Headphones, judul: "Bacaanmu disimak penuh", isi: "Tidak bergiliran dengan murid lain. Tiga puluh menit itu seluruhnya giliranmu." },
  { Ikon: RefreshCw, judul: "Tempo mengikuti kamu", isi: "Mau mengulang satu halaman tiga kali, silakan. Sudah lancar, lanjut." },
  { Ikon: Heart, judul: "Tidak perlu sungkan", isi: "Hanya ada kamu dan guru. Salah di huruf yang sama berkali-kali tidak apa-apa." },
];

const untukSiapa = [
  { foto: "belajar-teras", judul: "Dewasa yang sibuk", isi: "Kerja atau kuliah seharian. Belajar pagi, siang, sore, atau malam, setengah jam saja." },
  { foto: "mushaf-rehal", judul: "Pemula", isi: "Belum kenal semua huruf hijaiyah, atau pernah belajar waktu kecil lalu lupa." },
  { foto: "baca-mushaf", judul: "Mau lancarin", isi: "Sudah bisa membaca, tapi masih tersendat atau ragu di tajwid dan makhraj." },
];

const langkah = [
  { foto: "buka-ponsel", judul: "Daftar Trial Gratis", isi: "Isi nama, nomor WhatsApp, dan waktu yang cocok." },
  { foto: "admin-laptop", posisi: "object-[50%_65%]", judul: "Admin menghubungi", isi: "Jadwal disepakati bersama, lalu guru disiapkan." },
  { foto: "mushaf-sajadah", judul: "Mulai ngaji", isi: "Ikuti sesi 30 menit. Kalau cocok, pilih paketnya." },
];

const termurah = Math.min(...paket.map(perSesi));

function Judul({ label, judul }: { label: string; judul: string }) {
  return (
    <>
      <p className="label-atas">{label}</p>
      <h2 className="judul-bagian">{judul}</h2>
    </>
  );
}

function FotoSamping({ nama, alt, className = "" }: { nama: string; alt: string; className?: string }) {
  return (
    <div className={`relative min-h-80 md:min-h-full ${className}`}>
      <Image src={`/foto/${nama}.jpg`} alt={alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}

export default function Beranda() {
  return (
    <>
      <section className="latar-gelap relative overflow-hidden bg-biru text-white">
        <div className="relative h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[68%]">
          <Image src="/foto/hero.jpg" alt="Seorang perempuan menyapa gurunya lewat panggilan video" fill preload sizes="(min-width: 1024px) 68vw, 100vw" className="object-cover object-[35%_center]" />
          <div className="absolute inset-0 bg-linear-to-t from-biru to-transparent to-50% lg:bg-linear-to-r lg:to-70%" />
          <div className="absolute inset-x-0 bottom-0 hidden h-1/2 bg-linear-to-t from-biru via-biru/80 to-transparent lg:block" />
        </div>
        <div className="wadah relative pb-20 lg:pt-28">
          <p className="label-atas text-terang!">Ngaji online privat</p>
          <h1 className="mt-4 max-w-3xl text-[2rem] sm:text-5xl">
            Ngaji online privat, <span className="block text-terang">30&nbsp;menit di sela sibukmu.</span>
          </h1>
          <p className="mt-5 max-w-lg text-lg text-langit">
            Belajar membaca Al-Qur&apos;an dari rumah bersama guru yang menyimak bacaanmu langsung, dari nol atau untuk melancarkan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/trial" className="tombol tombol-terang sm:min-w-60">Coba Trial Gratis</Link>
            <a href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")} className="tombol tombol-garis sm:min-w-48">Chat admin</a>
          </div>
          <p className="mt-4 font-bold">
            Mulai {formatRupiah(termurah)} per sesi lewat <Link href="/harga" className="text-es underline underline-offset-4">paket bulanan</Link>.
          </p>
          <ul className="mt-14 grid gap-5 border-t border-white/20 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {keunggulan.map((k) => (
              <li key={k.judul} className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/12"><k.Ikon aria-hidden className="size-5" /></span>
                <span><span className="block text-[15px] font-bold leading-tight">{k.judul}</span><span className="text-[13px] text-langit">{k.isi}</span></span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative grid bg-putih md:grid-cols-2">
        <Gelombang className="text-white" />
        <div className="px-5 py-20 sm:py-28 md:pr-11 md:pl-[max(1.25rem,calc(50vw-538px))]">
          <Judul label="Kenalan dulu" judul="Apa itu ngaji online di Ngaji Space?" />
          <p className="mt-5">Kelas privat lewat panggilan video: satu guru mendampingi satu murid. Guru mendengar bacaanmu, membetulkan makhraj dan panjang pendek saat itu juga, lalu memberi contoh.</p>
          <p className="mt-4">Contoh isi satu sesi: 5 menit mengulang bacaan lalu, 20 menit membaca dan dibetulkan, 5 menit catatan untuk dilatih.</p>
          <p className="mt-4">Murid laki-laki belajar dengan ustadz, murid perempuan dengan ustadzah.</p>
        </div>
        <FotoSamping nama="baca-pria" alt="Seorang pria membaca mushaf" />
      </section>

      <section className="relative grid bg-langit md:grid-cols-2">
        <Gelombang className="text-langit" />
        <FotoSamping nama="belajar-kafe" alt="Seorang perempuan berkerudung duduk di meja kafe" className="order-last md:order-first" />
        <div className="px-5 py-20 sm:py-28 md:pl-11 md:pr-[max(1.25rem,calc(50vw-538px))]">
          <Judul label="Kenapa privat" judul="Kenapa satu guru satu murid?" />
          <ul className="mt-8 space-y-7">
            {alasan.map((a) => (
              <li key={a.judul} className="flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-biru-muda"><a.Ikon aria-hidden className="size-5" /></span>
                <div><h3 className="text-xl">{a.judul}</h3><p className="mt-1">{a.isi}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="untuk-siapa" className="bagian scroll-mt-16 bg-es">
        <Gelombang className="text-es" />
        <div className="wadah">
          <Judul label="Untuk siapa" judul="Untuk dewasa 19–40 tahun" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {untukSiapa.map((u) => (
              <article key={u.judul} className="kartu">
                <div className="relative aspect-4/3"><Image src={`/foto/${u.foto}.jpg`} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" /></div>
                <div className="p-5"><h3 className="text-xl">{u.judul}</h3><p className="mt-1 text-[15px] text-redup">{u.isi}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="cara" className="bagian scroll-mt-16 bg-putih">
        <Gelombang className="text-white" />
        <div className="wadah">
          <Judul label="Cara mulai" judul="Mulai ngaji dalam 3 langkah" />
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {langkah.map((l, i) => (
              <li key={l.judul} className="kartu">
                <div className="relative aspect-4/3"><Image src={`/foto/${l.foto}.jpg`} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className={`object-cover ${l.posisi ?? ""}`} /></div>
                <span className="relative -mt-6 ml-4 grid size-12 place-items-center rounded-xl bg-biru-muda text-lg font-bold text-white shadow-kartu">{i + 1}</span>
                <div className="px-5 pb-6 pt-3"><h3 className="text-xl">{l.judul}</h3><p className="mt-1 text-[15px] text-redup">{l.isi}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bagian bg-langit">
        <Gelombang className="text-langit" />
        <div className="wadah">
          <Judul label="Pilih kelas" judul="Satuan atau Bulanan" />
          <p className="mt-4 text-redup">Dua-duanya privat, 30 menit per sesi.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {[
              { nama: "Satuan", foto: "mushaf-kisi", judul: "Belajar sesekali, tanpa paket", harga: formatRupiah(paket[0].harga), isi: "Per sesi 30 menit.", gaya: "tombol-garis" },
              { nama: "Bulanan", foto: "baca-pria", judul: "Rutin 4, 8, atau 12 sesi", harga: `mulai ${formatRupiah(termurah)}`, isi: `Per sesi. ${aturanSisaSesi}`, gaya: "tombol-terang" },
            ].map((k) => (
              <article key={k.nama} className="latar-gelap relative flex min-h-[31rem] flex-col justify-end overflow-hidden rounded-[22px] bg-biru p-7 text-white">
                <Image src={`/foto/${k.foto}.jpg`} alt="" fill sizes="(min-width: 768px) 540px, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-biru from-40% to-transparent to-75%" />
                <div className="relative">
                  <p className="font-bold text-es">{k.nama}</p>
                  <h3 className="mt-1 text-2xl">{k.judul}</h3>
                  <p className="mt-2 text-4xl">{k.harga}</p>
                  <p className="mt-2 text-[15px] text-langit">{k.isi}</p>
                  <Link href="/harga" className={`tombol ${k.gaya} mt-8 w-full`}>Lihat harga {k.nama.toLowerCase()}</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative grid bg-es md:grid-cols-2">
        <Gelombang className="text-es" />
        <div className="px-5 py-20 sm:py-28 md:pr-11 md:pl-[max(1.25rem,calc(50vw-538px))]">
          <Judul label="Biaya" judul="Harga les ngaji" />
          <ul className="mt-8 border-t border-biru/15">
            {paket.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 border-b border-biru/15 py-4">
                <span className="text-xl">{p.sesi} sesi</span>
                <span className="text-right">
                  <span className="block text-lg font-bold tabular-nums">{formatRupiah(p.harga)}</span>
                  <span className="text-sm text-redup">{p.bulanan ? `per bulan · ${formatRupiah(perSesi(p))}/sesi` : "sekali bayar"}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-6">{aturanSisaSesi} <Link href="/harga" className="tautan">Rincian harga</Link></p>
        </div>
        <FotoSamping nama="mushaf-kisi" alt="Sepasang tangan memegang mushaf" />
      </section>

      <section className="bagian bg-putih">
        <Gelombang className="text-white" />
        <div className="wadah">
          <Judul label="Pengajar" judul="Guru ngaji kami" />
          <p className="mt-4 text-redup">Profil di bawah masih contoh.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {guru.slice(0, 3).map((g) => <KartuGuru key={g.id} guru={g} />)}
          </div>
          <Link href="/guru" className="tombol mt-8 min-h-12 border border-garis bg-white text-biru-muda hover:border-biru-muda">Semua guru</Link>
        </div>
      </section>

      <section className="latar-gelap bagian bg-biru text-white">
        <Gelombang className="text-biru" />
        <div className="relative mb-10 h-96 md:absolute md:inset-y-0 md:right-0 md:mb-0 md:h-auto md:w-1/2">
          <Image src="/foto/pria-peci.jpg" alt="Seorang pria berpeci tersenyum" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[50%_20%]" />
          <div className="absolute inset-0 hidden bg-linear-to-r from-biru to-transparent to-30% md:block" />
        </div>
        <div className="wadah relative">
          <div className="max-w-md">
            <h2 className="text-3xl sm:text-4xl">Coba dulu 30 menit</h2>
            <p className="mt-4 text-langit">Sebelum memilih paket, rasakan dulu satu sesi bersama guru. Tanpa biaya, lanjut atau tidak kamu yang tentukan.</p>
            <Link href="/trial" className="tombol tombol-terang mt-7">Daftar Trial Gratis</Link>
          </div>
        </div>
      </section>

      <section id="faq" className="bagian scroll-mt-16 bg-langit">
        <Gelombang className="text-langit" />
        <div className="wadah">
          <Judul label="FAQ" judul="Pertanyaan umum" />
          <div className="mt-8 grid gap-7 md:grid-cols-[2fr_3fr]">
            <div className="relative hidden min-h-96 overflow-hidden rounded-[22px] shadow-kartu md:block">
              <Image src="/foto/mushaf-rak.jpg" alt="" fill sizes="430px" className="object-cover" />
            </div>
            <DaftarFaq />
          </div>
        </div>
      </section>
    </>
  );
}

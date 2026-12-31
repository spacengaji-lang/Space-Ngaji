import Link from "next/link";
import KartuGuru from "@/components/KartuGuru";
import TabelPaket from "@/components/TabelPaket";
import { faq } from "@/data/faq";
import { guru } from "@/data/guru";
import { aturanSisaSesi } from "@/data/paket";

const susunanSesi = [
  { menit: 5, judul: "Ulang sebentar", isi: "Bacaan pertemuan lalu dibaca lagi." },
  { menit: 20, judul: "Baca dan dibetulkan", isi: "Kamu membaca, guru menyimak dan mencontohkan." },
  { menit: 5, judul: "Catatan", isi: "Satu dua hal untuk dilatih sampai sesi berikutnya." },
];

const alasan = [
  { judul: "Jadwal sudah penuh", isi: "Kerja, kuliah, urusan rumah. Setengah jam lebih gampang disisipkan daripada satu kajian panjang." },
  { judul: "Malu baca di depan orang", isi: "Di kelas privat cuma ada kamu dan guru. Salah di huruf yang sama berkali-kali tidak apa-apa." },
  { judul: "Bingung mulai dari mana", isi: "Sesi pertama dipakai untuk mendengar bacaanmu dulu, baru ditentukan titik mulainya." },
];

const langkah = [
  { judul: "Daftar Trial Gratis", isi: "Isi nama, nomor WhatsApp, dan waktu yang cocok." },
  { judul: "Admin menghubungi", isi: "Kalian sepakati jadwal, guru disiapkan." },
  { judul: "Mulai belajar", isi: "Ikuti sesi 30 menit. Kalau cocok, pilih paketnya." },
];

export default function Beranda() {
  return (
    <>
      <section className="wadah grid gap-10 py-10 sm:py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-4xl font-extrabold sm:text-6xl lg:text-[3.5rem]">Ngaji 30&nbsp;menit, di sela kesibukanmu.</h1>
          <p className="mt-5 max-w-lg text-lg text-redup">
            Kelas privat online satu guru satu murid untuk dewasa. Buat yang mulai dari nol, juga yang mau melancarkan bacaan.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/trial" className="tombol">Coba Trial Gratis</Link>
            <Link href="/harga" className="tautan text-center">Lihat harga</Link>
          </div>
        </div>
        <figure className="self-end rounded-md border border-garis bg-krem-tua p-5 sm:p-6">
          <figcaption className="font-bold">Contoh isi satu sesi</figcaption>
          <div aria-hidden className="mt-4 flex h-3 gap-0.5">
            <span className="flex-[5] bg-hijau/45" /><span className="flex-[20] bg-hijau" /><span className="flex-[5] bg-hijau/45" />
          </div>
          <ol className="mt-4">
            {susunanSesi.map((s) => (
              <li key={s.judul} className="grid grid-cols-[4.5rem_1fr] border-t border-garis py-3">
                <span className="font-extrabold tabular-nums text-hijau">{s.menit} mnt</span>
                <span><span className="block font-semibold">{s.judul}</span><span className="text-sm text-redup">{s.isi}</span></span>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      <section className="wadah py-12">
        <h2 className="judul-bagian">Yang biasanya bikin tertunda</h2>
        <dl className="mt-6">
          {alasan.map((a) => (
            <div key={a.judul} className="grid gap-1 border-t border-garis py-5 sm:grid-cols-[1fr_2fr] sm:gap-8">
              <dt className="text-lg font-bold">{a.judul}</dt>
              <dd className="max-w-xl text-redup">{a.isi}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-hijau py-14 text-krem">
        <div className="wadah grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="judul-bagian">Untuk dewasa 19–40 tahun yang waktunya terbatas</h2>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold">Pemula</h3>
              <p className="text-krem/85">Belum kenal semua huruf hijaiyah, atau pernah belajar waktu kecil lalu lupa.</p>
            </div>
            <div>
              <h3 className="text-lg font-bold">Mau lancarin</h3>
              <p className="text-krem/85">Sudah bisa membaca, tapi masih tersendat atau ragu di tajwid dan makhraj.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="wadah py-14">
        <h2 className="judul-bagian">Cara mulai</h2>
        <ol className="mt-8 grid gap-8 sm:grid-cols-3">
          {langkah.map((l, i) => (
            <li key={l.judul} className="border-t-2 border-tinta pt-4">
              <span className="text-sm font-bold tabular-nums text-redup">{i + 1}</span>
              <h3 className="mt-1 text-lg font-bold">{l.judul}</h3>
              <p className="text-redup">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="wadah py-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="judul-bagian">Guru</h2>
          <Link href="/guru" className="tautan inline-flex min-h-11 items-center">Semua guru</Link>
        </div>
        <div className="mt-6 grid gap-x-8 md:grid-cols-3">
          {guru.slice(0, 3).map((g) => <KartuGuru key={g.id} guru={g} />)}
        </div>
      </section>

      <section className="wadah py-10">
        <h2 className="judul-bagian">Harga</h2>
        <div className="mt-6 max-w-3xl">
          <TabelPaket />
          <p className="mt-4 text-sm text-redup">{aturanSisaSesi} <Link href="/harga" className="tautan">Selengkapnya</Link></p>
        </div>
      </section>

      <section className="wadah py-10">
        <h2 className="judul-bagian">Sering ditanyakan</h2>
        <div className="mt-6 max-w-3xl border-t border-garis">
          {faq.map((f) => (
            <details key={f.tanya} className="group border-b border-garis">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-2 font-semibold">
                {f.tanya}
                <span aria-hidden className="text-xl text-hijau group-open:rotate-45">+</span>
              </summary>
              <p className="pb-4 text-redup">{f.jawab}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wadah pt-10">
        <div className="border-t-2 border-tinta pt-8">
          <h2 className="judul-bagian">Coba satu sesi dulu.</h2>
          <p className="mt-2 text-redup">Gratis, 30 menit. Lanjut atau tidak, kamu yang tentukan.</p>
          <Link href="/trial" className="tombol mt-5 w-full sm:w-auto">Coba Trial Gratis</Link>
        </div>
      </section>
    </>
  );
}

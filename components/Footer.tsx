import Image from "next/image";
import Link from "next/link";
import { kontak, linkWa } from "@/data/kontak";

const kolom = [
  { judul: "Halaman", isi: [["/", "Beranda"], ["/guru", "Profil Guru"], ["/harga", "Harga"], ["/trial", "Trial Gratis"]] },
  { judul: "Belajar", isi: [["/#untuk-siapa", "Untuk siapa"], ["/#cara", "Cara mulai"], ["/#faq", "Pertanyaan umum"]] },
];

export default function Footer() {
  return (
    <footer className="border-t border-gading/10 pb-24 pt-16 text-sm text-abu">
      <div className="wadah grid gap-10 md:grid-cols-[2fr_1fr_1fr_1.3fr]">
        <div>
          <p className="flex items-center gap-2.5 text-xl font-semibold text-gading">
            <Image src="/logo.svg" alt="" width={32} height={32} />
            Ngaji Space
          </p>
          <p className="mt-4 max-w-xs">Ngaji online privat 1:1 untuk dewasa. 30 menit per sesi, dari mana saja.</p>
        </div>
        {kolom.map((k) => (
          <div key={k.judul}>
            <p className="font-semibold text-gading">{k.judul}</p>
            <ul className="mt-2">
              {k.isi.map(([href, label]) => (
                <li key={href}><Link href={href} className="inline-flex min-h-9 items-center hover:text-gading">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <p className="font-semibold text-gading">Hubungi</p>
          <ul className="mt-2">
            <li><a className="inline-flex min-h-9 items-center underline underline-offset-4" href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")}>WhatsApp admin</a></li>
            <li><a className="inline-flex min-h-9 items-center underline underline-offset-4" href={`mailto:${kontak.email}`}>{kontak.email}</a></li>
          </ul>
        </div>
      </div>
      <p className="wadah mt-12 border-t border-gading/10 pt-6 text-xs">© 2026 Ngaji Space.</p>
    </footer>
  );
}

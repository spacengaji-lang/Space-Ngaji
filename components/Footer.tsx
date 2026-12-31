import { kontak, linkWa } from "@/data/kontak";

export default function Footer() {
  return (
    <footer className="mt-20 bg-hijau-tua pb-24 pt-10 text-krem md:pb-10">
      <div className="wadah flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-extrabold">Ngaji Space</p>
          <p className="mt-1 max-w-xs text-sm text-krem/80">Ngaji online privat 1:1, 30 menit per sesi.</p>
        </div>
        <ul className="text-sm">
          <li>
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")}>
              WhatsApp admin
            </a>
          </li>
          <li>
            <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`mailto:${kontak.email}`}>
              {kontak.email}
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

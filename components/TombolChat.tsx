import { MessageCircle } from "lucide-react";
import { linkWa } from "@/data/kontak";

export default function TombolChat() {
  return (
    <a
      href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")}
      className="group fixed bottom-4 right-4 z-30 flex min-h-12 items-center gap-2 rounded-full border border-tinta/25 bg-isian px-4 text-sm text-tinta transition-[translate,scale,background-color,color,box-shadow] duration-300 ease-[cubic-bezier(0.3,1.8,0.5,1)] hover:-translate-y-1 hover:scale-105 hover:border-kobalt hover:bg-kobalt hover:text-white hover:shadow-kartu focus-visible:bg-kobalt focus-visible:text-white"
    >
      {/* Balon sapaan, muncul saat disorot atau difokus. Hiasan saja, nama tautannya tetap "Chat kami". */}
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full right-0 mb-3 w-56 origin-bottom-right scale-75 rounded-2xl rounded-br-sm border border-tinta/10 bg-kanvas p-4 text-left text-tinta opacity-0 shadow-kartu transition-[opacity,scale] duration-300 ease-[cubic-bezier(0.3,1.8,0.5,1)] group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
      >
        <span className="block font-semibold">Ada pertanyaan?</span>
        <span className="mt-1 block text-redup">Tanya admin lewat WhatsApp.</span>
      </span>
      <MessageCircle aria-hidden className="size-5 group-hover:animate-[goyang_0.6s_ease-in-out]" />
      Chat kami
    </a>
  );
}

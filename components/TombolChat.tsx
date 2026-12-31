import { MessageCircle } from "lucide-react";
import { linkWa } from "@/data/kontak";

export default function TombolChat() {
  return (
    <a
      href={linkWa("Assalamu'alaikum, saya mau bertanya soal Ngaji Space.")}
      className="fixed bottom-4 right-4 z-30 flex min-h-12 items-center gap-2 rounded-full bg-hijau-muda px-4 text-sm font-semibold text-white shadow-kartu hover:bg-hijau"
    >
      <MessageCircle aria-hidden className="size-5" />
      Chat kami
    </a>
  );
}

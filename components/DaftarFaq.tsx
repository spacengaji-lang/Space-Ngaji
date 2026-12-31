import { ArrowRight } from "lucide-react";
import { faq } from "@/data/faq";

export default function DaftarFaq() {
  return (
    <div className="space-y-3">
      {faq.map((f, i) => (
        <details key={f.tanya} open={i === 0} className="group rounded-2xl border border-garis bg-white shadow-sm open:shadow-kartu">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 px-6 py-3 font-bold group-open:text-hijau-muda">
            {f.tanya}
            <ArrowRight aria-hidden className="size-5 shrink-0 text-hijau-muda transition-transform group-open:rotate-90" />
          </summary>
          <p className="px-6 pb-5 text-redup">{f.jawab}</p>
        </details>
      ))}
    </div>
  );
}

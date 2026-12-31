import { faq } from "@/data/faq";

export default function DaftarFaq() {
  return (
    <div className="border-t border-garis">
      {faq.map((f) => (
        <details key={f.tanya} name="faq" className="group border-b border-garis">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold hover:text-biru-muda">
            {f.tanya}
            <span aria-hidden className="text-2xl text-biru-muda transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-5 text-redup">{f.jawab}</p>
        </details>
      ))}
    </div>
  );
}

import { faq } from "@/data/faq";

export default function DaftarFaq() {
  return (
    <div className="border-t border-tinta/10">
      {faq.map((f) => (
        <details key={f.tanya} name="faq" className="group border-b border-tinta/10">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold hover:text-kobalt">
            {f.tanya}
            <span aria-hidden className="text-2xl text-redup transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="pb-5 text-redup">{f.jawab}</p>
        </details>
      ))}
    </div>
  );
}

"use client";

import { useState } from "react";
import KartuGuru from "@/components/KartuGuru";
import { guru, type Gender } from "@/data/guru";
import { filterGuru } from "@/lib/guru";

const pilihan: { nilai: "semua" | Gender; label: string }[] = [
  { nilai: "semua", label: "Semua" },
  { nilai: "ustadz", label: "Ustadz" },
  { nilai: "ustadzah", label: "Ustadzah" },
];

export default function DaftarGuru() {
  const [filter, setFilter] = useState<"semua" | Gender>("semua");
  return (
    <>
      <div role="group" aria-label="Saring guru" className="flex gap-2">
        {pilihan.map((p) => (
          <button
            key={p.nilai}
            type="button"
            aria-pressed={filter === p.nilai}
            onClick={() => setFilter(p.nilai)}
            className="min-h-11 cursor-pointer rounded-lg border border-garis bg-white px-5 font-semibold transition-colors hover:border-biru aria-pressed:border-biru aria-pressed:bg-biru aria-pressed:text-white"
          >
            {p.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {filterGuru(guru, filter).map((g) => <KartuGuru key={g.id} guru={g} />)}
      </div>
    </>
  );
}

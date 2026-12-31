"use client";

import { useState } from "react";
import KartuGuru from "@/components/KartuGuru";
import Muncul from "@/components/Muncul";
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
      <div role="group" aria-label="Saring guru" className="flex justify-center gap-2">
        {pilihan.map((p) => (
          <button
            key={p.nilai}
            type="button"
            aria-pressed={filter === p.nilai}
            onClick={() => setFilter(p.nilai)}
            className="pil-pilihan px-5"
          >
            {p.label}
          </button>
        ))}
      </div>
      <div key={filter} className="berurutan mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filterGuru(guru, filter).map((g) => <div key={g.id}><KartuGuru guru={g} /></div>)}
      </div>
      {/* kartu baru setelah disaring juga muncul saat digulir */}
      <Muncul key={`muncul-${filter}`} />
    </>
  );
}

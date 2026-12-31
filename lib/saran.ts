import { paket, type Paket } from "@/data/paket";

/** 0 = sesekali, 1 sampai 3 = kali per minggu. */
export const saranPaket = (perMinggu: number): Paket => paket[Math.min(Math.max(perMinggu, 0), paket.length - 1)];

export const hemat = (p: Paket) => p.sesi * paket[0].harga - p.harga;

const dikenal = { waktu: ["pagi", "siang", "sore", "malam"], level: ["nol", "lancar"] };

/** Pilihan yang dibawa tautan ke form trial, misalnya ?waktu=malam. */
export function bacaPrefill(search: string): { waktu?: string; level?: string } {
  const q = new URLSearchParams(search);
  const hasil: { waktu?: string; level?: string } = {};
  for (const kunci of ["waktu", "level"] as const) {
    const nilai = q.get(kunci);
    if (nilai && dikenal[kunci].includes(nilai)) hasil[kunci] = nilai;
  }
  return hasil;
}

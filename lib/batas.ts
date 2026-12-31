import "server-only";

const JENDELA_MS = 10 * 60 * 1000;
const MAKS = 5;
const catatan = new Map<string, number[]>();

// Disimpan di memori satu server: cukup menahan spam biasa. Server lebih dari satu butuh penyimpanan bersama.
export function bolehKirim(alamat: string, sekarang = Date.now()): boolean {
  const baru = (catatan.get(alamat) ?? []).filter((t) => sekarang - t < JENDELA_MS);
  const boleh = baru.length < MAKS;
  if (boleh) baru.push(sekarang);
  if (catatan.size > 5000) catatan.clear();
  catatan.set(alamat, baru);
  return boleh;
}

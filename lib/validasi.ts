import type { Waktu } from "@/data/guru";

export type DataTrial = {
  nama: string;
  wa: string;
  usia: number;
  gender: "laki-laki" | "perempuan";
  level: "nol" | "lancar";
  waktu: Waktu;
  catatan: string;
};

export type Errors = Partial<Record<keyof DataTrial, string>>;

/** Menerima 08…, 628…, +628… dengan pemisah umum. Hasil: 628xxxxxxxxx atau null. */
export function normalisasiWa(teks: string): string | null {
  const bersih = teks.trim().replace(/[\s().-]/g, "").replace(/^\+/, "").replace(/^0/, "62");
  return /^628\d{7,11}$/.test(bersih) ? bersih : null;
}

const teks = (v: unknown) => (typeof v === "string" ? v.trim() : "");

const salahSatu = <T extends string>(v: unknown, daftar: readonly T[]) =>
  daftar.find((d) => d === v);

export function validasiTrial(
  input: Record<string, unknown>,
): { ok: true; data: DataTrial } | { ok: false; errors: Errors } {
  const errors: Errors = {};

  const nama = teks(input.nama);
  if (nama.length < 2 || nama.length > 60) errors.nama = "Isi nama, 2 sampai 60 huruf.";

  const wa = normalisasiWa(teks(input.wa));
  if (!wa) errors.wa = "Isi nomor WhatsApp yang aktif, contoh 081234567890.";

  const usiaTeks = teks(input.usia);
  const usia = /^\d{1,3}$/.test(usiaTeks) ? Number(usiaTeks) : NaN;
  if (!(usia >= 5 && usia <= 100)) errors.usia = "Isi usia dengan angka, 5 sampai 100.";

  const gender = salahSatu(input.gender, ["laki-laki", "perempuan"] as const);
  if (!gender) errors.gender = "Pilih salah satu.";

  const level = salahSatu(input.level, ["nol", "lancar"] as const);
  if (!level) errors.level = "Pilih salah satu.";

  const waktu = salahSatu(input.waktu, ["pagi", "siang", "sore", "malam"] as const);
  if (!waktu) errors.waktu = "Pilih waktu yang cocok.";

  const catatan = teks(input.catatan);
  if (catatan.length > 500) errors.catatan = "Catatan maksimal 500 karakter.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { nama, wa: wa!, usia, gender: gender!, level: level!, waktu: waktu!, catatan } };
}

"use server";

import { headers } from "next/headers";
import { bolehKirim } from "@/lib/batas";
import { kirimKeSheet } from "@/lib/sheet";
import { validasiTrial, type Errors } from "@/lib/validasi";

export type HasilTrial = { status: "sukses" } | { status: "invalid"; errors: Errors } | { status: "gagal" } | { status: "dibatasi" };

export async function daftarTrial(form: FormData): Promise<HasilTrial> {
  // Kolom jebakan: manusia tidak melihatnya, bot cenderung mengisinya.
  if (form.get("website")) return { status: "sukses" };

  const hasil = validasiTrial(Object.fromEntries(form));
  if (!hasil.ok) return { status: "invalid", errors: hasil.errors };

  // cf-connecting-ip diisi Cloudflare. x-forwarded-for bisa disisipi pengunjung, jadi hanya cadangan.
  const h = await headers();
  const alamat = h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0].trim() || "tak-dikenal";
  if (!bolehKirim(alamat)) return { status: "dibatasi" };

  const kirimanId = String(form.get("kirimanId") ?? "");
  const id = /^[a-z0-9-]{8,64}$/.test(kirimanId) ? kirimanId : undefined;

  return { status: (await kirimKeSheet(hasil.data, { id })) ? "sukses" : "gagal" };
}

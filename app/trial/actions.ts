"use server";

import { kirimKeSheet } from "@/lib/sheet";
import { validasiTrial, type Errors } from "@/lib/validasi";

export type HasilTrial = { status: "sukses" } | { status: "invalid"; errors: Errors } | { status: "gagal" };

export async function daftarTrial(form: FormData): Promise<HasilTrial> {
  // Kolom jebakan: manusia tidak melihatnya, bot cenderung mengisinya.
  if (form.get("website")) return { status: "sukses" };

  const hasil = validasiTrial(Object.fromEntries(form));
  if (!hasil.ok) return { status: "invalid", errors: hasil.errors };

  return { status: (await kirimKeSheet(hasil.data)) ? "sukses" : "gagal" };
}

import "server-only";
import type { DataTrial } from "@/lib/validasi";

type Opsi = { env?: Record<string, string | undefined>; fetchFn?: typeof fetch; id?: string };

/** Hanya untuk server: membaca secret dari environment variable. */
export async function kirimKeSheet(data: DataTrial, { env = process.env, fetchFn = fetch, id }: Opsi = {}): Promise<boolean> {
  const url = env.SHEETS_WEBHOOK_URL;
  const secret = env.SHEETS_WEBHOOK_SECRET;

  if (!url || !secret) {
    if (env.NODE_ENV === "development") {
      console.log("Sheet belum disetel. Pendaftaran trial:", data);
      return true;
    }
    console.error("SHEETS_WEBHOOK_URL atau SHEETS_WEBHOOK_SECRET belum diisi.");
    return false;
  }

  try {
    const res = await fetchFn(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, id, data }),
      signal: AbortSignal.timeout(10_000),
    });
    const balasan = res.ok ? await res.json() : null;
    if (balasan?.ok === true) return true;
    console.error("Sheet menolak pendaftaran. Status HTTP:", res.status);
  } catch (e) {
    console.error("Gagal mengirim ke Sheet:", e instanceof Error ? e.name : e);
  }
  return false;
}

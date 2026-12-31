import type { Paket } from "@/data/paket";

export const perSesi = (p: Paket) => Math.round(p.harga / p.sesi);

export const formatRupiah = (n: number) => `Rp${n.toLocaleString("id-ID")}`;

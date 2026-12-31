import { expect, test } from "vitest";
import { paket } from "@/data/paket";
import { formatRupiah, perSesi } from "@/lib/harga";

test("paket sesuai harga yang ditetapkan", () => {
  expect(paket.map((p) => [p.sesi, p.harga])).toEqual([[1, 40000], [4, 140000], [8, 260000], [12, 360000]]);
});

test("harga per sesi", () => {
  expect(paket.map(perSesi)).toEqual([40000, 35000, 32500, 30000]);
});

test("format rupiah tanpa spasi", () => {
  expect(formatRupiah(32500)).toBe("Rp32.500");
});

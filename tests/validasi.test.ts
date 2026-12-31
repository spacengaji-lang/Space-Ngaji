import { expect, test } from "vitest";
import { normalisasiWa, validasiTrial } from "@/lib/validasi";

const sah = { nama: " Contoh ", wa: "081234567890", usia: "27", gender: "perempuan", level: "nol", waktu: "malam", catatan: "" };

test("nomor WA diseragamkan", () => {
  for (const w of ["+62 812-3456-7890", "0812.3456.7890", "6281234567890", "081234567890", "(0812) 3456 7890"])
    expect(normalisasiWa(w)).toBe("6281234567890");
});

test("nomor bukan seluler Indonesia ditolak", () => {
  for (const w of ["12345", "0212345678", "08abc", "", "81234567890", "0812+3456789"]) expect(normalisasiWa(w)).toBeNull();
});

test("isian sah dirapikan", () => {
  expect(validasiTrial(sah)).toMatchObject({ ok: true, data: { nama: "Contoh", usia: 27, wa: "6281234567890" } });
});

test("usia di luar 19-40 tetap diterima", () => {
  for (const usia of ["18", "55"]) expect(validasiTrial({ ...sah, usia }).ok).toBe(true);
});

test.each([
  ["nama", "   "], ["usia", "27.5"], ["usia", "abc"], ["usia", "1e1"], ["gender", "x"], ["level", ""], ["waktu", "subuh"], ["catatan", "a".repeat(501)],
])("%s tidak sah ditolak", (k, v) => {
  expect(validasiTrial({ ...sah, [k]: v })).toMatchObject({ ok: false, errors: { [k]: expect.any(String) } });
});

test("form kosong menandai semua isian wajib", () => {
  const h = validasiTrial({});
  expect(h.ok).toBe(false);
  if (!h.ok) expect(Object.keys(h.errors)).toEqual(["nama", "wa", "usia", "gender", "level", "waktu"]);
});

test("pesan usia menyebut batasnya", () => {
  expect(validasiTrial({ ...sah, usia: "4" })).toMatchObject({ errors: { usia: "Isi usia dengan angka, 5 sampai 100." } });
});

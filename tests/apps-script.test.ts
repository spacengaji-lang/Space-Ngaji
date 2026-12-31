import { readFileSync } from "node:fs";
import vm from "node:vm";
import { expect, test } from "vitest";

const kode = readFileSync(new URL("../apps-script/Code.gs", import.meta.url), "utf8");
const data = { nama: "Contoh", wa: "6281234567890", usia: 27, gender: "perempuan", level: "nol", waktu: "malam", catatan: "" };

function muat({ adaSheet = true, secret = "rahasia" as string | null } = {}) {
  const baris: unknown[][] = [];
  const sheet = { appendRow: (r: unknown[]) => baris.push(r) };
  let dibuat = adaSheet;
  const cache = new Map<string, string>();
  const konteks = vm.createContext({
    SpreadsheetApp: { getActiveSpreadsheet: () => ({
      getSheetByName: () => (dibuat ? sheet : null),
      insertSheet: () => { dibuat = true; return sheet; },
    }) },
    PropertiesService: { getScriptProperties: () => ({ getProperty: () => secret }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    CacheService: { getScriptCache: () => ({ get: (k: string) => cache.get(k) ?? null, put: (k: string, v: string) => cache.set(k, v) }) },
    ContentService: { MimeType: { JSON: "json" }, createTextOutput: (s: string) => ({ isi: s, setMimeType() { return this; } }) },
  });
  vm.runInContext(kode, konteks);
  const kirim = (contents: string) => JSON.parse((konteks as any).doPost({ postData: { contents } }).isi);
  return { baris, kirim };
}

test("secret salah atau body rusak ditolak tanpa menulis", () => {
  const { baris, kirim } = muat();
  expect(kirim(JSON.stringify({ secret: "salah", data }))).toEqual({ ok: false });
  expect(kirim("bukan json")).toEqual({ ok: false });
  expect(baris).toHaveLength(0);
});

test("secret belum disetel: semua ditolak", () => {
  const { kirim } = muat({ secret: null });
  expect(kirim(JSON.stringify({ secret: null, data }))).toEqual({ ok: false });
});

test("kiriman sah menjadi satu baris", () => {
  const { baris, kirim } = muat();
  expect(kirim(JSON.stringify({ secret: "rahasia", data }))).toEqual({ ok: true });
  expect(baris).toHaveLength(1);
  expect(baris[0].slice(1)).toEqual(["'Contoh", "'6281234567890", 27, "'perempuan", "'nol", "'malam", ""]);
  expect(Object.prototype.toString.call(baris[0][0])).toBe("[object Date]");
});

test("teks mirip rumus disimpan sebagai teks", () => {
  const { baris, kirim } = muat();
  kirim(JSON.stringify({ secret: "rahasia", data: { ...data, nama: "=1+1", catatan: "@x" } }));
  kirim(JSON.stringify({ secret: "rahasia", data: { ...data, nama: "+a", catatan: "-b" } }));
  expect([baris[0][1], baris[0][7], baris[1][1], baris[1][7]]).toEqual(["'=1+1", "'@x", "'+a", "'-b"]);
});

test("sheet Trial dibuat dengan baris judul", () => {
  const { baris, kirim } = muat({ adaSheet: false });
  kirim(JSON.stringify({ secret: "rahasia", data }));
  expect(baris).toHaveLength(2);
  expect(baris[0][0]).toBe("Waktu daftar");
});

test("kiriman yang diulang tidak menambah baris, kecuali isinya berubah", () => {
  const { baris, kirim } = muat();
  const sama = JSON.stringify({ secret: "rahasia", id: "abc12345", data });
  expect(kirim(sama)).toEqual({ ok: true });
  expect(kirim(sama)).toEqual({ ok: true });
  expect(baris).toHaveLength(1);
  kirim(JSON.stringify({ secret: "rahasia", id: "abc12345", data: { ...data, waktu: "pagi" } }));
  expect(baris).toHaveLength(2);
});

test("catatan berupa angka atau tanggal tidak diubah Sheet", () => {
  const { baris, kirim } = muat();
  kirim(JSON.stringify({ secret: "rahasia", data: { ...data, nama: "10/12", catatan: "08123456789" } }));
  expect([baris[0][1], baris[0][7]]).toEqual(["'10/12", "'08123456789"]);
});

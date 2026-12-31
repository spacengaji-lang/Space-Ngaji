import { expect, test } from "vitest";
import { bacaPrefill, hemat, saranPaket } from "@/lib/saran";

test("paket disarankan dari seberapa sering belajar", () => {
  expect([0, 1, 2, 3].map((n) => saranPaket(n).sesi)).toEqual([1, 4, 8, 12]);
});

test("hemat dibanding beli satuan", () => {
  expect([0, 1, 2, 3].map((n) => hemat(saranPaket(n)))).toEqual([0, 20000, 60000, 120000]);
});

test("pilihan dari tautan hanya diterima kalau dikenal", () => {
  expect(bacaPrefill("?waktu=malam&level=nol")).toEqual({ waktu: "malam", level: "nol" });
  expect(bacaPrefill("?waktu=subuh&level=<x>&nama=a")).toEqual({});
});

import { expect, test } from "vitest";
import { bolehKirim } from "@/lib/batas";

test("maksimal 5 kiriman per 10 menit untuk tiap alamat", () => {
  const t = 1_000_000;
  for (let i = 0; i < 5; i++) expect(bolehKirim("a", t + i)).toBe(true);
  expect(bolehKirim("a", t + 6)).toBe(false);
  expect(bolehKirim("b", t + 6)).toBe(true);
  expect(bolehKirim("a", t + 600_001)).toBe(true);
});

import { expect, test } from "vitest";
import { guru } from "@/data/guru";
import { filterGuru } from "@/lib/guru";

test("enam guru contoh, tiga ustadz dan tiga ustadzah", () => {
  expect(guru).toHaveLength(6);
  expect(filterGuru(guru, "semua")).toHaveLength(6);
  expect(filterGuru(guru, "ustadz")).toHaveLength(3);
  expect(filterGuru(guru, "ustadzah").every((g) => g.gender === "ustadzah")).toBe(true);
});

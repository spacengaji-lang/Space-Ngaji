import type { Gender, Guru } from "@/data/guru";

export const filterGuru = (daftar: Guru[], filter: "semua" | Gender) =>
  filter === "semua" ? daftar : daftar.filter((g) => g.gender === filter);

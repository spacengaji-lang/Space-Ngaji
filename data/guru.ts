export type Gender = "ustadz" | "ustadzah";
export type Waktu = "pagi" | "siang" | "sore" | "malam";

export type Guru = {
  id: string;
  nama: string;
  gender: Gender;
  latar: string;
  fokus: ("pemula" | "kelancaran")[];
  waktu: Waktu[];
};

// Seluruhnya data contoh. Ganti dengan guru asli sebelum situs dipakai.
export const guru: Guru[] = [
  { id: "aisyah", nama: "Ustadzah Aisyah", gender: "ustadzah", latar: "Alumni pesantren tahfiz, terbiasa mengajar orang dewasa dari huruf hijaiyah.", fokus: ["pemula"], waktu: ["pagi", "malam"] },
  { id: "fikri", nama: "Ustadz Fikri", gender: "ustadz", latar: "Mahasiswa ilmu Al-Qur'an, fokus pada makhraj dan panjang pendek bacaan.", fokus: ["kelancaran"], waktu: ["sore", "malam"] },
  { id: "nadia", nama: "Ustadzah Nadia", gender: "ustadzah", latar: "Pengajar tahsin untuk karyawan, sabar mengulang bagian yang sulit.", fokus: ["pemula", "kelancaran"], waktu: ["siang", "malam"] },
  { id: "hamzah", nama: "Ustadz Hamzah", gender: "ustadz", latar: "Mengajar Iqra untuk dewasa di lingkungan masjid.", fokus: ["pemula"], waktu: ["pagi", "sore"] },
  { id: "salma", nama: "Ustadzah Salma", gender: "ustadzah", latar: "Alumni rumah tahfiz, mendampingi tahsin dan murajaah surat pendek.", fokus: ["kelancaran"], waktu: ["pagi", "sore"] },
  { id: "ridwan", nama: "Ustadz Ridwan", gender: "ustadz", latar: "Guru privat, membantu yang ingin kembali lancar setelah lama berhenti.", fokus: ["pemula", "kelancaran"], waktu: ["malam"] },
];

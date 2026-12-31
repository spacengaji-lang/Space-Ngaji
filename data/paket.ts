export type Paket = { id: string; nama: string; sesi: number; harga: number; bulanan: boolean };

export const paket: Paket[] = [
  { id: "satuan", nama: "Satuan", sesi: 1, harga: 40000, bulanan: false },
  { id: "bulanan-4", nama: "Bulanan 4", sesi: 4, harga: 140000, bulanan: true },
  { id: "bulanan-8", nama: "Bulanan 8", sesi: 8, harga: 260000, bulanan: true },
  { id: "bulanan-12", nama: "Bulanan 12", sesi: 12, harga: 360000, bulanan: true },
];

export const aturanSisaSesi = "Sisa sesi pindah ke bulan depan dan berlaku 1 bulan tambahan.";

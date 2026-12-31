// Nomor dan email masih contoh. Ganti sebelum situs dipakai.
export const kontak = { waAdmin: "6280000000000", email: "halo@ngajispace.example" };

export const linkWa = (pesan: string) =>
  `https://wa.me/${kontak.waAdmin}?text=${encodeURIComponent(pesan)}`;

# Desain: Website Ngaji Space

Tanggal: 31 Desember 2026. Status: disetujui 31 Desember 2026.

Tanda **(usulan)** berarti keputusan yang belum pernah dibahas dan boleh diubah.

## Tujuan

Website untuk layanan ngaji online privat 1:1, sesi 30 menit, bagi orang dewasa 19–40 tahun yang sibuk, baik pemula maupun yang mau melancarkan bacaan. Hasil yang dicari **(usulan)**: pengunjung mendaftar trial gratis, dan datanya masuk ke Google Sheet untuk di-follow-up.

## Cakupan

Termasuk:
- Empat halaman: beranda, profil guru, harga, daftar trial gratis.
- Tampilan mobile dan desktop, bahasa Indonesia.
- Data contoh untuk guru dan konten.
- Pendaftaran trial tersimpan ke Google Sheet.

Tidak termasuk: login, pembayaran, panel admin, pemilihan jadwal otomatis, blog, dan pemasangan ke hosting.

Yang harus dihindari:
- Testimoni, jumlah murid, atau klaim verifikasi guru yang dikarang.
- Menyalin teks atau aset dari ngajiku.com dan betahngaji.id.
- Harga atau istilah yang berbeda antarhalaman. Istilah yang dipakai hanya "Trial Gratis".

## Pendekatan untuk form trial

| Pilihan | Untung | Rugi |
|---|---|---|
| Buka WhatsApp dengan pesan terisi | Tanpa setup | Pendaftar masih harus menekan kirim, tidak ada rekap |
| Contoh saja, data dibuang | Paling cepat | Tidak bisa dipakai mencari murid |
| **Simpan ke Google Sheet atau database (dipilih)** | Ada rekap untuk follow-up | Perlu setup |

Di dalam pilihan terakhir: **Google Sheet lewat Google Apps Script (usulan)**. Pemilik bisa membaca data tanpa panel admin, dan tidak perlu akun Google Cloud. Database (misalnya Supabase) baru masuk akal saat ada login dan pembayaran. Ruginya, Apps Script lebih lambat dan punya kuota harian.

## Halaman

### Beranda (`/`)
1. Hero: judul tentang ngaji 30 menit di sela kesibukan, tombol "Coba Trial Gratis".
2. Masalah yang dirasakan: sibuk, malu, bingung mulai dari mana.
3. Untuk siapa: pemula, dan yang mau lancarin.
4. Cara kerja: daftar trial, dihubungi admin, mulai belajar.
5. Cuplikan tiga guru.
6. Ringkasan harga.
7. FAQ: durasi, perangkat, pilihan ustadz/ustadzah, sisa sesi, trial.
8. Ajakan penutup.

### Profil guru (`/guru`)
Enam guru contoh **(usulan)**: nama, ustadz atau ustadzah, latar belakang, fokus (pemula atau kelancaran), waktu mengajar. Filter ustadz/ustadzah. Halaman diberi keterangan bahwa data masih contoh. Foto diganti avatar inisial.

### Harga (`/harga`)

| Paket | Harga | Per sesi |
|---|---|---|
| Satuan, 1 sesi | Rp40.000 | Rp40.000 |
| Bulanan, 4 sesi | Rp140.000 | Rp35.000 |
| Bulanan, 8 sesi | Rp260.000 | Rp32.500 |
| Bulanan, 12 sesi | Rp360.000 | Rp30.000 |

Semua sesi 30 menit. Keterangan: "Sisa sesi pindah ke bulan depan dan berlaku 1 bulan tambahan." Setelah itu hangus. Tombol tiap paket mengarah ke form trial, karena belum ada pembayaran.

### Trial gratis (`/trial`)
Trial adalah satu sesi 30 menit **(usulan)**.

| Isian | Aturan |
|---|---|
| Nama | wajib |
| Nomor WhatsApp | wajib, format nomor Indonesia |
| Usia | wajib, angka |
| Jenis kelamin | wajib |
| Kemampuan | wajib: mulai dari nol / sudah bisa, mau lancar |
| Waktu yang cocok | wajib: pagi / siang / sore / malam |
| Catatan | opsional |

- Usia di luar 19–40 tetap diterima **(usulan)**.
- Guru disesuaikan: murid laki-laki dengan ustadz, perempuan dengan ustadzah **(usulan)**.
- Di bawah form ada keterangan bahwa data hanya dipakai untuk menghubungi soal trial.
- Berhasil: pesan bahwa admin akan menghubungi lewat WhatsApp.
- Gagal: isian tidak hilang, ada pesan galat dan tautan WhatsApp admin.

## Tampilan

- Mobile dulu, lalu desktop.
- Hijau tua dan krem **(usulan)**, kontras teks cukup, tombol mudah disentuh.
- Header dengan menu (di HP jadi tombol menu), footer dengan kontak.
- Di HP ada tombol "Trial Gratis" yang menempel di bawah, kecuali di halaman trial.
- Logo berupa tulisan "Ngaji Space" dulu.

**Revisi setelah website dilihat pemilik:** tampilan mengikuti gaya halaman les ngaji online ngajiku.com (hero berfoto, judul serif, tombol bulat, batas gelombang, kartu berfoto). Logo, teks, foto, dan angkanya tidak disalin. Tombol menempel di bawah diganti tombol "Chat kami"; tombol Trial Gratis selalu ada di header.

**Revisi kedua (permintaan pemilik):** font Poppins tebal sedang (500), warna biru dan putih menggantikan hijau dan krem, batas bagian berupa lengkung landai.

## Teknis

- Next.js (App Router), TypeScript, Tailwind CSS.
- Data guru, paket, FAQ, dan nomor WhatsApp admin di satu folder `data/`. Nomor admin masih contoh.
- Alur data: form → server Next.js (validasi) → Apps Script → baris baru di Sheet (waktu daftar dan semua isian).
- URL Apps Script dan kata sandinya disimpan sebagai environment variable di server, tidak dikirim ke browser dan tidak masuk git.
- Perlindungan: kolom jebakan untuk bot, batas panjang isian, dan teks yang diawali `= + - @` disimpan sebagai teks biasa agar tidak jadi rumus di Sheet.
- Jika environment variable belum diisi: saat pengembangan, data dicetak di log dan form dianggap berhasil; di produksi, form menampilkan galat.
- Repo berisi kode Apps Script dan panduan singkat memasangnya. Pemilik yang membuat Sheet dan menekan deploy di akun Google-nya.

## Selesai jika

- Keempat halaman tampil baik di lebar 360 px dan 1280 px.
- Form menolak isian yang salah dengan pesan yang jelas.
- Kiriman yang sah muncul sebagai baris di Sheet, diuji setelah Sheet terpasang.
- `npm run build` berhasil dan ada tes untuk validasi form.

## Diserahkan ke pengerja

Susunan komponen, jenis huruf, kalimat konten, isi data contoh, dan pustaka tes.

## Revisi tampilan: gaya gelap (referensi Mercury)

Menggantikan gaya biru-putih dan Poppins. Kanvas #0d1526, kartu #14203a, teks #ededf3, satu warna aksi biru #1f62d0, kontrol berbentuk pil, tanpa bayangan. Font Inter (isi) dan Archivo lebar (judul). Foto tetap. Beranda interaktif: pilih waktu di hero, tab level, isi sesi, hitung paket. Gerakan: hero masuk bertahap, foto hero mendekat pelan, bagian muncul saat digulir.

Dasar diganti terang (permintaan pengguna): kanvas putih, kartu #f2f6fc, teks #13203b, biru #1f62d0.

Revisi: hero kembali foto penuh berlapis biru tua; semua halaman dibuka banner gelap; harga berupa empat kartu paket (8 sesi ditandai "Disarankan"); kartu guru tanpa foto mushaf berulang; gerakan di semua halaman.

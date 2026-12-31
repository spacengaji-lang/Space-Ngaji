# Ngaji Space

Website ngaji online privat 1:1. Next.js, TypeScript, Tailwind CSS.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build
```

Tanpa pengaturan Google Sheet, `npm run dev` mencetak pendaftaran trial di terminal. Versi produksi menampilkan galat sampai Sheet disetel.

## Google Sheet

1. Buat Google Sheet baru.
2. Buka **Extensions > Apps Script**, hapus isinya, lalu tempel `apps-script/Code.gs`.
3. Buka **Project Settings > Script Properties**, tambahkan `SECRET` berisi kata sandi acak yang panjang.
4. **Deploy > New deployment > Web app**. Isi "Execute as: **Me**" dan "Who has access: **Anyone**".
5. Salin `.env.example` menjadi `.env.local`, isi `SHEETS_WEBHOOK_URL` dengan URL web app (berakhiran `/exec`) dan `SHEETS_WEBHOOK_SECRET` dengan kata sandi yang sama.
6. Jalankan ulang server, kirim satu pendaftaran percobaan, lalu periksa tab **Trial**.

Setiap mengubah `Code.gs`, buat versi baru lewat **Deploy > Manage deployments**.

## Sebelum dipakai

Ganti data contoh di `data/`: nomor WhatsApp dan email admin (`kontak.ts`), guru (`guru.ts`), dan contoh susunan sesi di `app/page.tsx`.

Foto di `public/foto/` berasal dari [Unsplash](https://unsplash.com/license) (gratis untuk komersial). Itu foto ilustrasi, bukan murid atau guru Ngaji Space; ganti dengan foto sendiri kalau sudah ada.

## Batas kiriman

Satu alamat IP maksimal 5 pendaftaran per 10 menit, dihitung di memori server. Ini andal di belakang proxy seperti Vercel; di hosting lain header alamatnya bisa dipalsukan.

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

Foto di `public/foto/` berasal dari [Unsplash](https://unsplash.com/license) (gratis untuk komersial). Dipilih yang berlokasi di Indonesia menurut Unsplash. Itu foto ilustrasi, bukan murid atau guru Ngaji Space; ganti dengan foto sendiri kalau sudah ada.

## Batas kiriman

Satu alamat IP maksimal 5 pendaftaran per 10 menit. Hitungannya di memori tiap instans server, jadi di Cloudflare ini hanya menahan spam biasa. Untuk batas yang ketat, tambahkan Rate limiting rule di dashboard Cloudflare.

## Deploy ke Cloudflare

Cloudflare Workers, lewat adapter [OpenNext](https://opennext.js.org/cloudflare).

1. Dashboard Cloudflare > **Workers & Pages** > **Create** > hubungkan repo GitHub `Space-Ngaji`.
2. Nama project harus `space-ngaji` (sama dengan `wrangler.jsonc`). Build command `npm run build`, deploy command `npx wrangler deploy`.
3. Setelah deploy pertama: **Settings > Variables and Secrets**, tambahkan `SHEETS_WEBHOOK_URL` dan `SHEETS_WEBHOOK_SECRET` bertipe **Secret**.

Setiap push ke `main` akan ter-deploy otomatis. `npm run preview` menjalankan versi Cloudflare di komputer sendiri (di Windows tidak dijamin penuh).

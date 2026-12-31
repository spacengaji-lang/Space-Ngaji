# Ngaji Space Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Website empat halaman untuk Ngaji Space, dengan pendaftaran trial gratis yang tersimpan ke Google Sheet.

**Architecture:** Next.js App Router, halaman statis yang membaca data dari `data/`. Form trial memanggil server action yang memvalidasi lalu mengirim JSON ke web app Google Apps Script, yang menambah satu baris di Sheet.

**Tech Stack:** Next.js 16, React 19, TypeScript 5 (bukan 7), Tailwind CSS 4, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-31-ngaji-space-design.md`

## Global Constraints

- Semua teks antarmuka berbahasa Indonesia. Istilahnya hanya "Trial Gratis".
- Semua sesi 30 menit. Harga: 1 sesi Rp40.000; 4/8/12 sesi Rp140.000/260.000/360.000.
- Kalimat sisa sesi: "Sisa sesi pindah ke bulan depan dan berlaku 1 bulan tambahan."
- Tanpa testimoni, jumlah murid, atau klaim verifikasi karangan. Tanpa teks atau aset dari ngajiku.com dan betahngaji.id.
- Mobile dulu; harus baik di lebar 360 px dan 1280 px.
- Tanpa login, pembayaran, panel admin, atau database.
- `SHEETS_WEBHOOK_URL` dan `SHEETS_WEBHOOK_SECRET` hanya dibaca di server, tidak pernah berawalan `NEXT_PUBLIC_`, tidak masuk git.
- Warna: hijau `#1f4d3a`, krem `#faf6ec`, tinta `#1c2a23`.

## Review Focus

1. Apps Script membalas 200 berisi halaman HTML (salah setelan akses) atau `{ok:false}`: pendaftar melihat galat, bukan "berhasil". (Task 6)
2. Nomor WA ditulis `+62 812-3456-7890`, `0812.3456.7890`, atau `62812...`: diterima dan disimpan seragam. (Task 5)
3. Nama atau catatan diawali `=`, `+`, `-`, `@`: tersimpan sebagai teks, bukan rumus. (Task 6)
4. Tombol kirim ditekan dua kali di koneksi lambat: hanya satu baris. (Task 7)
5. Nama berisi spasi saja, catatan sangat panjang, atau pilihan di luar daftar yang dikirim langsung ke server: ditolak. (Task 5)

## File Structure

```
app/layout.tsx, globals.css, page.tsx
app/guru/page.tsx        app/harga/page.tsx
app/trial/page.tsx       app/trial/actions.ts
components/Header.tsx, Footer.tsx, TombolTrialMengambang.tsx,
           KartuGuru.tsx, DaftarGuru.tsx, TabelPaket.tsx, FormTrial.tsx
data/guru.ts, paket.ts, faq.ts, kontak.ts
lib/harga.ts, guru.ts, validasi.ts, sheet.ts
apps-script/Code.gs
tests/harga.test.ts, guru.test.ts, validasi.test.ts, sheet.test.ts,
      apps-script.test.ts, actions.test.ts
```

---

### Task 1: Kerangka proyek dan layout

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `vitest.config.ts`, `.gitignore`, `.env.example`, `app/layout.tsx`, `app/globals.css`, `app/page.tsx` (sementara), `components/Header.tsx`, `components/Footer.tsx`, `components/TombolTrialMengambang.tsx`, `data/kontak.ts`

**Interfaces:**
- Produces: alias `@/*` ke akar proyek; kelas Tailwind `hijau`, `krem`, `tinta`; `kontak: { waAdmin: string; email: string }` dan `linkWa(pesan: string): string` di `data/kontak.ts`.

- [ ] **Step 1: Siapkan proyek secara manual**

`create-next-app .` menolak nama folder berhuruf besar (`Space-Ngaji`), jadi tulis `package.json` sendiri: `name: "ngaji-space"`, script `dev`, `build`, `start`, `test` (`vitest run`). Pasang:

```bash
npm install next@^16 react@^19 react-dom@^19
npm install -D typescript@^5 @types/node @types/react @types/react-dom tailwindcss@^4 @tailwindcss/postcss@^4 vitest
```

`vitest.config.ts` harus mengenali alias `@/`. `.gitignore` memuat `node_modules`, `.next`, `.env*`, `!.env.example`.

- [ ] **Step 2: Layout**

`<html lang="id">`, warna didefinisikan lewat `@theme` di `globals.css`. Header: tulisan "Ngaji Space", tautan `/`, `/guru`, `/harga`, `/trial`; di bawah 768 px jadi tombol menu (`aria-expanded`, tertutup setelah pindah halaman). Tombol mengambang "Trial Gratis": hanya di bawah 768 px, tidak tampil di `/trial`, dan tidak menutupi isi footer. `waAdmin` contoh: `6280000000000`. `linkWa` menghasilkan `https://wa.me/<waAdmin>?text=<pesan ter-encode>`.

- [ ] **Step 3: Verifikasi**

Run: `npm run build`
Expected: build berhasil tanpa galat.

- [ ] **Step 4: Commit** `chore: kerangka Next.js dan layout`

### Task 2: Harga

**Files:**
- Create: `data/paket.ts`, `lib/harga.ts`, `components/TabelPaket.tsx`, `app/harga/page.tsx`
- Test: `tests/harga.test.ts`

**Interfaces:**
- Produces: `type Paket = { id: string; nama: string; sesi: number; harga: number; bulanan: boolean }`; `paket: Paket[]`; `perSesi(p: Paket): number`; `formatRupiah(n: number): string`; `<TabelPaket />`.

- [ ] **Step 1: Tulis tes**

```ts
expect(paket.map(p => [p.sesi, p.harga])).toEqual([[1,40000],[4,140000],[8,260000],[12,360000]]);
expect(paket.map(perSesi)).toEqual([40000,35000,32500,30000]);
expect(formatRupiah(32500)).toBe("Rp32.500");
```

- [ ] **Step 2:** `npm test` gagal (modul belum ada).
- [ ] **Step 3: Implementasi.** Halaman `/harga`: kartu satu kolom di HP, empat kolom di desktop, harga per sesi, "30 menit per sesi", kalimat sisa sesi, keterangan bahwa setelahnya hangus, tombol "Coba Trial Gratis" ke `/trial`.
- [ ] **Step 4:** `npm test` lulus.
- [ ] **Step 5: Commit** `feat: halaman harga`

### Task 3: Profil guru

**Files:**
- Create: `data/guru.ts`, `lib/guru.ts`, `components/KartuGuru.tsx`, `components/DaftarGuru.tsx`, `app/guru/page.tsx`
- Test: `tests/guru.test.ts`

**Interfaces:**
- Produces: `type Gender = "ustadz" | "ustadzah"`; `type Guru = { id: string; nama: string; gender: Gender; latar: string; fokus: ("pemula"|"kelancaran")[]; waktu: ("pagi"|"siang"|"sore"|"malam")[] }`; `guru: Guru[]`; `filterGuru(daftar: Guru[], filter: "semua" | Gender): Guru[]`; `<KartuGuru guru={Guru} />`.

- [ ] **Step 1: Tulis tes**

```ts
expect(guru).toHaveLength(6);
expect(filterGuru(guru, "semua")).toHaveLength(6);
expect(filterGuru(guru, "ustadz")).toHaveLength(3);
expect(filterGuru(guru, "ustadzah").every(g => g.gender === "ustadzah")).toBe(true);
```

- [ ] **Step 2:** `npm test` gagal.
- [ ] **Step 3: Implementasi.** Avatar inisial, tanpa foto. Halaman memuat keterangan "Data guru masih contoh." Nama diberi tanda "(contoh)".
- [ ] **Step 4:** `npm test` lulus.
- [ ] **Step 5: Commit** `feat: halaman profil guru`

### Task 4: Beranda

**Files:**
- Create: `data/faq.ts`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `guru`, `<KartuGuru />`, `<TabelPaket />`.
- Produces: `faq: { tanya: string; jawab: string }[]`.

- [ ] **Step 1: Implementasi** delapan bagian sesuai urutan di spec, bagian "Beranda". Cuplikan guru: tiga pertama. FAQ memakai `<details>`, lima topik: durasi, perangkat, pilihan ustadz/ustadzah, sisa sesi, trial.
- [ ] **Step 2: Verifikasi.** `npm run build` berhasil.
- [ ] **Step 3: Commit** `feat: beranda`

### Task 5: Validasi form

**Files:**
- Create: `lib/validasi.ts`
- Test: `tests/validasi.test.ts`

**Interfaces:**
- Produces:
  - `type DataTrial = { nama: string; wa: string; usia: number; gender: "laki-laki"|"perempuan"; level: "nol"|"lancar"; waktu: "pagi"|"siang"|"sore"|"malam"; catatan: string }`
  - `type Errors = Partial<Record<keyof DataTrial, string>>`
  - `normalisasiWa(teks: string): string | null`
  - `validasiTrial(input: Record<string, unknown>): { ok: true; data: DataTrial } | { ok: false; errors: Errors }`

Aturan: `nama` 2–60 karakter setelah trim; `wa` hasil normalisasi cocok `^628\d{7,11}$`; `usia` bilangan bulat 5–100; `catatan` maksimal 500 karakter.

- [ ] **Step 1: Tulis tes**

```ts
const sah = { nama: " Contoh ", wa: "081234567890", usia: "27", gender: "perempuan", level: "nol", waktu: "malam", catatan: "" };
for (const w of ["+62 812-3456-7890", "0812.3456.7890", "6281234567890", "081234567890"])
  expect(normalisasiWa(w)).toBe("6281234567890");
for (const w of ["12345", "0212345678", "08abc", ""]) expect(normalisasiWa(w)).toBeNull();
expect(validasiTrial(sah)).toMatchObject({ ok: true, data: { nama: "Contoh", usia: 27, wa: "6281234567890" } });
for (const usia of ["18", "55"]) expect(validasiTrial({ ...sah, usia }).ok).toBe(true);
for (const [k, v] of [["nama","   "],["usia","27.5"],["usia","abc"],["gender","x"],["level",""],["waktu","subuh"],["catatan","a".repeat(501)]])
  expect(validasiTrial({ ...sah, [k]: v })).toMatchObject({ ok: false, errors: { [k]: expect.any(String) } });
expect(Object.keys((validasiTrial({}) as { errors: object }).errors)).toEqual(["nama","wa","usia","gender","level","waktu"]);
```

- [ ] **Step 2:** `npm test` gagal.
- [ ] **Step 3: Implementasi** tanpa pustaka tambahan. Pesan galat berbahasa Indonesia.
- [ ] **Step 4:** `npm test` lulus.
- [ ] **Step 5: Commit** `feat: validasi form trial`

### Task 6: Kirim ke Google Sheet

**Files:**
- Create: `lib/sheet.ts`, `app/trial/actions.ts`, `apps-script/Code.gs`, `README.md`
- Test: `tests/sheet.test.ts`, `tests/apps-script.test.ts`, `tests/actions.test.ts`

**Interfaces:**
- Consumes: `DataTrial`, `Errors`, `validasiTrial`.
- Produces:
  - `kirimKeSheet(data: DataTrial, opsi?: { env?: Record<string,string|undefined>; fetchFn?: typeof fetch }): Promise<boolean>`
  - `type HasilTrial = { status: "sukses" } | { status: "invalid"; errors: Errors } | { status: "gagal" }`
  - `daftarTrial(form: FormData): Promise<HasilTrial>` (`"use server"`)

Kontrak HTTP: `POST` JSON `{ secret, data }`; balasan `{ ok: boolean }`.

- [ ] **Step 1: Tulis tes `kirimKeSheet`** (dengan `fetchFn` palsu):
  - balasan `{ok:true}` → `true`, dan body berisi `secret` serta `data`
  - `{ok:false}`, status 500, body `"<html>"`, atau fetch melempar galat → `false`
  - env kosong dan `NODE_ENV: "development"` → `true`, fetch tidak dipanggil, data dicetak ke log
  - env kosong dan `NODE_ENV: "production"` → `false`
- [ ] **Step 2: Tulis tes Apps Script.** Muat `Code.gs` dengan `node:vm`, dengan `SpreadsheetApp`, `PropertiesService`, dan `ContentService` palsu:
  - secret salah atau body bukan JSON → `{ok:false}`, tidak ada baris
  - secret benar → satu baris: waktu daftar, nama, wa, usia, gender, level, waktu, catatan
  - nama `"=1+1"` dan catatan `"@x"` tersimpan sebagai `"'=1+1"` dan `"'@x"`; wa selalu diawali `'`
  - sheet "Trial" belum ada → dibuat dengan baris judul
- [ ] **Step 3: Tulis tes `daftarTrial`** (mock `@/lib/sheet`): isian salah → `invalid` tanpa mengirim; kolom jebakan `website` terisi → `sukses` tanpa mengirim; kirim gagal → `gagal`; sah → `sukses`.
- [ ] **Step 4:** `npm test` gagal.
- [ ] **Step 5: Implementasi.** Batas waktu `AbortSignal.timeout(10_000)`. Apps Script membaca secret dari Script Properties `SECRET` dan menulis lewat `doPost(e)`. `README.md`: cara menjalankan, lalu pemasangan Sheet (buat Sheet, buka Extensions > Apps Script, tempel `Code.gs`, isi properti `SECRET`, Deploy > Web app, "Execute as: Me", "Who has access: Anyone", salin URL ke `.env.local`).
- [ ] **Step 6:** `npm test` lulus.
- [ ] **Step 7: Commit** `feat: simpan pendaftaran trial ke Google Sheet`

### Task 7: Halaman trial dan cek akhir

**Files:**
- Create: `components/FormTrial.tsx`, `app/trial/page.tsx`

**Interfaces:**
- Consumes: `daftarTrial`, `HasilTrial`, `linkWa`.

- [ ] **Step 1: Implementasi.** Kirim lewat `onSubmit` + `preventDefault` + `startTransition`, **bukan** `<form action>`, karena React 19 mengosongkan form setelah action sehingga isian hilang saat galat. Tombol nonaktif dan bertuliskan "Mengirim..." selama menunggu. Galat tampil di bawah isian terkait. Status `gagal` atau action melempar galat: pesan plus tautan WhatsApp admin. Kolom `website` disembunyikan dari pengguna dan pembaca layar. Sertakan keterangan privasi dari spec.
- [ ] **Step 2: Verifikasi otomatis.** `npm test && npm run build` lulus.
- [ ] **Step 3: Verifikasi di browser** (`npm run dev`) pada 360 px dan 1280 px: keempat halaman tanpa geser horizontal; menu HP berfungsi; isian salah memunculkan pesan dan isian lain tetap ada; klik ganda tombol kirim menghasilkan satu catatan log; isian sah menampilkan pesan berhasil. Jika tidak ada alat browser, laporkan bagian ini belum diverifikasi.
- [ ] **Step 4: Commit** `feat: halaman daftar trial gratis`

**Masih harus dilakukan pemilik:** memasang Sheet sesuai README, lalu mengirim satu pendaftaran percobaan dan memeriksa barisnya. Ganti nomor WA admin contoh.

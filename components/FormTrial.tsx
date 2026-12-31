"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { daftarTrial, type HasilTrial } from "@/app/trial/actions";
import { linkWa } from "@/data/kontak";
import { bacaPrefill } from "@/lib/saran";
import type { Errors } from "@/lib/validasi";

const kotak = "mt-1 block min-h-12 w-full rounded-3xl border border-batas bg-transparent px-5 text-base placeholder:text-redup/70 aria-[invalid=true]:border-galat";

function Galat({ id, pesan }: { id: keyof Errors; pesan?: string }) {
  return pesan ? <p id={`galat-${id}`} className="mt-1 text-sm font-semibold text-galat">{pesan}</p> : null;
}

const atribut = (nama: keyof Errors, errors: Errors) => ({
  name: nama,
  "aria-required": nama === "catatan" ? undefined : true,
  "aria-invalid": errors[nama] ? true : undefined,
  "aria-describedby": errors[nama] ? `galat-${nama}` : undefined,
});

function Pilihan({ nama, judul, opsi, errors }: { nama: "gender" | "level" | "waktu"; judul: string; opsi: [string, string][]; errors: Errors }) {
  return (
    <fieldset
      role="radiogroup"
      aria-required="true"
      aria-invalid={errors[nama] ? true : undefined}
      aria-describedby={errors[nama] ? `galat-${nama}` : undefined}
    >
      <legend className="font-semibold">{judul}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {opsi.map(([nilai, label]) => (
          <label key={nilai} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-batas px-5 has-checked:border-kobalt has-checked:bg-kobalt has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-tinta">
            <input type="radio" name={nama} value={nilai} className="sr-only" />
            {label}
          </label>
        ))}
      </div>
      <Galat id={nama} pesan={errors[nama]} />
    </fieldset>
  );
}

export default function FormTrial() {
  const [hasil, setHasil] = useState<HasilTrial | null>(null);
  const [mengirim, setMengirim] = useState(false);
  const terkunci = useRef(false); // menahan klik ganda sebelum tombol sempat nonaktif
  const kirimanId = useRef(""); // sama untuk setiap percobaan ulang, agar Sheet tidak menulis baris dobel
  // Sebelum JavaScript siap, tombol nonaktif: kiriman bawaan browser akan hilang dan menaruh data di URL.
  const [siap, setSiap] = useState(false);
  useEffect(() => {
    setSiap(true);
    // Pilihan dari beranda (misalnya ?waktu=malam) langsung tercentang.
    for (const [nama, nilai] of Object.entries(bacaPrefill(window.location.search))) {
      const radio = form.current?.querySelector<HTMLInputElement>(`input[name="${nama}"][value="${nilai}"]`);
      if (radio) radio.checked = true;
    }
  }, []);
  const form = useRef<HTMLFormElement>(null);
  const sukses = useRef<HTMLDivElement>(null);
  const peringatan = useRef<HTMLParagraphElement>(null);
  const errors = hasil?.status === "invalid" ? hasil.errors : {};

  useEffect(() => {
    if (hasil?.status === "sukses") sukses.current?.focus();
    if (hasil?.status === "gagal" || hasil?.status === "dibatasi") peringatan.current?.focus();
    if (hasil?.status === "invalid") {
      const salah = form.current?.querySelector<HTMLElement>("[aria-invalid=true]");
      (salah?.matches("fieldset") ? salah.querySelector("input") : salah)?.focus();
    }
  }, [hasil]);

  // onSubmit, bukan <form action>: React mengosongkan form setelah action sehingga isian hilang saat galat.
  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (terkunci.current) return;
    terkunci.current = true;
    setMengirim(true);
    setHasil(null); // pesan lama tidak ikut tampil selama mencoba lagi
    const data = new FormData(e.currentTarget);
    kirimanId.current ||= `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
    data.set("kirimanId", kirimanId.current);
    startTransition(async () => {
      try {
        setHasil(await daftarTrial(data));
      } catch {
        setHasil({ status: "gagal" });
      } finally {
        terkunci.current = false;
        setMengirim(false);
      }
    });
  }

  if (hasil?.status === "sukses") {
    return (
      <div ref={sukses} tabIndex={-1} role="status" className="rounded-xl border border-tinta/40 p-6">
        <h2 className="text-xl font-semibold">Pendaftaran terkirim.</h2>
        <p className="mt-2 text-redup">Admin akan menghubungi kamu lewat WhatsApp untuk menyepakati jadwal Trial Gratis.</p>
      </div>
    );
  }

  return (
    <form ref={form} onSubmit={kirim} noValidate className="space-y-6">
      <div>
        <label htmlFor="nama" className="font-semibold">Nama</label>
        <input id="nama" autoComplete="name" maxLength={60} className={kotak} {...atribut("nama", errors)} />
        <Galat id="nama" pesan={errors.nama} />
      </div>
      <div>
        <label htmlFor="wa" className="font-semibold">Nomor WhatsApp</label>
        <input id="wa" type="tel" inputMode="tel" autoComplete="tel" placeholder="081234567890" className={kotak} {...atribut("wa", errors)} />
        <Galat id="wa" pesan={errors.wa} />
      </div>
      <div>
        <label htmlFor="usia" className="font-semibold">Usia</label>
        <input id="usia" inputMode="numeric" maxLength={3} className={`${kotak} max-w-28`} {...atribut("usia", errors)} />
        <Galat id="usia" pesan={errors.usia} />
      </div>
      <Pilihan nama="gender" judul="Jenis kelamin" errors={errors} opsi={[["laki-laki", "Laki-laki"], ["perempuan", "Perempuan"]]} />
      <Pilihan nama="level" judul="Kemampuan sekarang" errors={errors} opsi={[["nol", "Mulai dari nol"], ["lancar", "Sudah bisa, mau lancar"]]} />
      <Pilihan nama="waktu" judul="Waktu yang cocok" errors={errors} opsi={[["pagi", "Pagi"], ["siang", "Siang"], ["sore", "Sore"], ["malam", "Malam"]]} />
      <div>
        <label htmlFor="catatan" className="font-semibold">Catatan <span className="font-normal text-redup">(opsional)</span></label>
        <textarea id="catatan" rows={3} maxLength={500} className={`${kotak} py-2`} {...atribut("catatan", errors)} />
        <Galat id="catatan" pesan={errors.catatan} />
      </div>
      <div aria-hidden className="hidden">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      {hasil?.status === "gagal" && (
        <p ref={peringatan} tabIndex={-1} role="alert" className="rounded-xl border border-galat p-4 text-galat">
          Pendaftaran belum terkirim. Coba lagi, atau{" "}
          <a className="font-semibold underline" href={linkWa("Assalamu'alaikum, saya mau daftar Trial Gratis Ngaji Space.")}>
            hubungi admin lewat WhatsApp
          </a>.
        </p>
      )}
      {hasil?.status === "dibatasi" && (
        <p ref={peringatan} tabIndex={-1} role="alert" className="rounded-xl border border-galat p-4 text-galat">
          Terlalu banyak percobaan. Tunggu sekitar 10 menit, lalu coba lagi.
        </p>
      )}
      {hasil?.status === "invalid" && <p role="alert" className="sr-only">Ada isian yang perlu diperbaiki.</p>}

      <div>
        <button type="submit" disabled={!siap || mengirim} className="tombol tombol-aksen w-full">
          {mengirim ? "Mengirim..." : "Daftar Trial Gratis"}
        </button>
        <noscript>
          <p className="mt-3 font-semibold">
            Form ini butuh JavaScript. Daftar lewat{" "}
            <a className="tautan" href={linkWa("Assalamu'alaikum, saya mau daftar Trial Gratis Ngaji Space.")}>WhatsApp admin</a>.
          </p>
        </noscript>
        <p className="mt-3 text-sm text-redup">Data kamu hanya dipakai untuk menghubungi soal Trial Gratis.</p>
      </div>
    </form>
  );
}

import { beforeEach, expect, test, vi } from "vitest";
import { daftarTrial } from "@/app/trial/actions";
import { kirimKeSheet } from "@/lib/sheet";

vi.mock("@/lib/sheet", () => ({ kirimKeSheet: vi.fn() }));
const kirim = vi.mocked(kirimKeSheet);

let alamat = "1.1.1.1";
let nomor = 0;
let ipCloudflare = "";
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-forwarded-for": alamat, ...(ipCloudflare && { "cf-connecting-ip": ipCloudflare }) }) }));

const form = (ubah: Record<string, string> = {}) => {
  const f = new FormData();
  const isi = { nama: "Contoh", wa: "081234567890", usia: "27", gender: "perempuan", level: "nol", waktu: "malam", catatan: "", website: "", ...ubah };
  for (const [k, v] of Object.entries(isi)) f.set(k, v);
  return f;
};

beforeEach(() => {
  kirim.mockReset();
  alamat = `10.0.0.${++nomor}`;
});

test("isian salah tidak dikirim", async () => {
  expect(await daftarTrial(form({ wa: "1" }))).toMatchObject({ status: "invalid", errors: { wa: expect.any(String) } });
  expect(kirim).not.toHaveBeenCalled();
});

test("kolom jebakan terisi: pura-pura sukses", async () => {
  expect(await daftarTrial(form({ website: "http://spam" }))).toEqual({ status: "sukses" });
  expect(kirim).not.toHaveBeenCalled();
});

test("hasil kirim menentukan status", async () => {
  kirim.mockResolvedValueOnce(false).mockResolvedValueOnce(true);
  expect(await daftarTrial(form())).toEqual({ status: "gagal" });
  expect(await daftarTrial(form())).toEqual({ status: "sukses" });
  expect(kirim).toHaveBeenLastCalledWith(expect.objectContaining({ wa: "6281234567890" }), expect.anything());
});

test("id kiriman diteruskan ke Sheet, id aneh dibuang", async () => {
  kirim.mockResolvedValue(true);
  await daftarTrial(form({ kirimanId: "abc12345" }));
  expect(kirim).toHaveBeenLastCalledWith(expect.anything(), { id: "abc12345" });
  await daftarTrial(form({ kirimanId: "<x>" }));
  expect(kirim).toHaveBeenLastCalledWith(expect.anything(), { id: undefined });
});

test("kiriman keenam dari alamat yang sama dibatasi", async () => {
  kirim.mockResolvedValue(true);
  for (let i = 0; i < 5; i++) expect(await daftarTrial(form())).toEqual({ status: "sukses" });
  expect(await daftarTrial(form())).toEqual({ status: "dibatasi" });
  expect(kirim).toHaveBeenCalledTimes(5);
});

test("di Cloudflare, alamat dibaca dari cf-connecting-ip, bukan header yang bisa dipalsukan", async () => {
  kirim.mockResolvedValue(true);
  ipCloudflare = "203.0.113.9";
  for (let i = 0; i < 5; i++) {
    alamat = `palsu-${i}`;
    expect(await daftarTrial(form())).toEqual({ status: "sukses" });
  }
  alamat = "palsu-6";
  expect(await daftarTrial(form())).toEqual({ status: "dibatasi" });
  ipCloudflare = "";
});

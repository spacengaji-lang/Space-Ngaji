import { afterEach, expect, test, vi } from "vitest";
import { kirimKeSheet } from "@/lib/sheet";
import type { DataTrial } from "@/lib/validasi";

const data: DataTrial = { nama: "Contoh", wa: "6281234567890", usia: 27, gender: "perempuan", level: "nol", waktu: "malam", catatan: "" };
const env = { SHEETS_WEBHOOK_URL: "https://sheet.invalid/exec", SHEETS_WEBHOOK_SECRET: "rahasia" };
const balas = (body: string, status = 200) => vi.fn(async () => new Response(body, { status }));

afterEach(() => vi.restoreAllMocks());

test("sukses mengirim secret dan data", async () => {
  const fetchFn = balas('{"ok":true}');
  expect(await kirimKeSheet(data, { env, fetchFn })).toBe(true);
  const [url, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
  expect(url).toBe(env.SHEETS_WEBHOOK_URL);
  expect(init.method).toBe("POST");
  expect(JSON.parse(init.body as string)).toEqual({ secret: "rahasia", data });
});

test("id kiriman ikut dikirim", async () => {
  const fetchFn = balas('{"ok":true}');
  await kirimKeSheet(data, { env, fetchFn, id: "abc12345" });
  const [, init] = fetchFn.mock.calls[0] as unknown as [string, RequestInit];
  expect(JSON.parse(init.body as string).id).toBe("abc12345");
});

test.each([['{"ok":false}', 200], ['{"ok":true}', 500], ["<html>Masuk</html>", 200], ["null", 200]])(
  "balasan %s (%i) dianggap gagal", async (body, status) => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await kirimKeSheet(data, { env, fetchFn: balas(body, status) })).toBe(false);
  });

test("fetch melempar galat dianggap gagal", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  const fetchFn = vi.fn(async () => { throw new Error("timeout"); });
  expect(await kirimKeSheet(data, { env, fetchFn })).toBe(false);
});

test("tanpa env saat pengembangan: dicetak ke log, dianggap berhasil", async () => {
  const log = vi.spyOn(console, "log").mockImplementation(() => {});
  const fetchFn = balas("{}");
  expect(await kirimKeSheet(data, { env: { NODE_ENV: "development" }, fetchFn })).toBe(true);
  expect(fetchFn).not.toHaveBeenCalled();
  expect(log).toHaveBeenCalledWith(expect.any(String), data);
});

test("tanpa env di produksi: gagal", async () => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  expect(await kirimKeSheet(data, { env: { NODE_ENV: "production" }, fetchFn: balas("{}") })).toBe(false);
});

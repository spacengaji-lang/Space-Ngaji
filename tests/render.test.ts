import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import FormTrial from "@/components/FormTrial";
import TabelPaket from "@/components/TabelPaket";

test("sebelum JavaScript siap, form tidak bisa dikirim dan menawarkan WhatsApp", () => {
  const html = renderToStaticMarkup(createElement(FormTrial));
  expect(html).toMatch(/<button[^>]*type="submit"[^>]*disabled=""/);
  expect(html).toMatch(/<noscript>.*wa\.me.*<\/noscript>/);
});

test("halaman harga punya tombol trial di tiap paket", () => {
  const html = renderToStaticMarkup(createElement(TabelPaket, { denganTombol: true }));
  expect(html.match(/href="\/trial"/g)).toHaveLength(4);
  expect(html).toContain('aria-label="Coba Trial Gratis: 8 sesi per bulan"');
});

test("cuplikan harga di beranda tanpa tombol", () => {
  expect(renderToStaticMarkup(createElement(TabelPaket))).not.toContain('href="/trial"');
});

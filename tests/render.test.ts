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
  expect(html).toContain('aria-label="Coba Trial Gratis: Bulanan 8 sesi"');
});

test("cuplikan harga di beranda tanpa tombol", () => {
  expect(renderToStaticMarkup(createElement(TabelPaket))).not.toContain('href="/trial"');
});

test("nama paket Satuan dan Bulanan tampil", () => {
  const html = renderToStaticMarkup(createElement(TabelPaket));
  expect(html).toContain("Satuan");
  expect(html.match(/Bulanan/g)).toHaveLength(3);
});

test("pilihan radio dikenali sebagai grup wajib", () => {
  const html = renderToStaticMarkup(createElement(FormTrial));
  expect(html.match(/role="radiogroup"[^>]*aria-required="true"|aria-required="true"[^>]*role="radiogroup"/g)).toHaveLength(3);
  expect(html.match(/<input[^>]*aria-required="true"/g)).toHaveLength(3);
});

// Tempel ke Extensions > Apps Script pada Google Sheet. Lihat README.
var JUDUL = ["Waktu daftar", "Nama", "WhatsApp", "Usia", "Jenis kelamin", "Kemampuan", "Waktu cocok", "Catatan"];

function doPost(e) {
  var isi;
  try {
    isi = JSON.parse(e.postData.contents);
  } catch (err) {
    return balas(false);
  }
  var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  if (!secret || !isi || isi.secret !== secret || !isi.data) return balas(false);

  var d = isi.data;
  var kunci = LockService.getScriptLock();
  kunci.waitLock(5000);
  try {
    // Pengulangan kiriman yang sama (misalnya setelah waktu habis) tidak menambah baris.
    var cache = CacheService.getScriptCache();
    var sidik = JSON.stringify(d);
    if (isi.id && cache.get(isi.id) === sidik) return balas(true);
    var buku = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = buku.getSheetByName("Trial");
    if (!sheet) {
      sheet = buku.insertSheet("Trial");
      sheet.appendRow(JUDUL);
    }
    sheet.appendRow([new Date(), aman(d.nama), aman(d.wa), d.usia, aman(d.gender), aman(d.level), aman(d.waktu), aman(d.catatan)]);
    if (isi.id) cache.put(isi.id, sidik, 21600);
  } finally {
    kunci.releaseLock();
  }
  return balas(true);
}

// Tanda petik di depan membuat Sheet menyimpannya sebagai teks: bukan rumus, angka, atau tanggal.
function aman(v) {
  var s = String(v == null ? "" : v);
  return s ? "'" + s : "";
}

function balas(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

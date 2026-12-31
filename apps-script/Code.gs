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
    var buku = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = buku.getSheetByName("Trial");
    if (!sheet) {
      sheet = buku.insertSheet("Trial");
      sheet.appendRow(JUDUL);
    }
    // Tanda petik di depan nomor menjaga Sheet tidak mengubahnya jadi angka.
    sheet.appendRow([new Date(), aman(d.nama), "'" + d.wa, d.usia, aman(d.gender), aman(d.level), aman(d.waktu), aman(d.catatan)]);
  } finally {
    kunci.releaseLock();
  }
  return balas(true);
}

// Teks yang mirip rumus disimpan sebagai teks biasa.
function aman(v) {
  var s = String(v == null ? "" : v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function balas(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
}

/**
 * RUANG RAPOR - Server (Google Apps Script)
 * Deploy: Aplikasi web | Jalankan sebagai: Saya | Akses: Siapa saja
 * Tab (nama harus persis): Daftar Peserta Didik | Daftar guru | Daftar tendik | Akun | Data Rapor | Riwayat
 */

var SH = {
  PD: 'Daftar Peserta Didik', GURU: 'Daftar guru', TENDIK: 'Daftar tendik',
  AKUN: 'Akun', RAPOR: 'Data Rapor', LOG: 'Riwayat'
};
var ID_SPREADSHEET = '';   // ISI HANYA jika data ada di spreadsheet lain dari tempat script ini
var TZ = 'Asia/Jakarta';
var KAB = 'Kab.Bekasi', PROV = 'JAWA BARAT';
var CHUNK = 30000;
var SESI_DETIK = 21600;
var MAKS_GAGAL = 5, KUNCI_DETIK = 600;
var BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var ROMAWI = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];

/* ===== ENTRY POINT ===== */

function doGet(e) {
  var admin = e && e.parameter && e.parameter.page === 'admin';
  var url = ScriptApp.getService().getUrl(), html;
  try { html = HtmlService.createHtmlOutputFromFile(admin ? 'Admin' : 'Index').getContent(); }
  catch (err) { return json_({ ok: true, app: 'Ruang Rapor API', info: 'File ' + (admin ? 'Admin' : 'Index') + '.html tidak ada di project ini.' }); }
  html = html.replace("const API_BAWAAN='';", "const API_BAWAAN='" + url + "';").replace("const API_URL='';", "const API_URL='" + url + "';");
  return HtmlService.createHtmlOutput(html).setTitle(admin ? 'Admin Ruang Rapor' : 'Ruang Rapor')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  var req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return json_({ err: 'format', msg: 'Permintaan tidak valid.' }); }
  try {
    switch (req.act) {
      case 'login':    return json_(login_(req));
      case 'sesi':     return json_(sesi_(req));
      case 'logout':   CacheService.getScriptCache().remove('sesi_' + req.token); return json_({ ok: true });
      case 'muat':     return json_(muat_(req));
      case 'simpan':   return json_(simpan_(req));
      case 'gantiPin': return json_(gantiPin_(req));
      case 'a_ringkas':    return json_(aRingkas_(req));
      case 'a_riwayat':    return json_(aRiwayat_(req));
      case 'a_akun':       return json_(aAkun_(req));
      case 'a_akunSimpan': return json_(aAkunSimpan_(req));
      case 'a_akunHapus':  return json_(aAkunHapus_(req));
      case 'a_baca':       return json_(aBaca_(req));
      case 'a_sel':        return json_(aSel_(req));
      case 'a_tambah':     return json_(aTambah_(req));
      case 'a_hapus':      return json_(aHapus_(req));
      default:         return json_({ err: 'act', msg: 'Aksi tidak dikenal.' });
    }
  } catch (err) {
    if (err && err.kode) return json_({ err: err.kode, msg: err.pesan });
    return json_({ err: 'server', msg: String(err && err.message || err) });
  }
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function gagal_(kode, pesan) { var e = new Error(pesan); e.kode = kode; e.pesan = pesan; throw e; }

/* ===== UTIL ===== */

function ss_() {
  var ss = ID_SPREADSHEET ? SpreadsheetApp.openById(ID_SPREADSHEET) : SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) gagal_('tab', 'Spreadsheet tidak terhubung. Isi ID_SPREADSHEET di bagian atas Code.gs.');
  return ss;
}
function sheet_(nama) {
  var sh = ss_().getSheetByName(nama);
  if (!sh) gagal_('tab', 'Tab "' + nama + '" tidak ditemukan di spreadsheet.');
  return sh;
}
function s_(v) {
  if (v === null || v === undefined) return '';
  if (v instanceof Date) return Utilities.formatDate(v, TZ, 'yyyy-MM-dd');
  return String(v).trim();
}
function sekarang_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'); }
function tcase_(t) {
  return s_(t).toLowerCase().replace(/(^|[\s.\-'(\/])([a-z\u00e0-\u024f])/g, function (m, a, b) { return a + b.toUpperCase(); });
}
function tanggalIndo_(v) {
  var t = s_(v), m = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!m) { m = t.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})/); if (m) m = [0, m[3], m[2], m[1]]; }
  if (!m) return t;
  return parseInt(m[3], 10) + ' ' + BULAN[parseInt(m[2], 10) - 1] + ' ' + m[1];
}
function barisAkhirA_(sh) {
  var n = Math.max(sh.getLastRow(), 1), v = sh.getRange(1, 1, n, 1).getValues();
  for (var i = v.length - 1; i >= 0; i--) if (s_(v[i][0]) !== '') return i + 1;
  return 1;
}
function siapkanBaris_(sh, awal, jumlah) {
  var perlu = awal + jumlah - 1, ada = sh.getMaxRows();
  if (perlu > ada) sh.insertRowsAfter(ada, perlu - ada);
}
function catat_(user, aksi, ket) {
  try {
    var sh = sheet_(SH.LOG), r = sh.getLastRow() + 1;
    siapkanBaris_(sh, r, 1);
    sh.getRange(r, 1, 1, 4).setNumberFormat('@').setValues([[sekarang_(), user ? user.nama : '-', aksi, ket || '']]);
  } catch (e) { /* riwayat tidak boleh menggagalkan proses utama */ }
}

/* ===== AKUN & SESI ===== */

function bacaAkun_() {
  var sh = sheet_(SH.AKUN), n = barisAkhirA_(sh), out = [];
  if (n < 2) return out;
  var v = sh.getRange(2, 1, n - 1, 5).getValues();
  for (var i = 0; i < v.length; i++) {
    if (s_(v[i][0]) === '') continue;
    out.push({ baris: i + 2, nip: s_(v[i][0]), nama: s_(v[i][1]), peran: s_(v[i][2]) || 'Wali Kelas', kelas: s_(v[i][3]), pin: s_(v[i][4]) });
  }
  return out;
}

function userInfo_(a) { return { nip: a.nip, nama: a.nama, peran: a.peran, kelas: a.peran === 'Guru PAI' ? '' : a.kelas }; }

function login_(req) {
  var nip = s_(req.nip), pin = s_(req.pin), cache = CacheService.getScriptCache(), kk = 'gagal_' + nip;
  if (!nip || !pin) gagal_('login', 'NIP dan PIN wajib diisi.');
  var jml = parseInt(cache.get(kk) || '0', 10);
  if (jml >= MAKS_GAGAL) gagal_('kunci', 'Terlalu banyak percobaan salah. Coba lagi 10 menit lagi.');
  var akun = bacaAkun_(), a = null;
  for (var i = 0; i < akun.length; i++) if (akun[i].nip === nip && akun[i].pin === pin) { a = akun[i]; break; }
  if (!a) { cache.put(kk, String(jml + 1), KUNCI_DETIK); gagal_('login', 'NIP atau PIN salah.'); }
  if (a.peran === 'Wali Kelas' && !a.kelas) gagal_('kelas', 'Akun ini belum dikaitkan ke kelas. Hubungi admin (isi kolom Kelas di tab Akun).');
  cache.remove(kk);
  var token = Utilities.getUuid() + Utilities.getUuid().replace(/-/g, '');
  cache.put('sesi_' + token, JSON.stringify(userInfo_(a)), SESI_DETIK);
  catat_(a, 'Masuk', '');
  return { ok: true, token: token, user: userInfo_(a), kelasList: kelasUntuk_(a) };
}

function auth_(token) {
  var raw = token ? CacheService.getScriptCache().get('sesi_' + token) : null;
  if (!raw) gagal_('sesi', 'Sesi berakhir. Silakan masuk lagi.');
  var u = JSON.parse(raw);
  var akun = bacaAkun_();
  for (var i = 0; i < akun.length; i++) if (akun[i].nip === u.nip) return userInfo_(akun[i]);
  gagal_('sesi', 'Akun tidak ditemukan lagi.');
}

function sesi_(req) {
  var u = auth_(req.token);
  return { ok: true, user: u, kelasList: kelasUntuk_(u) };
}

function kelasUntuk_(u) { return u.peran !== 'Wali Kelas' ? daftarRombel_() : [u.kelas]; }

function gantiPin_(req) {
  var u = auth_(req.token), lama = s_(req.lama), baru = s_(req.baru);
  if (!/^\d{4,8}$/.test(baru)) gagal_('pin', 'PIN baru harus 4-8 angka.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var akun = bacaAkun_(), sh = sheet_(SH.AKUN);
    for (var i = 0; i < akun.length; i++) if (akun[i].nip === u.nip) {
      if (akun[i].pin !== lama) gagal_('pin', 'PIN lama salah.');
      sh.getRange(akun[i].baris, 5).setNumberFormat('@').setValue(baru);
      catat_(u, 'Ganti PIN', '');
      return { ok: true };
    }
  } finally { lock.releaseLock(); }
  gagal_('sesi', 'Akun tidak ditemukan.');
}

/* ===== PESERTA DIDIK ===== */

var KOL_ROMBEL = 42;

function bacaPD_() {
  var sh = sheet_(SH.PD), last = sh.getLastRow(), lc = Math.max(sh.getLastColumn(), 66);
  var h = sh.getRange(5, 1, 1, 6).getValues()[0];
  if (s_(h[1]) !== 'Nama' || s_(h[4]) !== 'NISN') gagal_('format', 'Format tab "Daftar Peserta Didik" tidak sesuai file Dapodik (header baris 5).');
  if (last < 7) return [];
  var v = sh.getRange(7, 1, last - 6, lc).getValues(), out = [];
  for (var i = 0; i < v.length; i++) if (s_(v[i][1]) !== '') out.push(v[i]);
  return out;
}

function daftarRombel_() {
  var v = bacaPD_(), seen = {}, out = [];
  for (var i = 0; i < v.length; i++) { var k = s_(v[i][KOL_ROMBEL]); if (k && !seen[k]) { seen[k] = 1; out.push(k); } }
  out.sort(function (a, b) { return a < b ? -1 : a > b ? 1 : 0; });
  return out;
}

function idSiswa_(r) {
  var nisn = s_(r[4]), nipd = s_(r[2]), nik = s_(r[7]);
  return nisn || (nipd ? 'NIPD' + nipd : (nik ? 'NIK' + nik : 'NAMA' + s_(r[1]).toLowerCase()));
}

// 20 kolom sesuai aplikasi guru
function barisSiswa_(r) {
  var nama = tcase_(r[1]), jalan = s_(r[9]), rt = s_(r[10]), rw = s_(r[11]);
  var alamat = jalan + (rt ? ' RT ' + rt : '') + (rw ? '/RW ' + rw : '');
  var tempat = tcase_(r[5]), tgl = tanggalIndo_(r[6]);
  return [
    nama, s_(r[4]), s_(r[3]), nama.split(' ')[0] || nama,
    (tempat && tgl ? tempat + ', ' + tgl : tempat || tgl),
    s_(r[8]), alamat, tcase_(r[24]), tcase_(r[30]), s_(r[27]), s_(r[33]),
    jalan, s_(r[13]), s_(r[14]).replace(/^Kec\.\s*/i, ''), KAB, PROV,
    tcase_(r[36]), s_(r[39]), '', s_(r[19]) || s_(r[18])
  ];
}

/* ===== MUAT & SIMPAN ===== */

function kelasDiizinkan_(u, minta) {
  var daftar = kelasUntuk_(u);
  var k = u.peran !== 'Wali Kelas' ? (s_(minta) || daftar[0]) : u.kelas;
  if (daftar.indexOf(k) < 0) gagal_('kelas', 'Kelas "' + k + '" tidak ada di Daftar Peserta Didik.');
  return k;
}

function infoKelas_(k) {
  var m = k.match(/(\d+)\s*([A-Za-z]?)/), n = m ? parseInt(m[1], 10) : 0;
  return { romawi: (ROMAWI[n] || String(n)) + (m && m[2] ? ' ' + m[2].toUpperCase() : ''), fase: n <= 2 ? 'A' : n <= 4 ? 'B' : 'C' };
}

function bacaRapor_(kelas) {
  var sh = sheet_(SH.RAPOR), last = sh.getLastRow(), res = { baris: [], parts: [], ver: '', oleh: '', pada: '' };
  if (last < 2) return res;
  var v = sh.getRange(2, 1, last - 1, 6).getValues();
  for (var i = 0; i < v.length; i++) {
    if (s_(v[i][0]) !== kelas) continue;
    res.baris.push(i + 2);
    res.parts.push({ no: parseInt(s_(v[i][4]), 10) || 0, teks: String(v[i][5] === null ? '' : v[i][5]) });
    res.ver = s_(v[i][1]); res.oleh = s_(v[i][2]); res.pada = s_(v[i][3]);
  }
  res.parts.sort(function (a, b) { return a.no - b.no; });
  return res;
}

function siswaKelas_(kelas) {
  var pd = bacaPD_(), rows = [];
  for (var i = 0; i < pd.length; i++) if (s_(pd[i][KOL_ROMBEL]) === kelas) rows.push(pd[i]);
  rows.sort(function (a, b) { var x = s_(a[1]).toLowerCase(), y = s_(b[1]).toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; });
  var ids = [], siswa = [], seen = {};
  for (var j = 0; j < rows.length; j++) {
    var id = idSiswa_(rows[j]);
    if (seen[id]) id = id + '#' + (j + 1);
    seen[id] = 1; ids.push(id); siswa.push(barisSiswa_(rows[j]));
  }
  return { ids: ids, siswa: siswa };
}

function muat_(req) {
  var u = auth_(req.token), kelas = kelasDiizinkan_(u, req.kelas);
  var sk = siswaKelas_(kelas), ids = sk.ids, siswa = sk.siswa;
  var rp = bacaRapor_(kelas), data = gabungPai_(rp.parts.map(function (p) { return p.teks; }).join(''), bacaRapor_('PAI|' + kelas), ids);
  var wali = { nama: '', nip: '' }, akun = bacaAkun_();
  for (var k = 0; k < akun.length; k++) if (akun[k].peran === 'Wali Kelas' && akun[k].kelas === kelas) { wali = { nama: akun[k].nama, nip: akun[k].nip }; break; }
  var ik = infoKelas_(kelas);
  return { ok: true, kelas: kelas, ids: ids, siswa: siswa, data: data, ver: rp.ver, oleh: rp.oleh, pada: rp.pada, wali: wali, romawi: ik.romawi, fase: ik.fase, kelasList: kelasUntuk_(u) };
}

function simpan_(req) {
  var u = auth_(req.token), kelas = kelasDiizinkan_(u, req.kelas), data = String(req.data || '');
  var o;
  try { o = JSON.parse(data); } catch (x) { gagal_('data', 'Data yang dikirim rusak.'); }
  if (!o || !o.ids || !o.mapel || !o.nilai) gagal_('data', 'Data yang dikirim tidak lengkap.');
  if (data.length > 1500000) gagal_('data', 'Data terlalu besar.');

  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var rp = bacaRapor_(kelas);
    if (u.peran === 'Guru PAI') {              // hanya mapel PAI yang disimpan; versi data kelas tidak diubah
      var m = idxPai_(o.mapel);
      if (m < 0) gagal_('data', 'Mapel Pendidikan Agama tidak ditemukan.');
      var rec = { mapel: o.mapel[m], n: {} };
      o.ids.forEach(function (id, x) { var v = (o.nilai[m] || [])[x]; if (v) rec.n[id] = v; });
      tulis_('PAI|' + kelas, JSON.stringify(rec), u, bacaRapor_('PAI|' + kelas));
      var verKelas = rp.ver || tulis_(kelas, data, u, rp);
      catat_(u, 'Simpan', 'PAI ' + kelas);
      return { ok: true, ver: verKelas, cermin: null };
    }
    if (!req.force && rp.ver && s_(req.ver) !== rp.ver)
      return { err: 'konflik', msg: 'Data kelas ini sudah diubah orang lain.', oleh: rp.oleh, pada: rp.pada };
    var ver = tulis_(kelas, data, u, rp);
    catat_(u, 'Simpan', kelas + ' (' + data.length + ' karakter)');
    return { ok: true, ver: ver, cermin: null };
  } finally { lock.releaseLock(); }
}

function tulis_(kunci, data, u, lama) {          // tulis dulu, baru hapus yang lama
  var ver = String(new Date().getTime()), pada = sekarang_(), baru = [];
  for (var p = 0, no = 1; p < data.length; p += CHUNK, no++) baru.push([kunci, ver, u.nama, pada, String(no), data.substr(p, CHUNK)]);
  var sh = sheet_(SH.RAPOR), start = Math.max(sh.getLastRow(), 1) + 1;
  siapkanBaris_(sh, start, baru.length);
  sh.getRange(start, 1, baru.length, 6).setNumberFormat('@').setValues(baru);
  for (var i = lama.baris.length - 1; i >= 0; i--) sh.deleteRow(lama.baris[i]);
  return ver;
}

/* ===== NILAI PAI (milik Guru PAI) ===== */
function idxPai_(mapel) {
  for (var i = 0; i < (mapel || []).length; i++) if (/agama|\bPAI\b/i.test(mapel[i].nama)) return i;
  return -1;
}
function gabungPai_(data, rp, ids) {             // tempelkan nilai PAI di atas data kelas
  if (!data || !rp.parts.length) return data;
  var o = JSON.parse(data), rec = JSON.parse(rp.parts.map(function (p) { return p.teks; }).join('')), m = idxPai_(o.mapel);
  if (m < 0) return data;
  o.ids = o.ids || []; o.nilai = o.nilai || [];
  o.mapel[m] = rec.mapel; o.nilai[m] = o.nilai[m] || {};
  Object.keys(rec.n).forEach(function (id) {
    if (ids && ids.indexOf(id) < 0) return;
    var x = o.ids.indexOf(id);
    if (x < 0) { x = o.ids.length; o.ids.push(id); }
    o.nilai[m][x] = rec.n[id];
  });
  return JSON.stringify(o);
}

/* ===== RUMUS NILAI: Tugas 30% + UH 20% + UTS 20% + UAS 30% ===== */

function angka_(v) {
  if (v === null || v === undefined || v === '') return '';
  var x = parseFloat(String(v).replace(',', '.'));
  return isNaN(x) ? '' : x;
}
function rata_(arr) {
  var t = 0, n = 0;
  for (var i = 0; i < arr.length; i++) { var x = angka_(arr[i]); if (x !== '') { t += x; n++; } }
  return n ? t / n : null;
}
function bobot_(b) {
  if (!b || b.tgs == null) return { tgs: 30, uh: 20, uts: 20, sas: 30 };
  var g = function (k) { var v = parseFloat(b[k]); return (isNaN(v) || v < 0) ? 0 : v; };
  return { tgs: g('tgs'), uh: g('uh'), uts: g('uts'), sas: g('sas') };
}

/* ===== PANEL ADMIN ===== */

function adm_(req) {
  var u = auth_(req.token);
  if (u.peran !== 'Admin') gagal_('akses', 'Hanya Admin yang boleh menggunakan fitur ini.');
  return u;
}
function infoTab_(k) {
  if (k !== 'PD' && k !== 'GURU' && k !== 'TENDIK') gagal_('data', 'Tab tidak dikenal.');
  var sh = sheet_(SH[k]), h = 5;
  if (k !== 'PD') {
    var n = Math.min(10, Math.max(sh.getLastRow(), 1)), v = sh.getRange(1, 1, n, Math.max(sh.getLastColumn(), 1)).getValues(), best = 0;
    for (var i = 0; i < v.length; i++) {
      var c = v[i].filter(function (x) { return s_(x) !== ''; }).length;
      if (c > best) { best = c; h = i + 1; }
    }
  }
  return { sh: sh, h: h, aw: k === 'PD' ? 7 : h + 1, lc: Math.max(sh.getLastColumn(), k === 'PD' ? 66 : 1) };
}
function aBaca_(req) {
  adm_(req);
  var t = infoTab_(req.tab), last = t.sh.getLastRow(), rows = [];
  var head = t.sh.getRange(t.h, 1, 1, t.lc).getValues()[0].map(s_);
  if (last >= t.aw) {
    var v = t.sh.getRange(t.aw, 1, last - t.aw + 1, t.lc).getValues();
    for (var i = 0; i < v.length; i++) if (s_(v[i][1]) !== '') rows.push({ r: t.aw + i, v: v[i].map(s_) });
  }
  return { ok: true, head: head, rows: rows };
}
function aSel_(req) {
  var u = adm_(req), t = infoTab_(req.tab), r = parseInt(req.r, 10), c = parseInt(req.c, 10);
  if (!(r >= t.aw && r <= t.sh.getLastRow()) || !(c >= 0 && c < t.lc)) gagal_('data', 'Sel di luar jangkauan.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    t.sh.getRange(r, c + 1).setNumberFormat('@').setValue(String(req.val == null ? '' : req.val));
    catat_(u, 'Admin ubah ' + req.tab, 'baris ' + r + ' kolom ' + (c + 1));
  } finally { lock.releaseLock(); }
  return { ok: true };
}
function aTambah_(req) {
  var u = adm_(req), t = infoTab_(req.tab), vals = req.vals || {};
  if (!s_(vals[1])) gagal_('data', 'Nama wajib diisi.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var r = Math.max(t.sh.getLastRow(), t.aw - 1) + 1, row = [];
    siapkanBaris_(t.sh, r, 1);
    for (var i = 0; i < t.lc; i++) row.push(vals[i] != null ? String(vals[i]) : '');
    row[0] = String(r - t.aw + 1);
    t.sh.getRange(r, 1, 1, t.lc).setNumberFormat('@').setValues([row]);
    catat_(u, 'Admin tambah ' + req.tab, vals[1]);
  } finally { lock.releaseLock(); }
  return { ok: true };
}
function aHapus_(req) {
  var u = adm_(req), t = infoTab_(req.tab), r = parseInt(req.r, 10);
  if (!(r >= t.aw && r <= t.sh.getLastRow())) gagal_('data', 'Baris di luar jangkauan.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var nama = s_(t.sh.getRange(r, 2).getValue());
    t.sh.deleteRow(r);
    catat_(u, 'Admin hapus ' + req.tab, nama);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

function statKelas_(o) {
  var n = (o.ids || []).length, mp = o.mapel || [], bb = bobot_(o.bobot), tot = n * mp.length, isi = 0, sum = 0, tun = 0;
  for (var m = 0; m < mp.length; m++) {
    var nm = (o.nilai && o.nilai[m]) || {}, K = parseFloat(mp[m].kktp) || 0;
    for (var i = 0; i < n; i++) {
      var x = nm[i] || {}, ut = angka_(x.u);
      if (ut === '') ut = rata_(x.t || []);
      var c = [[rata_(x.g || []), bb.tgs], [rata_(x.f || []), bb.uh], [ut, bb.uts], [rata_(x.s || []), bb.sas]];
      var a = 0, b = 0, lengkap = true;
      for (var j = 0; j < c.length; j++) {
        if (c[j][1] <= 0) continue;
        if (c[j][0] === null || c[j][0] === '') lengkap = false;
        else { a += c[j][0] * c[j][1]; b += c[j][1]; }
      }
      if (lengkap && b) { var v = Math.round(a / b + 1e-9); isi++; sum += v; if (v >= K) tun++; }
    }
  }
  return { terisi: tot ? Math.round(isi * 100 / tot) : 0, rata: isi ? Math.round(sum / isi * 10) / 10 : null, tuntas: isi ? Math.round(tun * 100 / isi) : null, mapel: mp.length };
}
function jmlBaris_(k) {
  try { var t = infoTab_(k), n = 0, last = t.sh.getLastRow(); if (last < t.aw) return 0;
    var v = t.sh.getRange(t.aw, 2, last - t.aw + 1, 1).getValues(); for (var i = 0; i < v.length; i++) if (s_(v[i][0]) !== '') n++; return n; }
  catch (e) { return 0; }
}
function aRingkas_(req) {
  adm_(req);
  var pd = bacaPD_(), kelas = {}, i, akun = bacaAkun_(), parts = {}, meta = {};
  for (i = 0; i < pd.length; i++) {
    var k = s_(pd[i][KOL_ROMBEL]); if (!k) continue;
    var c = kelas[k] || (kelas[k] = { kelas: k, siswa: 0 }); c.siswa++;
  }
  var sh = sheet_(SH.RAPOR), last = sh.getLastRow();
  if (last >= 2) {
    var v = sh.getRange(2, 1, last - 1, 6).getValues();
    for (i = 0; i < v.length; i++) {
      var kk = s_(v[i][0]); if (!kk) continue;
      (parts[kk] = parts[kk] || []).push({ no: parseInt(s_(v[i][4]), 10) || 0, t: String(v[i][5] === null ? '' : v[i][5]) });
      meta[kk] = { oleh: s_(v[i][2]), pada: s_(v[i][3]) };
    }
  }
  var list = Object.keys(kelas).sort().map(function (k) {
    var c = kelas[k], st = { terisi: 0, rata: null, tuntas: null, mapel: 0 }, ada = false;
    if (parts[k]) {
      try { parts[k].sort(function (a, b) { return a.no - b.no; }); st = statKelas_(JSON.parse(gabungPai_(parts[k].map(function (p) { return p.t; }).join(''), bacaRapor_('PAI|' + k)))); ada = st.mapel > 0; } catch (e) {}
    }
    var wali = ''; for (var j = 0; j < akun.length; j++) if (akun[j].peran === 'Wali Kelas' && akun[j].kelas === k) { wali = akun[j].nama; break; }
    return { kelas: k, siswa: c.siswa, wali: wali, ada: ada, terisi: st.terisi, rata: st.rata, tuntas: st.tuntas, mapel: st.mapel, oleh: (meta[k] || {}).oleh || '', pada: (meta[k] || {}).pada || '' };
  });
  return { ok: true, kelas: list, tot: { siswa: pd.length, guru: jmlBaris_('GURU'), tendik: jmlBaris_('TENDIK'), akun: akun.length } };
}
function aRiwayat_(req) {
  adm_(req);
  var sh = sheet_(SH.LOG), last = sh.getLastRow(), n = Math.min(parseInt(req.n, 10) || 100, 500), rows = [];
  if (last < 1) return { ok: true, rows: rows };
  var awal = Math.max(1, last - n * 2 + 1), v = sh.getRange(awal, 1, last - awal + 1, 4).getValues();
  for (var i = v.length - 1; i >= 0 && rows.length < n; i--) {
    var r = v[i].map(s_); if (/^\d{4}-\d{2}-\d{2}/.test(r[0])) rows.push(r);
  }
  return { ok: true, rows: rows };
}

function aAkun_(req) { adm_(req); return { ok: true, akun: bacaAkun_() }; }
function aAkunSimpan_(req) {
  var u = adm_(req), nip = s_(req.nip), nama = s_(req.nama), peran = ['Admin', 'Guru PAI'].indexOf(s_(req.peran)) >= 0 ? s_(req.peran) : 'Wali Kelas', kelas = s_(req.kelas), pin = s_(req.pin), baris = parseInt(req.baris, 10) || 0;
  if (!nip || !nama) gagal_('data', 'NIP dan nama wajib diisi.');
  if (!/^\d{4,8}$/.test(pin)) gagal_('pin', 'PIN harus 4-8 angka.');
  if (peran === 'Wali Kelas' && !kelas) gagal_('data', 'Wali Kelas wajib punya kelas.');
  if (nip === u.nip && peran !== 'Admin') gagal_('data', 'Anda tidak bisa mencabut peran Admin akun sendiri.');
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var akun = bacaAkun_(), sh = sheet_(SH.AKUN), baru = !baris;
    for (var i = 0; i < akun.length; i++) if (akun[i].nip === nip && akun[i].baris !== baris) gagal_('data', 'NIP sudah dipakai akun lain.');
    if (baru) { baris = Math.max(barisAkhirA_(sh), 1) + 1; siapkanBaris_(sh, baris, 1); }
    sh.getRange(baris, 1, 1, 5).setNumberFormat('@').setValues([[nip, nama, peran, peran === 'Wali Kelas' ? kelas : '', pin]]);
    catat_(u, baru ? 'Admin buat akun' : 'Admin ubah akun', nama + ' (' + peran + ')');
  } finally { lock.releaseLock(); }
  return { ok: true };
}
function aAkunHapus_(req) {
  var u = adm_(req), baris = parseInt(req.baris, 10), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var akun = bacaAkun_(), t = null;
    for (var i = 0; i < akun.length; i++) if (akun[i].baris === baris) t = akun[i];
    if (!t) gagal_('data', 'Akun tidak ditemukan.');
    if (t.nip === u.nip) gagal_('data', 'Anda tidak bisa menghapus akun sendiri.');
    sheet_(SH.AKUN).deleteRow(baris);
    catat_(u, 'Admin hapus akun', t.nama);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* ===== BERSIH-BERSIH TAB SALINAN ===== */

function hapusTabNilaiLeger() {
  var ss = ss_(), daftar = ss.getSheets().filter(function (sh) { return /^(Nilai|Leger) /.test(sh.getName()); });
  var nama = daftar.map(function (sh) { return sh.getName(); });
  if (!nama.length) { try { ss.toast('Tidak ada tab Nilai/Leger.', 'Ruang Rapor', 8); } catch (e) {} return 'Tidak ada tab Nilai/Leger.'; }
  try {
    var ui = SpreadsheetApp.getUi();
    if (ui.alert('Hapus ' + nama.length + ' tab?', nama.join('\n'), ui.ButtonSet.YES_NO) !== ui.Button.YES) return 'Dibatalkan.';
  } catch (e) { /* dijalankan tanpa antarmuka: lanjut */ }
  daftar.forEach(function (sh) { ss.deleteSheet(sh); });
  var pesan = 'Terhapus: ' + nama.join(', ');
  try { ss.toast(pesan, 'Ruang Rapor', 10); } catch (e) {}
  return pesan;
}
function onOpen() {
  try { SpreadsheetApp.getUi().createMenu('Ruang Rapor').addItem('Hapus tab Nilai & Leger lama', 'hapusTabNilaiLeger').addToUi(); } catch (e) {}
}

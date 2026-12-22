// Menimpa bobot_ dan statKelas_ di Code.gs. File ini harus berada DI BAWAH Code.gs.
// Nilai Akhir = Tugas 30% + UH 20% + UTS 20% + UAS 30%
function bobot_(b) {
  if (!b || b.tgs == null) return { tgs: 30, uh: 20, uts: 20, sas: 30 };
  var g = function (k) { var v = parseFloat(b[k]); return (isNaN(v) || v < 0) ? 0 : v; };
  return { tgs: g('tgs'), uh: g('uh'), uts: g('uts'), sas: g('sas') };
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

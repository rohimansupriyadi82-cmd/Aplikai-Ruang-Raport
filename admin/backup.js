/* Menu tambahan panel admin: Backup & Pulihkan seluruh data */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='log'),0,['backup','Backup & Pulihkan','💾']);
let isi=null;
PG.backup=async()=>{
  isi=null;
  $('#m').innerHTML=head('Backup & Pulihkan','Cadangan seluruh data: peserta didik, guru, akun dan PIN, nilai kelas 1–6, kelulusan, arsip, dan foto.')+
  `<div class="card"><h3>1. Unduh backup</h3><p><b>Jaga file ini baik-baik:</b> berisi PIN semua akun dan data siswa. Jangan diunggah ke GitHub atau dikirim ke grup.</p><button class="pr" id="bk">💾 Unduh backup sekarang</button></div>
  <div class="card"><h3>2. Pulihkan dari backup</h3><p>Data sekarang akan <b>diganti</b> dengan isi file. Semua nilai yang diisi setelah tanggal backup akan hilang dari aplikasi. Salinan spreadsheet dibuat dulu di Google Drive.</p><input type="file" id="bf" accept=".json"><div id="bi"></div></div>`;
  $('#bk').onclick=async e=>{const b=e.target;b.disabled=true;try{const r=await call('a_backup'),a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([JSON.stringify(r.data)],{type:'application/json'}));
    a.download='Backup_RuangRapor_'+r.data.dibuat.replace(/[: ]/g,'-')+'.json';a.click();toast('✓ Backup diunduh')}catch(x){toast(x.message,1)}b.disabled=false};
  $('#bf').onchange=async e=>{const f=e.target.files[0];if(!f)return;isi=null;
    try{const d=JSON.parse(await f.text());if(d.app!=='RuangRapor'||!d.tab||!d.tab.Akun)throw 0;isi=d;
      const akun=d.tab.Akun.slice(1).filter(r=>r[0]!=='').length,kelas=[...new Set((d.tab['Data Rapor']||[]).slice(1).map(r=>String(r[0])).filter(k=>k&&!k.startsWith('PAI|')))].sort();
      $('#bi').innerHTML=`<p>Backup tanggal <b>${esc(d.dibuat)}</b><br>Akun: <b>${akun}</b><br>Kelas yang sudah ada nilai: <b>${esc(kelas.join(', ')||'belum ada')}</b></p><button class="pr" id="bp">Pulihkan data ini</button>`;
      $('#bp').onclick=pulih}
    catch(x){$('#bi').innerHTML='<p>⚠️ File ini bukan backup Ruang Rapor.</p>'}};
};
async function pulih(e){
  const y=prompt('Data sekarang akan diganti. Ketik PULIHKAN untuk melanjutkan.');if(y!=='PULIHKAN')return;
  const b=e.target;b.disabled=true;b.textContent='Memulihkan… jangan tutup halaman';
  try{const r=await call('a_pulihkanSemua',{yakin:y,data:isi});alert('Selesai dipulihkan.\nSalinan sebelum dipulihkan ada di Google Drive: '+r.salinan);location.reload()}
  catch(x){alert('Gagal: '+x.message);b.disabled=false;b.textContent='Pulihkan data ini'}
}
/* bila menu samping sudah tergambar, gambar ulang agar menu baru terlihat */
if(U&&$('#nv').children.length)nav();
})();

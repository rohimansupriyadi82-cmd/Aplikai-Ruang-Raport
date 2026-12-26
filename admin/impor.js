/* Menu tambahan panel admin: Impor Excel Dapodik */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='pd'),0,['impor','Impor Dapodik','📥']);
const J=[['profil','1. Profil Sekolah (rombel & wali kelas)'],['PD','2. Daftar Peserta Didik'],['GURU','3. Daftar Guru'],['TENDIK','4. Daftar Tendik']];
let kirim=null;
const pustaka=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=ok;s.onerror=()=>no(new Error('Pustaka Excel gagal dimuat. Periksa internet.'));document.head.appendChild(s)});
const teks=v=>v instanceof Date?new Date(v.getTime()+432e5).toISOString().slice(0,10):String(v??'').trim();
const baris=s=>XLSX.utils.sheet_to_json(s,{header:1,defval:'',raw:true,blankrows:true}).map(r=>r.map(teks));
function profil(wb){
  const s=n=>{if(!wb.Sheets[n])throw new Error('Lembar "'+n+'" tidak ada. Ini bukan file profil sekolah Dapodik.');return baris(wb.Sheets[n])};
  const p=s(wb.SheetNames.find(n=>/^profil/i.test(n))||'Profil'),npsn=(p.find(r=>r.includes('NPSN'))||[]).filter(Boolean).pop();
  const ptk=s('PTK').filter(r=>/^\d+$/.test(r[0])).map(r=>({nama:r[1],nuptk:r[2],nip:r[6]}));
  const wali=s('Rombongan Belajar').filter(r=>/^\d+$/.test(r[0])&&r[6]).map(r=>{const g=ptk.find(x=>x.nama.toLowerCase()===r[6].toLowerCase())||{};return{kelas:r[1],nama:r[6],nip:g.nip||'',nuptk:g.nuptk||''}});
  return{npsn,wali}}
PG.impor=async()=>{
  $('#m').innerHTML=head('Impor Excel Dapodik','Periksa dulu, baru simpan. Nilai, akun Admin, dan PIN lama tidak diubah.')+
  `<div class="card"><p>Urutan: <b>Peserta Didik lebih dulu bila nama kelas berubah</b>, lalu Profil Sekolah.</p>${J.map(j=>`<p><b>${j[1]}</b><br><input type="file" accept=".xlsx,.xls" data-imp="${j[0]}"></p>`).join('')}<div id="ih"></div></div>
  <div class="card"><h3>Contoh isi lembar "Rombongan Belajar" (data rekaan)</h3><table><tr><th>Nama Rombel<th>Wali Kelas</tr><tr><td>Kelas 1<td>GURU CONTOH SATU</tr><tr><td>Kelas 6<td>GURU CONTOH ENAM</tr></table></div>`;
  document.querySelectorAll('[data-imp]').forEach(i=>i.onchange=async()=>{const f=i.files[0],jenis=i.dataset.imp;i.value='';if(!f)return;const h=$('#ih');h.textContent='Membaca…';kirim=null;
    try{await pustaka();const wb=XLSX.read(await f.arrayBuffer(),{cellDates:true});
      kirim=jenis==='profil'?{jenis,...profil(wb)}:{jenis,baris:baris(wb.Sheets[wb.SheetNames[0]])};
      const r=await call('a_impor',kirim);
      h.innerHTML=`<h3>Hasil pemeriksaan: ${esc(f.name)}</h3><ul>${r.info.map(x=>'<li>'+esc(x)).join('')}</ul><button class="pr" id="it">Simpan ke spreadsheet</button>`;
      $('#it').onclick=simpan}
    catch(x){h.textContent='⚠️ '+x.message}})};
async function simpan(e){
  if(!confirm('Simpan hasil impor? Salinan spreadsheet dibuat dulu di Google Drive.'))return;const b=e.target;b.disabled=true;
  try{const r=await call('a_impor',{...kirim,terapkan:true});R=null;toast('✓ Impor selesai');
    if(r.pin&&r.pin.length){$('#ih').innerHTML=`<h3>PIN akun baru (catat sekarang)</h3><table><tr><th>Kelas<th>Nama<th>NIP/NUPTK<th>PIN</tr>${r.pin.map(x=>'<tr>'+x.map(v=>'<td>'+esc(v)).join('')).join('')}</table>`}
    else b.textContent='✓ Tersimpan'}
  catch(x){toast(x.message,1);b.disabled=false}}
if(U&&$('#nv').children.length)nav();
})();

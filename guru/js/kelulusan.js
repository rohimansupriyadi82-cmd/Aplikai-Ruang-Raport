/* Menu Olah Nilai Kelulusan (kelas 6). Tidak mengubah nilai maupun rumus Ruang Rapor. */
(()=>{
const COL=[['7','Semester 7 (Kls 4)'],['8','Semester 8 (Kls 4)'],['9','Semester 9 (Kls 5)'],['10','Semester 10 (Kls 5)'],['11','Semester 11 (Kls 6)'],['12','Semester 12 (Kls 6)'],['as','Asesmen Akhir (AS)'],['hasil','Hasil Kelulusan']];
let L=null,col='7',ubah={},muat='';
const kelas6=()=>/^\s*(VI|6)(?![0-9I])/i.test(String(D.sek.Kelas||''));
const boleh=()=>USER&&USER.peran!=='Guru PAI'&&kelas6();
const angka=v=>v===''||v==null?null:Number(v);
const rata=a=>a.length&&a.every(v=>v!=null)?a.reduce((s,v)=>s+v,0)/a.length:null;
const asli=(id,c,j)=>angka(((L.isi[id]||{})[c]||[])[j]);
/* Smt 11/12: ketikan manual, bila kosong ambil dari Ruang Rapor */
const nilai=(id,c,j)=>{const v=asli(id,c,j);return v!=null?v:angka(((L.rapor[c]||{})[id]||[])[j])};
function akhir(id,j){const r=['7','8','9','10','11','12'].map(c=>nilai(id,c,j)).filter(v=>v!=null),a=nilai(id,'as',j),C=L.cfg;
  return !r.length||a==null?null:rata(r)*C.r/100+a*(100-C.r)/100}
const total=id=>rata(L.mapel.map((_,j)=>akhir(id,j)));
const ket=t=>t==null?'Belum lengkap':t>=L.cfg.kkm?'LULUS':'TIDAK LULUS';
const f2=v=>v==null?'-':v.toFixed(2).replace('.',',');
async function ambil(){
  const k=KELAS;if(muat===k)return;muat=k;
  try{const r=await apiCall({act:'k_muat',token:TOKEN,kelas:k});if(r.err)throw new Error(r.msg);if(k!==KELAS)return;L=r;L.kelas=k;ubah={}}
  catch(e){L={kelas:k,galat:e.message}}
  if(['LL','LC','KB'].includes(tab))draw()}
function set(i,j,v){const id=L.ids[i],d=L.isi[id]||(L.isi[id]={}),a=d[col]||(d[col]=L.mapel.map(()=>''));a[j]=v;(ubah[id]||(ubah[id]={}))[col]=a}
async function simpanL(){
  if(!Object.keys(ubah).length){toast('Tidak ada perubahan');return}
  const kirim=JSON.parse(JSON.stringify(ubah));
  try{const r=await apiCall({act:'k_simpan',token:TOKEN,kelas:L.kelas,ubah:kirim});if(r.err)throw new Error(r.msg);ubah={};toast('✓ Nilai kelulusan tersimpan')}catch(e){alert('Gagal menyimpan: '+e.message)}}
const hasilBaris=()=>[['No','NISN','Nama',...L.mapel,'Rata-rata','Keterangan'],...L.ids.map((id,i)=>[i+1,L.nisn[i],L.nama[i],...L.mapel.map((_,j)=>{const v=akhir(id,j);return v==null?null:Math.round(v*100)/100}),total(id)==null?null:Math.round(total(id)*100)/100,ket(total(id))])];
async function excel(rows,nama){
  try{await muatExcel()}catch(e){alert('Sambungkan internet lalu coba lagi.');return}
  const wb=new ExcelJS.Workbook(),ws=wb.addWorksheet('NILAI');ws.addRows(rows);ws.getColumn(3).width=32;ws.getColumn(2).width=14;
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await wb.xlsx.writeBuffer()]));a.download=nama;a.click()}
const template=()=>excel([['RR-LULUS',col],['No','NISN','Nama',...L.mapel],...L.ids.map((id,i)=>[i+1,L.nisn[i],L.nama[i],...L.mapel.map((_,j)=>nilai(id,col,j))])],`Template_Kelulusan_${col}.xlsx`);
async function impor(file){
  try{await muatExcel();const wb=new ExcelJS.Workbook();await wb.xlsx.load(await file.arrayBuffer());const ws=wb.getWorksheet('NILAI'),s=(r,c)=>String(ws.getCell(r,c).value??'').trim();
    if(!ws||s(1,1)!=='RR-LULUS'||s(1,2)!==col){alert('File ini bukan template untuk tab yang sedang dibuka.');return}
    let n=0,lewat=0;
    for(let r=3;r<=ws.rowCount;r++){const i=L.nisn.findIndex(x=>erNis(x)===erNis(s(r,2))&&erNis(x));if(i<0){if(s(r,3))lewat++;continue}
      L.mapel.forEach((_,j)=>{const t=s(r,4+j).replace(',','.'),v=Number(t);if(t===''||!(v>=0&&v<=100))return;if(v!==nilai(L.ids[i],col,j)){set(i,j,v);n++}})}
    draw();toast(`${n} nilai masuk${lewat?', '+lewat+' siswa tidak dikenali':''}. Tekan Simpan.`)
  }catch(e){alert('File tidak bisa dibaca: '+e.message)}}
/* kirim data ke mesin cetak aplikasi kelulusan (redaksi dokumen tetap dari aplikasi itu) */
function cetak(){
  if(Object.keys(ubah).length){alert('Tekan Simpan dulu.');return}
  const d={bw:{r:L.cfg.r,a:100-L.cfg.r,p:50,k:50,kkm:L.cfg.kkm},sis:L.ids.map((id,i)=>{const s=D.siswa.find(x=>erNis(x[1])&&erNis(x[1])===erNis(L.nisn[i]))||[],ttl=String(s[4]||''),k=ttl.indexOf(', ');
    const n={},as={};['7','8','9','10','11','12'].forEach(c=>{n[c]={};L.mapel.forEach((m,j)=>{n[c][m]=nilai(id,c,j)})});L.mapel.forEach((m,j)=>{as[m]=nilai(id,'as',j)});
    return{id:'rr'+id,nama:L.nama[i],nisn:L.nisn[i],nis:(window.RR_NIS||{})[id]||'',jk:s[2]||'',tp:k<0?'':ttl.slice(0,k),tl:k<0?ttl:ttl.slice(k+2),ayah:s[7]||'',ortu:s[7]||s[8]||'',al:s[6]||'',n,as}})};
  try{localStorage.setItem('rr_lulus',JSON.stringify(d))}catch(e){alert('Data tidak bisa disiapkan di browser ini.');return}
  tampilCetak()}
/* halaman cetak ditampilkan di dalam Ruang Rapor (bukan tab atau alamat lain) */
async function ambilNomor(){
  const f=$('#ll-sek'),d=f&&f.contentDocument,isi=d&&d.querySelector('input[oninput*="S.sch.nosurat="]'),th=d&&d.querySelector('input[oninput*="S.sch.tahun="]');
  if(!isi){alert('Tunggu sampai halaman Data Sekolah selesai dimuat, lalu coba lagi.');return}
  const pola=$('#ll-pola').value.trim();if(!pola.includes('{urut}')){alert('Format nomor harus memuat {urut}.');return}
  const tahun=(th&&th.value.trim())||String(new Date().getFullYear());
  if(isi.value&&!confirm('Ganti nomor surat '+isi.value+' dengan nomor otomatis?'))return;
  try{const r=await apiCall({act:'k_nomor',token:TOKEN,tahun,pola});if(r.err)throw new Error(r.msg);
    isi.value=r.nomor;isi.dispatchEvent(new Event('input',{bubbles:true}));toast('✓ Nomor surat: '+r.nomor)}
  catch(e){alert('Gagal mengambil nomor: '+e.message)}}
const sembunyiBingkai=d=>{const g=d.createElement('style');g.textContent='#sb,#tb,#ft,#main>button.noprint{display:none!important}';d.head.appendChild(g)};
function tampilCetak(){
  if(document.getElementById('ll-layar'))return;
  /* sudah masuk di Ruang Rapor, jadi halaman cetak tidak perlu login lagi */
  try{sessionStorage.p6='1'}catch(e){}
  const w=document.createElement('div');w.id='ll-layar';
  w.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;display:flex;flex-direction:column';
  const tb='padding:6px 14px;cursor:pointer;border:0;border-radius:8px';
  w.innerHTML=`<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:8px 14px;background:#014f49;color:#fff"><b style="flex:1">Cetak Dokumen Kelulusan</b><button type="button" data-v="hub" style="${tb}">📋 Menu Cetak</button><button type="button" data-v="sekolah" style="${tb}">🏫 Data Sekolah &amp; Surat</button><button type="button" data-v="" style="${tb}">✕ Kembali ke Ruang Rapor</button></div><iframe title="Cetak Dokumen Kelulusan" style="flex:1;width:100%;border:0"></iframe>`;
  const f=w.querySelector('iframe');
  w.querySelectorAll('button').forEach(t=>t.onclick=()=>{const v=t.dataset.v;if(!v)w.remove();else if(f.contentWindow.go)f.contentWindow.go(v)});
  f.onload=()=>{const d=f.contentDocument;if(typeof f.contentWindow.doPrint!=='function'){w.remove();alert('Halaman cetak tidak ditemukan. Pastikan folder cetak-kelulusan ada di dalam folder guru.');return}
    sembunyiBingkai(d)};
  f.src='cetak-kelulusan/index.html?v=16#hub';
  document.body.appendChild(w)}
V.KS=()=>{
  if(!boleh())return'<div class="card">Menu ini untuk kelas 6.</div>';
  try{sessionStorage.p6='1'}catch(e){}
  setTimeout(()=>{const f=document.getElementById('ll-sek');if(!f||f.src)return;f.onload=()=>sembunyiBingkai(f.contentDocument);f.src='cetak-kelulusan/index.html?v=16#sekolah'});
  return'<div class="card"><h3>Data Sekolah</h3><small>Dipakai untuk kop, nomor surat, tanggal, dan tanda tangan dokumen kelulusan. Tersimpan otomatis di browser ini.</small></div><div class="card"><h3>Nomor Surat Otomatis</h3><small>Melanjutkan nomor terakhir di Admin dan masuk ke Arsip Surat. Satu tahun pelajaran mendapat satu nomor.</small><p><label>Format nomor<br><input id="ll-pola" style="width:100%;max-width:420px" value="400.3.11.1/{urut}/SD.37/{romawi}/{tahun}"></label></p><button class="p" data-ll="nomor">🔢 Ambil nomor surat</button></div><iframe id="ll-sek" title="Data Sekolah" style="width:100%;height:75vh;border:0;border-radius:12px"></iframe>'};
V.KB=()=>{
  if(!boleh())return'<div class="card">Menu ini untuk kelas 6.</div>';
  if(!L||L.kelas!==KELAS){ambil();return'<div class="card">Memuat bobot…</div>'}
  if(L.galat)return`<div class="card">⚠️ ${esc(L.galat)} <button data-ll="ulang">Coba lagi</button></div>`;
  const C=L.cfg,adm=USER.peran==='Admin',k=adm?'':'disabled';
  return`<div class="card"><h3>Konfigurasi Bobot Kelulusan</h3><p><label>Bobot rata-rata rapor (%)<br><input id="kb-r" type="number" min="0" max="100" value="${C.r}" ${k}></label></p><p>Bobot Asesmen Akhir: <b id="kb-a">${100-C.r}</b>% (otomatis)</p><p><label>KKM kelulusan<br><input id="kb-k" type="number" min="0" max="100" value="${C.kkm}" ${k}></label></p><p>Nilai Akhir = rata-rata rapor × bobot rapor + Asesmen Akhir × bobot Asesmen. Lulus bila rata-rata semua mapel ≥ KKM.</p><div class="bar">${adm?'<button class="p" data-ll="cfg">💾 Simpan bobot</button>':'<small>Hanya Admin yang bisa mengubah bobot.</small>'}<button data-t="LL">Lanjut ke olah nilai</button></div></div>`};
V.LL=()=>{
  if(!boleh())return'<div class="card">Menu ini untuk kelas 6.</div>';
  if(!L||L.kelas!==KELAS){ambil();return'<div class="card">Memuat data kelulusan…</div>'}
  if(L.galat)return`<div class="card">⚠️ ${esc(L.galat)} <button data-ll="ulang">Coba lagi</button></div>`;
  const C=L.cfg,H=col==='hasil',adm=USER.peran==='Admin';
  const head=`<div class="card bar">${COL.map(([k,l])=>`<button data-ll="col" data-k="${k}" ${k===col?'class="p"':''}>${l}</button>`).join('')}</div><div class="card bar">${H?'<button class="p" data-ll="cetak">🖨 Cetak Dokumen</button><button data-ll="xls">⬇ Unduh Excel</button>':'<button class="p" data-ll="simpan">💾 Simpan</button><button data-ll="tpl">⬇ Template</button><label class="b">📥 Impor<input type="file" id="ll-file" accept=".xlsx" hidden></label>'}<small>Rapor ${C.r}% + Asesmen Akhir ${100-C.r}%. Lulus bila rata-rata ≥ ${C.kkm}.${col==='11'||col==='12'?' Angka abu-abu otomatis dari Ruang Rapor.':''}</small>${adm?'<button data-t="KB">Atur bobot</button>':''}</div>`;
  const rows=H?hasilBaris().slice(1).map(r=>`<tr>${r.filter((_,k)=>k!==1).map(v=>`<td>${typeof v==='number'&&!Number.isInteger(v)?f2(v):esc(v??'-')}`).join('')}</tr>`).join('')
    :L.ids.map((id,i)=>`<tr><td>${i+1}<td style="min-width:170px">${esc(L.nama[i])}${L.mapel.map((_,j)=>{const m=asli(id,col,j),o=angka(((L.rapor[col]||{})[id]||[])[j]);return`<td><input type="number" min="0" max="100" step="any" style="width:72px" data-lli="${i}" data-llj="${j}" value="${m??''}" placeholder="${o??''}">`}).join('')}</tr>`).join('');
  return head+`<div class="tw"><table class="n2"><tr><th>No<th>Nama${L.mapel.map(m=>`<th>${m}`).join('')}${H?'<th>Rata-rata<th>Keterangan':''}</tr>${rows}</table></div>`};
document.addEventListener('change',e=>{const t=e.target;if(t.id==='ll-file'){const f=t.files[0];t.value='';if(f)impor(f)}});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.lli!=null){const v=t.value===''?'':Math.min(100,Math.max(0,+t.value));set(+t.dataset.lli,+t.dataset.llj,v)}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-ll]');if(!b)return;const a=b.dataset.ll;
  if(a==='nomor'){ambilNomor();return}
  if(a==='col'){col=b.dataset.k;draw()}else if(a==='cetak')cetak();else if(a==='simpan')simpanL();else if(a==='tpl')template();else if(a==='xls')excel(hasilBaris(),'Leger_Kelulusan.xlsx');
  else if(a==='ulang'){L=null;muat='';draw()}
  else if(a==='cfg'){const r=angka($('#kb-r').value),kkm=angka($('#kb-k').value),p=50;
    if(![r,kkm].every(v=>v!=null&&v>=0&&v<=100)){alert('Isi bobot dan KKM dengan angka 0 sampai 100.');return}
    try{const q=await apiCall({act:'k_cfg',token:TOKEN,kelas:L.kelas,cfg:{r,p,kkm}});if(q.err)throw new Error(q.msg);L.cfg={r,p,kkm};draw();toast('✓ Bobot tersimpan')}catch(err){alert('Gagal menyimpan: '+err.message)}}});
document.addEventListener('input',e=>{if(e.target.id==='kb-r')$('#kb-a').textContent=100-Number(e.target.value)});
addEventListener('beforeunload',e=>{if(Object.keys(ubah).length){e.preventDefault();e.returnValue=''}});
V.LC=()=>{
  if(!boleh())return'<div class="card">Menu ini untuk kelas 6.</div>';
  if(!L||L.kelas!==KELAS){ambil();return'<div class="card">Memuat data kelulusan…</div>'}
  if(L.galat)return`<div class="card">⚠️ ${esc(L.galat)} <button data-ll="ulang">Coba lagi</button></div>`;
  const n=L.ids.filter(id=>total(id)!=null).length;
  return`<div class="card"><h3>Cetak Dokumen Kelulusan</h3><p>Nilai lengkap: <b>${n}</b> dari ${L.ids.length} siswa.</p><p>SKL, transkrip, leger ijazah, tanda terima, label, dan surat lainnya dicetak di halaman cetak, lewat <b>Menu Cetak (Hub)</b>.</p><div class="bar"><button class="p" data-ll="cetak">🖨 Buka halaman cetak</button><button data-t="LL">Kembali ke olah nilai</button></div></div>`};
MENU.push(['KELULUSAN',['KS','Data Sekolah','db'],['KB','Konfigurasi Bobot','target'],['LL','Olah Nilai Kelulusan','trophy'],['LC','Cetak Dokumen Kelulusan','print']]);
const lama=draw;draw=function(){if(L&&L.kelas!==KELAS){L=null;muat='';ubah={}}const h=lama.apply(this,arguments);
  document.querySelectorAll('.mi[data-t="KS"],.mi[data-t="KB"],.mi[data-t="LL"],.mi[data-t="LC"]').forEach(b=>b.style.display=boleh()?'':'none');
  if(['KS','KB','LL','LC'].includes(tab)){$('#xp').style.display='none';$('#xx').style.display='none'}return h};
})();

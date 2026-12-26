/* Arsip Surat, Profil Sekolah, Pemantauan Nilai. Muat SESUDAH surat.js dan jadwal.js */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='CETAK DOKUMEN'),0,['arsip','Arsip Surat','🗂️'],['pantau','Pemantauan Nilai','📊'],['profil','Profil Sekolah','🏫']);
const F=[['nama','Nama sekolah'],['npsn','NPSN'],['alamat','Alamat'],['kelurahan','Kelurahan/Desa'],['kecamatan','Kecamatan'],['kabupaten','Kabupaten'],['provinsi','Provinsi'],['unit','Kode unit nomor surat (mis. SDN-MB01)'],['kepsek','Nama Kepala Sekolah'],['nip','NIP Kepala Sekolah'],['jabatan','Jabatan penanda tangan'],['tempat','Tempat tanda tangan']];
let P={};
const e=v=>esc(v||''),card=h=>`<div class="card" style="overflow-x:auto">${h}</div>`;
const muat=async()=>{try{P=(await call('a_profil',{})).profil||{}}catch(x){toast('Profil sekolah belum terbaca: '+x.message,1)}};
const terap=h=>{const ganti=(lama,baru)=>{if(baru)h=h.split(lama).join(baru)};
  for(const l of ['SD Negeri Muara Bakti 01','SDN Muara Bakti 01'])ganti(l,e(P.nama));
  for(const l of ['SD NEGERI MUARA BAKTI 01','SDN MUARA BAKTI 01'])ganti(l,e(P.nama).toUpperCase());
  if(P.kecamatan)ganti('Kecamatan Babelan','Kecamatan '+e(P.kecamatan));
  if(P.kabupaten){const k=e(P.kabupaten).replace(/^kab(upaten|\.)?\s*/i,'');ganti('Kabupaten Bekasi','Kabupaten '+k);ganti('KABUPATEN BEKASI','KABUPATEN '+k.toUpperCase())}
  if(/^data:image\//.test(P.kop||''))ganti('src="kop.png"',`src="${P.kop}"`);
  return h};
window.PROFIL={terap,kode:()=>String(P.unit||'SDN-MB01').replace(/[^\w.\-]/g,''),
  surat:()=>Object.fromEntries([['kepsek',P.kepsek],['nip',P.nip],['jab',P.jabatan],['tempat',P.tempat]].filter(x=>x[1]))};
for(const k of ['surat','jadwal']){const asli=PG[k];PG[k]=async()=>{await muat();return asli()}}
const d=HTMLIFrameElement.prototype,o=Object.getOwnPropertyDescriptor(d,'srcdoc');
Object.defineProperty(d,'srcdoc',{configurable:true,enumerable:true,get:o.get,set(v){o.set.call(this,terap(String(v)))}});

PG.profil=async()=>{
  await muat();let kop=P.kop||'';
  $('#m').innerHTML=head('Profil Sekolah','Diisi sekali, dipakai surat, jadwal, dan data sekolah di rapor guru.')+card(`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px">${F.map(([k,l])=>`<label>${l}<input data-pf="${k}" value="${e(P[k])}" style="width:100%"></label>`).join('')}</div><h4>Gambar kop surat</h4><p><input type="file" id="pk" accept="image/*"> <button id="ph">Pakai kop bawaan</button></p><img id="pi" alt="Pratinjau kop" style="max-width:100%;max-height:140px;background:#fff"><p><button class="pr" id="ps">Simpan profil</button></p>`);
  const lihat=()=>{$('#pi').src=kop||'kop.png'};lihat();
  $('#pk').onchange=async ev=>{try{const g=await createImageBitmap(ev.target.files[0]),k=Math.min(1,1400/g.width),c=document.createElement('canvas');c.width=g.width*k;c.height=g.height*k;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(g,0,0,c.width,c.height);kop=c.toDataURL('image/jpeg',.9);lihat()}catch(_){toast('Gambar tidak bisa dibaca.',1)}};
  $('#ph').onclick=()=>{kop='';lihat()};
  $('#ps').onclick=async()=>{const p={kop};document.querySelectorAll('[data-pf]').forEach(i=>p[i.dataset.pf]=i.value.trim().replace(/[<>]/g,''));
    try{await call('a_profil_simpan',{profil:p});P=p;toast('✓ Profil sekolah tersimpan')}catch(x){toast(x.message,1)}}};

PG.arsip=async()=>{
  let data;try{data=await call('a_arsip',{})}catch(x){return toast(x.message,1)}
  const hari=new Date().toLocaleDateString('sv-SE');
  $('#m').innerHTML=head('Arsip Surat','Surat masuk dan keluar.')+card(`<details><summary><b>➕ Catat surat masuk</b></summary>${[['terima','Tanggal diterima','date'],['nomor','Nomor surat'],['tgl','Tanggal surat','date'],['asal','Asal surat'],['hal','Perihal'],['tautan','Tautan berkas di Google Drive (boleh kosong)']].map(([k,l,t])=>`<label style="display:block">${l}<input data-sm="${k}" type="${t||'text'}" value="${k==='terima'?hari:''}" style="width:100%"></label>`).join('')}<p><button class="pr" id="ms">Simpan surat masuk</button></p></details>`)+card(`<p><select id="aj"><option value="keluar">Surat keluar</option><option value="masuk">Surat masuk</option></select> <input type="search" id="ac" placeholder="🔍 Cari nomor, nama, asal, perihal, tahun…" style="width:280px"></p><table id="at" style="width:100%"></table>`);
  const gambar=()=>{const m=$('#aj').value==='masuk',q=$('#ac').value.toLowerCase(),rows=(m?data.masuk:data.keluar).filter(r=>r.join(' ').toLowerCase().includes(q)).reverse();
    $('#at').innerHTML='<tr>'+(m?['Diterima','Nomor','Tgl surat','Asal','Perihal','Berkas']:['Tanggal','Nomor surat','Jenis','Nama / perihal']).map(h=>'<th>'+h).join('')+'</tr>'+(rows.map(r=>'<tr>'+(m?[...r.slice(0,5).map(e),/^https:\/\//.test(r[5])?`<a href="${e(r[5])}" target="_blank" rel="noopener">Buka</a>`:'']:[r[0],r[3],r[4],r[5]].map(e)).map(c=>'<td>'+c).join('')+'</tr>').join('')||'<tr><td colspan="6">Belum ada data.</td></tr>')};
  gambar();$('#aj').onchange=$('#ac').oninput=gambar;
  $('#ms').onclick=async ev=>{const s={};document.querySelectorAll('[data-sm]').forEach(i=>s[i.dataset.sm]=i.value);ev.target.disabled=true;
    try{data=await call('a_masuk',{surat:s});toast('✓ Surat masuk dicatat');document.querySelectorAll('[data-sm]').forEach(i=>{if(i.dataset.sm!=='terima')i.value=''});$('#aj').value='masuk';gambar()}catch(x){toast(x.message,1)}ev.target.disabled=false}};

PG.pantau=async()=>{
  let s,akun=[];try{s=await call('f_status');try{akun=(await call('a_akun')).akun||[]}catch(_){}}catch(x){return toast(x.message,1)}
  const n=v=>String(v||'').toLowerCase().replace(/kelas|\s/g,''),wali=k=>(akun.find(a=>/wali/i.test(a.peran)&&n(a.kelas)===n(k))||{}).nama||'-';
  const lengkap=s.kelas.filter(k=>k.ada&&!k.kurang.length).length;
  $('#m').innerHTML=head('Pemantauan Pengisian Nilai',`${lengkap} dari ${s.kelas.length} kelas sudah lengkap.`)+card(`<p><label><input type="checkbox" id="pb"> Tampilkan yang belum lengkap saja</label></p><table style="width:100%"><tr><th>Kelas<th>Wali kelas<th>Status<th>Mapel yang belum lengkap</tr>${s.kelas.map(k=>{const ok=k.ada&&!k.kurang.length;return `<tr data-ok="${ok?1:''}"><td>${e(nk(k.kelas))}<td>${e(wali(k.kelas))}<td>${!k.ada?'🔴 Belum ada nilai':ok?'✅ Lengkap':'🟡 Belum lengkap'}<td>${k.kurang.map(x=>`<details><summary>${e(x.mapel)}: ${x.siswa.length} siswa</summary>${x.siswa.map(e).join(', ')}</details>`).join('')||'-'}</tr>`}).join('')}</table><p><small>Berdasarkan nilai yang sudah disimpan guru dengan tombol Simpan.</small></p>`);
  $('#pb').onchange=ev=>document.querySelectorAll('tr[data-ok="1"]').forEach(r=>r.hidden=ev.target.checked)};
if(U&&$('#nv').children.length)nav();
})();

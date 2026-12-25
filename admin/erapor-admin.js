/* Menu tambahan panel admin: Format e-Rapor dan Kunci & Arsip */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='CETAK DOKUMEN'),0,['E-RAPOR & ARSIP'],['erf','Format e-Rapor','📤'],['kunci','Kunci & Arsip','🔒']);
const now=new Date(),y=now.getFullYear()-(now.getMonth()<6?1:0);
let smt=now.getMonth()<6?2:1,thn=y+'/'+(y+1);
const key=t=>{t=t.toLowerCase();const P=[['mulok',/muatan lokal|daerah|sunda/],['inggris',/inggris/],['indo',/indonesia/],['agama',/agama|budi pekerti/],['pkn',/pancasila|kewarganegaraan|pkn/],['mtk',/matematika/],['ipas',/ipas|ilmu pengetahuan alam/],['musik',/musik/],['tari',/\btari\b/],['rupa',/\brupa\b/],['teater',/teater/],['pjok',/jasmani|pjok|olahraga/],['kka',/koding|artifisial|\bkka\b/]];const p=P.find(x=>x[1].test(t));return p?p[0]:t.replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()};
const muatZip=()=>window.JSZip?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';s.onload=ok;s.onerror=()=>no(new Error('Pustaka ZIP gagal dimuat.'));document.head.appendChild(s)});
async function baca(file){
  const buf=await file.arrayBuffer(),z=await JSZip.loadAsync(buf),xml=async p=>new DOMParser().parseFromString(await z.file(p).async('string'),'application/xml');
  const sheet=Object.keys(z.files).filter(k=>/^xl\/worksheets\/[^/]+\.xml$/.test(k)).sort()[0],d=await xml(sheet);
  const c=[...d.getElementsByTagName('c')].find(x=>x.getAttribute('r')==='A1');
  const teks=n=>[...n.getElementsByTagName('t')].map(x=>x.textContent).join('');
  let judul=teks(c);
  if(c.getAttribute('t')==='s')judul=teks((await xml('xl/sharedStrings.xml')).getElementsByTagName('si')[+c.getElementsByTagName('v')[0].textContent]);
  else if(!judul)judul=c.textContent;
  const m=/RAPOR\s+(.*?)\s*,\s*KELAS\s+(?:KELAS\s*)?(\d)/i.exec(judul);
  if(!m)throw new Error('bukan format import nilai e-Rapor');
  let s='';new Uint8Array(buf).forEach(b=>s+=String.fromCharCode(b));
  return{kelas:+m[2],mapel:key(m[1]),name:file.name,b64:btoa(s)}}

PG.erf=async()=>{
  const q=SEQ,par={semester:String(smt),tahun:thn},r=await call('er_daftar',par);if(q!==SEQ)return;
  $('#m').innerHTML=head('Format e-Rapor','Unggah sekali tiap semester. Wali kelas menerimanya otomatis.',
   `<select id="es"><option value="1">Semester 1</option><option value="2">Semester 2</option></select><input id="et" value="${esc(thn)}" style="width:130px" aria-label="Tahun pelajaran">`)+
  `<div class="card"><h3>📤 Unggah format</h3><p>Pilih semua file .xlsx dari e-Rapor, boleh beberapa kelas sekaligus. Kelas dan mapel dikenali otomatis. Disimpan untuk <b>Semester ${smt}, ${esc(thn)}</b>.</p><input type="file" id="ef" accept=".xlsx" multiple><p id="ep"></p></div>
  <div class="kg">${[1,2,3,4,5,6].map(k=>{const f=r.files.filter(x=>x.kelas===k);return`<div class="card"><h3>Kelas ${k} <span class="tg ${f.length?'':'w'}">${f.length?f.length+' mapel':'Belum ada'}</span></h3>${f.map(x=>`<div class="tm"><i>📄</i><small>${esc(x.name)}</small></div>`).join('')}${f.length?`<br><button class="dn" data-eh="${k}">Hapus kelas ${k}</button>`:''}</div>`}).join('')}</div>`;
  $('#es').value=smt;
  $('#es').onchange=e=>{smt=+e.target.value;go('erf')};
  $('#et').onchange=e=>{if(/^\d{4}\s*\/\s*\d{4}$/.test(e.target.value)){thn=e.target.value;go('erf')}else{toast('Tulis seperti 2026/2027',1);e.target.value=thn}};
  $('#ef').onchange=async e=>{const fl=[...e.target.files],gagal=[],par={semester:String(smt),tahun:thn};e.target.disabled=true;
    try{await muatZip();let n=0;for(const f of fl){$('#ep')&&($('#ep').textContent=`Mengunggah ${++n} dari ${fl.length}…`);try{await call('er_unggah',{...par,...await baca(f)})}catch(x){gagal.push(f.name+': '+x.message)}}}catch(x){gagal.push(x.message)}
    if(gagal.length)alert('Gagal diunggah:\n\n'+gagal.join('\n'));else toast('✓ '+fl.length+' format tersimpan');go('erf')};
  document.querySelectorAll('[data-eh]').forEach(b=>b.onclick=async()=>{if(!confirm('Hapus semua format kelas '+b.dataset.eh+'?'))return;try{await call('er_hapus',{...par,kelas:+b.dataset.eh});go('erf')}catch(x){toast(x.message,1)}})};

PG.kunci=async()=>{
  const q=SEQ,s=await call('f_status'),A=(await call('f_daftar')).arsip,C=(await call('f_cadangan')).cadangan;if(q!==SEQ)return;
  const ops=a=>a.map((x,i)=>`<option value="${i}">${esc(x.join(' · '))}</option>`).join('');
  $('#m').innerHTML=head('Kunci & Arsip','Kunci nilai, cek kelengkapan, arsip, dan pemulihan.','<button class="gh" data-kk="" data-b="1">🔓 Buka semua</button><button class="pr" data-kk="">🔒 Kunci semua</button>')+
  `<div class="card"><h3>Kunci dan kelengkapan</h3>${s.kelas.map(k=>`<div class="tm"><i>${k.kunci?'🔒':'🔓'}</i><div style="flex:1"><b>${esc(nk(k.kelas))}</b><small>${!k.ada?'Belum ada nilai':k.kurang.length?'Belum lengkap':'✅ Lengkap'}</small>${k.kurang.map(x=>`<details><summary>${esc(x.mapel)}: ${x.siswa.length} siswa</summary>${x.siswa.map(esc).join(', ')}</details>`).join('')}</div><button class="gh" data-kk="${esc(k.kelas)}" data-b="${k.kunci?1:''}">${k.kunci?'Buka':'Kunci'}</button></div>`).join('')}</div>
  <div class="card"><h3>Arsip semester</h3><div class="fl"><input id="al" placeholder="2026-2027 Ganjil"><button class="pr" id="ab">Arsipkan sekarang</button></div><div class="fl"><select id="as">${ops(A)}</select><button class="gh" id="av">Lihat</button></div><div id="ah"></div></div>
  <div class="card"><h3>Pulihkan cadangan</h3><div class="fl"><select id="cs2">${ops(C)}</select><button class="gh" id="cp2">Pulihkan</button></div></div>
  <div class="card"><h3>Mulai Semester 2</h3><p>Semua nilai diarsipkan lalu dikosongkan. Kelas tetap terkunci sampai Anda membukanya.</p><button class="dn" id="s2">Mulai Semester 2</button></div>`;
  const jalan=fn=>async e=>{const b=e.currentTarget;b.disabled=true;try{await fn()}catch(x){toast(x.message,1)}b.disabled=false};
  document.querySelectorAll('[data-kk]').forEach(b=>b.onclick=jalan(async()=>{const k=b.dataset.kk,buka=!!b.dataset.b;if(!confirm((buka?'Buka kunci ':'Kunci ')+(k?nk(k):'semua kelas')+'?'))return;await call('f_kunci',{kelas:k,buka});go('kunci')}));
  $('#ab').onclick=jalan(async()=>{await call('f_arsip',{label:$('#al').value});toast('✓ Diarsipkan');go('kunci')});
  $('#av').onclick=jalan(async()=>{if(!A.length)return;const[label,kelas]=A[$('#as').value],r=await call('f_lihat',{label,kelas});$('#ah').innerHTML=`<div class="tw"><table><tr><th>Nama${r.mapel.map(m=>'<th>'+esc(m)).join('')}</tr>${r.siswa.map(x=>`<tr><td>${esc(x.nama)}${x.n.map(v=>'<td>'+esc(v??'-')).join('')}</tr>`).join('')}</table></div>`});
  $('#cp2').onclick=jalan(async()=>{if(!C.length)return;const[tanggal,kelas]=C[$('#cs2').value];if(!confirm('Pulihkan '+nk(kelas)+' ke keadaan '+tanggal+'?'))return;await call('f_pulihkan',{tanggal,kelas});toast('✓ Dipulihkan')});
  $('#s2').onclick=jalan(async()=>{const yakin=prompt('Sudah buat salinan spreadsheet? Ketik SEMESTER 2 untuk melanjutkan.');if(!yakin)return;const r=await call('f_semester2',{yakin});alert('Selesai. Arsip: '+r.label);go('kunci')})};
})();

/* ===== FILE e-RAPOR LANGSUNG JADI: format import cukup dipasang sekali per mapel, lalu unduh dari menu nilai.
   Format asli tetap diperlukan karena berisi kode unik siswa dan TP dari e-Rapor. Disimpan di perangkat ini. ===== */
(()=>{
ER.auto=true;ER.valid=true; /* TP di bawah KKTP = R, sisanya T, dan selalu lolos validasi */
const HAL=['DN','Nilai','NR'];
const kunciMapel=m=>erKey(D.mapel[m].nama)||erNama(D.mapel[m].nama);
const kunci=m=>['rr_fmt',USER?USER.nip:'',KELAS,D.sek.Semester,D.sek['Tahun Pelajaran'],kunciMapel(m)].join('|');
const baca=m=>{try{return JSON.parse(localStorage.getItem(kunci(m)))}catch(e){return null}};
const keB64=buf=>{let s='';new Uint8Array(buf).forEach(b=>s+=String.fromCharCode(b));return btoa(s)};
const dariB64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer;
const bolehUbahTP=m=>!(USER&&USER.peran==='Wali Kelas'&&/agama|\bPAI\b/i.test(D.mapel[m].nama));

/* pasangkan TP e-Rapor dengan TP aplikasi: teks yang sama dulu, sisanya menurut urutan */
function pasangkan(f,m){
  erAtur(f,m);const tp=D.mapel[m].tp||[],isi=tp.map((t,k)=>erNama(t)?k:-1).filter(k=>k>=0),pakai=new Set();
  f.tps.forEach(t=>{const k=isi.find(i=>!pakai.has(i)&&erNama(tp[i])===erNama(t.desc));t.map=k??-1;if(k!=null)pakai.add(k)});
  f.tps.forEach(t=>{if(t.map<0){const k=isi.find(i=>!pakai.has(i));if(k!=null){t.map=k;pakai.add(k)}}})}

/* isi TP di menu Mapel & TP dari format e-Rapor */
function isiTP(f,m,tanya){
  if(!bolehUbahTP(m))return false;
  const M=D.mapel[m],lama=(M.tp||[]).map(t=>erNama(t)),baru=f.tps.map(t=>t.desc);
  if(baru.every((t,k)=>lama[k]===erNama(t))&&lama.slice(baru.length).every(t=>!t))return false;
  if(lama.some(Boolean)&&!tanya())return false;
  M.tp=Array.from({length:10},(_,k)=>baru[k]||'');return true}

async function pasang(files){
  try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  const ok=[],gagal=[];let ubah=false,jawab=null;
  /* satu pertanyaan saja untuk semua mapel */
  const tanya=()=>jawab??(jawab=confirm('Samakan TP di aplikasi dengan TP e-Rapor untuk semua mapel?\n\nOK = ya (disarankan)\nBatal = TP aplikasi tetap'));
  for(const fi of files){try{
    const buf=await fi.arrayBuffer(),f=await erParse(buf,fi.name),m=f.mapel;
    if(m<0)throw new Error('mapel "'+f.mapelTxt+'" tidak dikenali');
    const kls=erKlsNo(D.sek.Kelas);if(f.kelasNo&&kls&&f.kelasNo!==kls)throw new Error('format untuk kelas '+f.kelasNo+', sedangkan yang dibuka kelas '+D.sek.Kelas);
    localStorage.setItem(kunci(m),JSON.stringify({name:fi.name,b64:keB64(buf)}));
    if(isiTP(f,m,tanya))ubah=true;ok.push(D.mapel[m].nama)}catch(e){gagal.push(fi.name+': '+e.message)}}
  if(ubah)save();draw();
  if(ok.length)toast('✓ Format e-Rapor terpasang: '+ok.join(', ')+(ubah?'. TP terisi, tekan Simpan.':''));
  if(gagal.length)alert('File berikut tidak bisa dipakai:\n\n'+gagal.join('\n'))}

async function unduhFile(m){
  const s=baca(m);if(!s)return;
  try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  if(tpBeda(m)&&!confirm('TP aplikasi berbeda dengan TP e-Rapor, sehingga tanda T/R bisa tidak tepat. Tetap unduh?'))return;
  try{const f=await erParse(dariB64(s.b64),s.name);pasangkan(f,m);
    const H=erHitung(f),c=erRingkas(H);
    if(!(c.siap+c.sebagian)){alert('Belum ada Nilai Akhir untuk '+D.mapel[m].nama+'. Lengkapi Tugas, UH, UTS, dan SAS dulu.');return}
    const w=erPeringatan(f,c);if(w&&!confirm(w))return;
    erSimpan(await erBangun(f,H),f.name);toast('✓ File e-Rapor '+D.mapel[m].nama+' diunduh')
  }catch(e){alert('Gagal membuat file: '+e.message)}}

/* format diunggah admin; diambil otomatis sekali tiap kelas/semester/tahun dibuka */
const ST={};
const kunciSt=()=>[USER?USER.nip:'',KELAS,D.sek.Kelas,D.sek.Semester,D.sek['Tahun Pelajaran']].join('|');
const gambarKartu=()=>{const e=document.getElementById('ea');if(e)e.outerHTML=kartu()};
async function sinkron(){
  const id=kunciSt();if(!USER||!D.mapel.length||ST[id])return;const st=ST[id]={muat:1,n:0,tp:{}};
  try{const r=await apiCall({act:'er_ambil',token:TOKEN,kelas:D.sek.Kelas,semester:String(D.sek.Semester),tahun:String(D.sek['Tahun Pelajaran'])});
    if(r.err)throw new Error(r.msg||r.err);if(kunciSt()!==id){delete ST[id];return}
    await erMuatZip();const ada=new Set();
    for(const x of r.files){const f=await erParse(dariB64(x.b64),x.name),m=f.mapel;if(m<0)continue;
      localStorage.setItem(kunci(m),JSON.stringify({name:x.name,b64:x.b64,server:1}));ada.add(m);st.tp[m]=f.tps.map(t=>t.desc)}
    D.mapel.forEach((_,m)=>{const s=baca(m);if(s&&s.server&&!ada.has(m))localStorage.removeItem(kunci(m))});
    st.n=ada.size
  }catch(e){st.galat=e.message}
  st.muat=0;gambarKartu()}
const tpBeda=m=>{const b=(ST[kunciSt()]||{tp:{}}).tp[m];if(!b||!bolehUbahTP(m))return false;const l=(D.mapel[m].tp||[]).map(t=>erNama(t));return !b.every((t,k)=>l[k]===erNama(t))||l.slice(b.length).some(Boolean)};
function samakanTP(){
  const st=ST[kunciSt()],ms=Object.keys(st.tp).map(Number).filter(tpBeda);
  if(!ms.length||!confirm('Ganti TP aplikasi dengan TP e-Rapor untuk '+ms.length+' mapel?\n\n'+ms.map(m=>D.mapel[m].nama).join('\n')))return;
  ms.forEach(m=>{D.mapel[m].tp=Array.from({length:10},(_,k)=>st.tp[m][k]||'')});save();draw();toast('✓ TP disamakan. Tekan Simpan Data.')}

async function unduhSemua(){
  try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  try{const z=new JSZip(),lewat=[];let n=0;
    for(let m=0;m<D.mapel.length;m++){const s=baca(m);if(!s)continue;
      const f=await erParse(dariB64(s.b64),s.name);pasangkan(f,m);const H=erHitung(f),c=erRingkas(H);
      if(c.siap!==c.n||c.tdkvalid){lewat.push(D.mapel[m].nama+' ('+c.siap+' dari '+c.n+' siswa siap)');continue}
      z.file(f.name,await erBangun(f,H,'uint8array'));n++}
    if(lewat.length&&!confirm('Mapel berikut belum lengkap dan TIDAK ikut diunduh:\n\n'+lewat.join('\n')+(n?'\n\nUnduh '+n+' mapel yang sudah lengkap?':''))&&n)return;
    if(!n){if(!lewat.length)alert('Belum ada format yang terpasang.');return}
    erSimpan(await z.generateAsync({type:'blob'}),'e-Rapor_Nilai_Kelas_'+erKlsNo(D.sek.Kelas)+'.zip');toast('✓ '+n+' file e-Rapor diunduh')
  }catch(e){alert('Gagal membuat ZIP: '+e.message)}}

function kartu(){
  const M=D.mapel[mp];if(!M)return'';sinkron();
  const s=baca(mp),st=ST[kunciSt()]||{},n=D.siswa.length,jadi=D.siswa.filter((_,i)=>akhir(mp,i)!=null).length;
  const beda=Object.keys(st.tp||{}).map(Number).filter(tpBeda).length;
  const info=st.muat?'⏳ Mengambil format dari server…':st.galat?'⚠️ Format tidak bisa diambil: '+esc(st.galat):st.n?`✅ Format dari admin siap (${st.n} mapel).${s?'':' Mapel ini belum diunggah.'}`:`⚠️ Admin belum mengunggah format kelas ${esc(D.sek.Kelas)}, semester ${esc(D.sek.Semester)}, ${esc(D.sek['Tahun Pelajaran'])}.`;
  return `<div class="card" id="ea"><h3>File e-Rapor · ${esc(M.nama)}</h3>
  <p>${info}<br>Nilai Akhir lengkap: <b id="ea-n">${jadi}</b> dari ${n} siswa.</p>
  <div class="bar">${s?'<button class="p" data-ea="unduh">⬇ Unduh mapel ini</button>':''}${st.n?'<button data-ea="semua">⬇ Unduh semua mapel (ZIP)</button>':''}${beda?`<button data-ea="tp">Samakan TP (${beda} mapel)</button>`:''}</div>
  ${st.muat||st.n?'':'<details><summary>Pasang file sendiri</summary><input type="file" data-ea="file" accept=".xlsx" multiple></details>'}
  <small>TP di bawah KKTP ditandai R, lainnya T. Jika nilai di bawah 100 tanpa TP di bawah KKTP, TP terendah ditandai R.</small></div>`}

for(const v of HAL){const asli=V[v];if(asli)V[v]=function(){return kartu()+asli.apply(this,arguments)}}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.ea==='file'){const f=[...e.target.files];e.target.value='';if(f.length)pasang(f)}});
document.addEventListener('click',e=>{if(e.target.dataset&&e.target.dataset.ea==='unduh')unduhFile(mp);const a=e.target.dataset&&e.target.dataset.ea;if(a==='tp')samakanTP();if(a==='semua')unduhSemua()});
document.addEventListener('input',e=>{const x=document.getElementById('ea-n');if(x&&e.target.type==='number')x.textContent=D.siswa.filter((_,i)=>akhir(mp,i)!=null).length});
})();

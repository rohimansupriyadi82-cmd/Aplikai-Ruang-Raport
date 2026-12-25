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
function isiTP(f,m){
  if(!bolehUbahTP(m))return false;
  const M=D.mapel[m],lama=(M.tp||[]).map(t=>erNama(t)),baru=f.tps.map(t=>t.desc);
  if(baru.every((t,k)=>lama[k]===erNama(t))&&lama.slice(baru.length).every(t=>!t))return false;
  if(lama.some(Boolean)&&!confirm(`TP ${M.nama} di aplikasi berbeda dengan TP di format e-Rapor:\n\n${baru.map((t,k)=>`${k+1}. ${t}`).join('\n')}\n\nOK = ganti TP aplikasi dengan TP e-Rapor (nilai per TP / UH ke-n akan mengikuti urutan ini).\nBatal = TP aplikasi tetap.`))return false;
  M.tp=Array.from({length:10},(_,k)=>baru[k]||'');return true}

async function pasang(files){
  try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  const ok=[],gagal=[];let ubah=false;
  for(const fi of files){try{
    const buf=await fi.arrayBuffer(),f=await erParse(buf,fi.name),m=f.mapel;
    if(m<0)throw new Error('mapel "'+f.mapelTxt+'" tidak dikenali');
    const kls=erKlsNo(D.sek.Kelas);if(f.kelasNo&&kls&&f.kelasNo!==kls)throw new Error('format untuk kelas '+f.kelasNo+', sedangkan yang dibuka kelas '+D.sek.Kelas);
    localStorage.setItem(kunci(m),JSON.stringify({name:fi.name,b64:keB64(buf)}));
    if(isiTP(f,m))ubah=true;ok.push(D.mapel[m].nama)}catch(e){gagal.push(fi.name+': '+e.message)}}
  if(ubah)save();draw();
  if(ok.length)toast('✓ Format e-Rapor terpasang: '+ok.join(', ')+(ubah?'. TP terisi, tekan Simpan.':''));
  if(gagal.length)alert('File berikut tidak bisa dipakai:\n\n'+gagal.join('\n'))}

async function unduhFile(m){
  const s=baca(m);if(!s)return;
  try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  try{const f=await erParse(dariB64(s.b64),s.name);pasangkan(f,m);
    const H=erHitung(f),c=erRingkas(H);
    if(!(c.siap+c.sebagian)){alert('Belum ada Nilai Akhir untuk '+D.mapel[m].nama+'. Lengkapi Tugas, UH, UTS, dan SAS dulu.');return}
    const w=erPeringatan(f,c);if(w&&!confirm(w))return;
    erSimpan(await erBangun(f,H),f.name);toast('✓ File e-Rapor '+D.mapel[m].nama+' diunduh')
  }catch(e){alert('Gagal membuat file: '+e.message)}}

/* format bawaan (js/format-erapor.js, terkunci): dibuka cukup sekali di tiap perangkat */
const un64=t=>new Uint8Array(dariB64(t));
async function aktifkan(){
  const P=window.ER_PAKET,smt=/genap|^\s*(2|ii)\b/i.test(String(D.sek.Semester))?2:1;
  if(erKlsNo(D.sek.Kelas)!==P.kelas||smt!==P.smt){alert(`Format bawaan hanya untuk kelas ${P.kelas} semester ${P.smt}.`);return}
  const kode=prompt('Masukkan kode aktivasi format e-Rapor:');if(!kode)return;
  let isi;
  try{const k0=await crypto.subtle.importKey('raw',new TextEncoder().encode(kode.trim().toUpperCase()),'PBKDF2',false,['deriveKey']);
    const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:un64(P.salt),iterations:P.iter,hash:'SHA-256'},k0,{name:'AES-GCM',length:256},false,['decrypt']);
    isi=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(P.iv)},k,un64(P.data))))
  }catch(e){alert('Kode aktivasi salah.');return}
  await pasang(isi.map(x=>new File([dariB64(x.b64)],x.name)))}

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
  const M=D.mapel[mp],s=baca(mp),n=D.siswa.length,jadi=D.siswa.filter((_,i)=>akhir(mp,i)!=null).length;
  return `<div class="card"><h3>File e-Rapor · ${esc(M.nama)}</h3>
  <p>Nilai Akhir lengkap: <b id="ea-n">${jadi}</b> dari ${n} siswa. ${s?`Format terpasang: <small>${esc(s.name)}</small>`:(window.ER_PAKET?'Tekan <b>Aktifkan format</b>, cukup sekali di perangkat ini.':'Pasang dulu <b>format import nilai</b> dari e-Rapor (cukup sekali per mapel tiap semester).')}</p>
  <div class="bar">${s?'<button class="p" data-ea="unduh">⬇ Unduh Nilai Format e-Rapor</button><button data-ea="semua">⬇ Semua mapel (ZIP)</button>':window.ER_PAKET?'<button class="p" data-ea="aktif">Aktifkan format</button>':''}
  <label style="cursor:pointer;padding:8px 14px;border:1px solid #94a3b8;border-radius:10px">📂 ${s?'Ganti format':'Pasang format e-Rapor'}<input type="file" data-ea="file" accept=".xlsx" multiple hidden></label></div>
  <small>Nilai Rapor dan kolom TP terisi otomatis: TP di bawah KKTP = R, lainnya = T. Jika nilai rapor di bawah 100 dan tidak ada TP di bawah KKTP, TP dengan nilai terendah ditandai R agar diterima e-Rapor. Isi nilai UH/TP agar pilihan TP sesuai kemampuan tiap siswa.</small></div>`}

for(const v of HAL){const asli=V[v];if(asli)V[v]=function(){return kartu()+asli.apply(this,arguments)}}
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.ea==='file'){const f=[...e.target.files];e.target.value='';if(f.length)pasang(f)}});
document.addEventListener('click',e=>{if(e.target.dataset&&e.target.dataset.ea==='unduh')unduhFile(mp);const a=e.target.dataset&&e.target.dataset.ea;if(a==='aktif')aktifkan();if(a==='semua')unduhSemua()});
document.addEventListener('input',e=>{const x=document.getElementById('ea-n');if(x&&e.target.type==='number')x.textContent=D.siswa.filter((_,i)=>akhir(mp,i)!=null).length});
})();

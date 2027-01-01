/* Seragam Senin-Jumat per kelas. Muat PALING AWAL, sebelum skrip jadwal (admin dan guru).
   Disimpan sebagai baris khusus "SERAGAM" bersama jadwal, jadi server tidak perlu diubah. */
(()=>{
const PIL=['Putih-Merah','Seragam Olah Raga','Pakaian Adat','Batik Sekolah','Muslim','Pramuka'],LAMA={'PUTIH-MERAH':0,'OLAHRAGA':1,'ADAT':2,'BATIK SEKOLAH':3,'MUSLIM':4,'PRAMUKA':5},HARI=['Senin','Selasa','Rabu','Kamis','Jumat'];
/* gambar seragam (SVG), warnanya mengikuti jenis seragam */
const BAJU='M11 4h5q4 4 8 0h5l8 7-4 6-4-3v13H11V14l-4 3-4-6z',CLN='M11 28h18l1 11h-8l-2-6-2 6h-8z';
const svg=isi=>`<svg viewBox="0 0 40 40" style="width:10mm;height:10mm;flex:none">${isi}</svg>`;
const baju=(w,x='')=>`<path d="${BAJU}" fill="${w}" stroke="#334" stroke-width="1.2"/>${x}`,bawah=w=>`<path d="${CLN}" fill="${w}" stroke="#334" stroke-width="1.2"/>`;
const GBR=[
 svg(baju('#fff','<path d="M18 7h4l1 3-2 13-1 2-1-2-2-13z" fill="#d7192a"/>')+bawah('#d7192a')),
 svg(baju('#1e88e5','<path d="M11 15h18v4H11z" fill="#ffd23f"/>')+bawah('#0d3b66')),
 svg(baju('#6d1b7b','<path d="M16 4l4 12 4-12M20 16v12" fill="none" stroke="#ffca28" stroke-width="2.5"/>')+bawah('#8d4a1f')+'<path d="M11 28h18" stroke="#ffca28" stroke-width="3"/>'),
 svg(baju('#8d5524','<g fill="#ffe0a3"><circle cx="15" cy="12" r="2"/><circle cx="25" cy="12" r="2"/><circle cx="20" cy="18" r="2"/><circle cx="15" cy="24" r="2"/><circle cx="25" cy="24" r="2"/></g>')+bawah('#2b2b2b')),
 svg(baju('#fff','<path d="M20 7v21" stroke="#1b8a5a" stroke-width="3"/><path d="M15 5q5 7 10 0" fill="none" stroke="#1b8a5a" stroke-width="2.5"/>')+bawah('#1b8a5a')),
 svg(baju('#c19a6b','<path d="M15 4l5 11 5-11" fill="none" stroke="#d7192a" stroke-width="3"/><path d="M20 15l-2 7h4z" fill="#fff" stroke="#d7192a"/>')+bawah('#5d3a1a'))];
const ikon=v=>GBR[PIL.indexOf(v)]??GBR[LAMA[v]]??'';
const data={},asli=window.fetch.bind(window);
const nk=k=>String(k||'').toUpperCase().replace(/KELAS|\s/g,'');
const e=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const panel=()=>document.getElementById('srg');
const isian=()=>[...panel().querySelectorAll('select')].map(s=>s.value);
const isiWali=()=>[...document.querySelectorAll('#wli input')].map(s=>s.value.trim());
function gambar(kelas){
  const t=document.getElementById('jt');if(!t)return;
  let p=panel();if(!p){p=document.createElement('div');p.id='srg';t.parentElement.after(p)}
  p.dataset.kls=nk(kelas);const v=(data[nk(kelas)]||[]).map(x=>PIL[LAMA[x]]||x);
  p.innerHTML='<h3>👕 Seragam Senin - Jumat</h3><div style="display:flex;flex-wrap:wrap;gap:8px">'+HARI.map((h,i)=>`<label style="flex:1;min-width:140px">${h}<br><select style="width:100%"><option value=""></option>${[...new Set([...PIL,v[i]].filter(Boolean))].map(o=>`<option ${o===v[i]?'selected':''}>${e(o)}</option>`).join('')}</select><span style="display:flex;justify-content:center;height:10mm;margin-top:4px">${ikon(v[i])}</span></label>`).join('')+'</div>';
  let b=document.getElementById('wli');if(!b){b=document.createElement('div');b.id='wli';t.parentElement.before(b)}
  b.innerHTML=`<h3>✍️ Wali ${e(kelas)} (isi manual)</h3><p style="display:flex;flex-wrap:wrap;gap:8px">${['Nama wali kelas dan gelar','NIP (boleh kosong)'].map((l,i)=>`<input placeholder="${l}" aria-label="${l}" value="${e((wali[nk(kelas)]||[])[i])}" style="flex:1;min-width:220px">`).join('')}</p>`;
  b.onchange=()=>{wali[p.dataset.kls]=isiWali();document.getElementById('js')?.click()};
  p.onchange=x=>{if(x.target.tagName==='SELECT')x.target.nextElementSibling.innerHTML=ikon(x.target.value);data[p.dataset.kls]=isian();document.getElementById('js')?.click()}}
/* Kelas tambahan 3A/3B/5A/5B menumpang di jadwal kelas induk, ditandai "@A|" di kolom Waktu */
const virt={},wali={},cache=new Map();let sudah='',antre=Promise.resolve();
const jawab=d=>new Response(JSON.stringify(d),{headers:{'Content-Type':'application/json'}});
const tag=x=>(/^@([A-Z])\|/.exec(x[0])||[])[1]||'';
function tambah(){
  const jk=document.getElementById('jk');if(!jk||!document.getElementById('jt'))return;
  for(const o of [...jk.options]){
    if(!['3','5'].includes(nk(o.value)))continue;let akhir=o;
    for(const h of 'AB'){const v=o.value+' '+h;if([...jk.options].some(x=>nk(x.value)===nk(v)))continue;
      virt[v]={induk:o.value,h};const n=new Option(o.textContent+' '+h,v);akhir.after(n);akhir=n}}}
function muatInduk(a,o,q,baru){
  const k=q.token+'|'+q.kelas;let c=cache.get(k);
  if(baru||!c||Date.now()-c.t>3e5){c={t:Date.now(),p:asli(a,{...o,body:JSON.stringify({...q,act:'j_muat',baris:undefined})}).then(r=>r.json())};cache.set(k,c);
    const buang=()=>{if(cache.get(k)===c)cache.delete(k)};c.p.then(d=>{if(!d.ok)buang()}).catch(buang)}
  return c.p.then(d=>JSON.parse(JSON.stringify(d)))}
async function siapkan(a,o,q){
  if(sudah===q.token)return;sudah=q.token;
  for(const op of [...(document.getElementById('jk')?.options||[])])
    if(!virt[op.value])await muatInduk(a,o,{...q,kelas:op.value}).catch(()=>{})}
let induk='',rombel='';try{rombel=localStorage.getItem('rr_rombel')||''}catch(_){}
setInterval(()=>{
  const el=document.getElementById('jdw');let n=document.getElementById('rmb');
  if(!el||!['3','5'].includes(nk(induk))){n?.remove();return}
  if(n?.dataset.k===induk)return;n?.remove();
  n=document.createElement('p');n.id='rmb';n.dataset.k=induk;
  n.innerHTML=`<label><b>Jadwal kelas</b> <select>${['','A','B'].map(h=>`<option value="${h}" ${h===rombel?'selected':''}>${e(induk+(h?' '+h:''))}</option>`).join('')}</select></label>`;
  n.querySelector('select').onchange=x=>{rombel=x.target.value;try{localStorage.setItem('rr_rombel',rombel)}catch(_){}document.querySelector('[data-t="Jadwal"]')?.click()};
  el.before(n)},500);
async function muat(a,o,q){
  tambah();
  let v=virt[q.kelas],h=v?v.h:'',nama=q.kelas;const t=document.getElementById('jt'),utama=t&&document.getElementById('jk')?.value===nama;
  const pj=document.getElementById('jk');if(utama){t.style.opacity=.35;t.style.pointerEvents='none';pj.disabled=true}
  try{
    const p={...q,kelas:v?v.induk:q.kelas},d=document.getElementById('jk')?await muatInduk(a,o,p):await(await asli(a,o)).json();
    if(!d.ok||!Array.isArray(d.baris))return jawab(d);
    /* halaman guru: pilih rombel A/B hanya untuk jadwal kelas 3 dan 5 */
    if(!document.getElementById('jk')){induk=d.kelas||q.kelas;
      if(rombel&&['3','5'].includes(nk(induk))){h=rombel;nama=induk+' '+h;v=virt[nama]={induk,h}}}
    if(document.getElementById('jk'))siapkan(a,o,p);
    dimuat.add(nk(nama));delete sama[nk(nama)];
    if(utama){tampil=nama;tersimpan=ubahKe}
    let rows=d.baris.filter(x=>tag(x)===h).map(x=>h?[x[0].slice(3),...x.slice(1)]:x);
    const s=rows.find(x=>x[0]==='SERAGAM'),w=rows.find(x=>x[0]==='WALI');
    if(v){d.kelas=nama;if(d.ttd)delete d.ttd.wali;delete d.wali}
    const k=nk(d.kelas||nama);data[k]=s?s.slice(1,6):[];jam[k]=[];rows.forEach(x=>{if(/^JAM:/.test(x[0]))jam[k][x[0].slice(4)]=x.slice(1,7)});wali[k]=w?[w[1],w[2]]:['',''];
    d.baris=rows.filter(x=>x!==s&&x!==w&&!/^JAM:/.test(x[0])).map(x=>x.map(c=>/^ilmu pengetahuan alam/i.test(c)?'IPAS':c));
    if(utama){gambar(nama);setTimeout(alatJam);setTimeout(()=>selesai=nama,300)}
    return jawab(d)}
  finally{if(utama){t.style.opacity='';t.style.pointerEvents='';pj.disabled=false;setTimeout(()=>cekCadangan(nk(nama)),700)}}}
async function simpan(a,o,q){
  const v=virt[q.kelas],h=v?v.h:'',k=nk(q.kelas),p=panel(),aktif=p&&p.dataset.kls===k;
  const sr=aktif?isian():data[k]||[],w=aktif?isiWali():wali[k]||['',''];
  const J=aktif?jamLayar():jam[k]||[];
  const blok=(q.baris||[]).filter(x=>x[0]!=='SERAGAM'&&x[0]!=='WALI'&&!/^JAM:/.test(x[0]));
  J.forEach((x,i)=>{if(x&&x.some(Boolean))blok.push(['JAM:'+i,...x])});
  if(sr.some(Boolean))blok.push(['SERAGAM',...sr,'']);
  if(w.some(Boolean))blok.push(['WALI',...w,'','','','']);
  const induk={...q,kelas:v?v.induk:q.kelas};
  if(!dimuat.has(k))return gagal('Jadwal '+q.kelas+' belum selesai dimuat, jadi tidak disimpan.');
  cadangkan(k,{baris:q.baris||[],s:sr,w,j:J});
  const lama=await muatInduk(a,o,induk,['3','5'].includes(nk(induk.kelas)));
  if(!lama.ok)return jawab(lama);
  const dulu=lama.baris.filter(x=>tag(x)===h&&!/(SERAGAM|WALI|JAM:\d+)$/.test(x[0]));
  if(hitung(dulu)>0&&!hitung(q.baris||[])&&!confirm('Semua mapel '+q.kelas+' akan DIKOSONGKAN di server. Lanjutkan?'))return gagal('Dibatalkan, jadwal lama tetap ada.');

  const semua=[...lama.baris.filter(x=>tag(x)!==h),...blok.map(x=>h?['@'+h+'|'+x[0],...x.slice(1)]:x)];
  const ciri=JSON.stringify(blok);if(sama[k]===ciri)return jawab({ok:true});
  const res=await(await asli(a,{...o,body:JSON.stringify({...induk,baris:semua})})).json();
  if(!res.ok)return jawab(res);
  const cek=await muatInduk(a,o,induk,true);
  const sidik=b=>JSON.stringify(b.map(x=>x.slice(1,7).map(c=>String(c??'').trim())));
  if(!cek.ok||sidik(cek.baris)!==sidik(semua))return jawab({ok:false,msg:'Sebagian jadwal tidak tersimpan di server. Jangan tutup halaman, hubungi pembuat aplikasi.',error:'Sebagian jadwal tidak tersimpan di server.'});
  data[k]=sr;wali[k]=w;jam[k]=J;sama[k]=ciri;return jawab(res)}
/* isian yang belum tersimpan disimpan dulu sebelum pindah kelas atau mencetak semua */
let ubahKe=0,tersimpan=0,tampil='',menyimpan=false;
const belum=()=>ubahKe!==tersimpan&&!!document.getElementById('jk');
const tandai=ev=>{if(ev.target.closest?.('#jt,#srg,#wli'))ubahKe++};
document.addEventListener('input',tandai,true);document.addEventListener('change',tandai,true);
document.addEventListener('click',ev=>{if(ev.target.closest?.('#jb,#jc'))ubahKe++},true);
const dimuat=new Set(),sama={},menunggu={};let jeda=0;
const gagal=m=>{status('🔴 GAGAL: '+m,'#b91c1c');return jawab({ok:false,err:m,msg:m})};
const hitung=b=>b.reduce((n,x)=>n+x.slice(1,7).filter(c=>String(c??'').trim()).length,0);
function status(teks,warna){const t=document.getElementById('jt');if(!t)return;let n=document.getElementById('stm');
  if(!n){n=document.createElement('p');n.id='stm';t.parentElement.before(n)}
  n.style.cssText='font-weight:700;padding:8px 12px;border-radius:10px;border:2px solid '+warna+';color:'+warna;n.textContent=teks}
const kunciC=k=>'rr_cad_'+k;
const bacaC=k=>{try{return JSON.parse(localStorage.getItem(kunciC(k)))}catch(_){return null}};
function cadangkan(k,c){const l=bacaC(k);if(l&&hitung(c.baris)<hitung(l.baris)/2)return;try{localStorage.setItem(kunciC(k),JSON.stringify({...c,t:Date.now()}))}catch(_){}}
function cekCadangan(k){
  const t=document.getElementById('jt'),c=bacaC(k);document.getElementById('pulih')?.remove();if(!t||!c||panel()?.dataset.kls!==k)return;
  const isiL=barisTabel().filter(terisi).map(tr=>[1,2,3,4,5,6].map(j=>tr.querySelector(`[data-j="${j}"]`)?.value||'')),layar=isiL.flat().filter(Boolean).length;
  if(hitung(c.baris)<layar||!hitung(c.baris)||JSON.stringify(isiL)===JSON.stringify(c.baris.map(x=>x.slice(1,7)).filter(x=>x.some(Boolean))))return;
  const b=document.createElement('button');b.id='pulih';b.type='button';b.className='pr';
  b.textContent=`♻️ Pulihkan cadangan ${new Date(c.t).toLocaleString('id-ID')} (${hitung(c.baris)} kotak, di layar ${layar})`;
  b.onclick=()=>{if(!confirm('Ganti isi layar dengan cadangan ini?'))return;
    while(barisTabel().length<c.baris.length){const n=barisTabel().length;document.getElementById('jb').click();if(barisTabel().length===n)break}
    barisTabel().forEach((tr,i)=>tr.querySelectorAll('[data-j]').forEach(x=>{x.value=c.baris[i]?.[x.dataset.j]||'';x.dispatchEvent(new Event('input',{bubbles:true}))}));
    data[k]=c.s;wali[k]=c.w;jam[k]=c.j;gambar(document.getElementById('jk').value);alatJam();ubahKe++;b.remove();amankan()};
  t.parentElement.before(b)}
const jadwalkan=ev=>{if(!ev.target.closest?.('#jt,#srg,#wli,#jb,#jc'))return;
  status('🟡 Belum tersimpan…','#b45309');clearTimeout(jeda);jeda=setTimeout(()=>amankan(),1000)};
['input','change','click'].forEach(n=>document.addEventListener(n,ev=>{if(n!=='click'||ev.target.closest?.('#jb,#jc'))jadwalkan(ev)}));
async function amankan(){
  for(let n=0;n<2&&belum();n++){document.getElementById('js').click();await antre;await new Promise(z=>setTimeout(z,150))}
  return !belum()}
document.addEventListener('change',ev=>{
  const jk=ev.target;if(jk.id!=='jk'||!(belum()||menyimpan))return;
  ev.stopImmediatePropagation();const tujuan=jk.value;jk.value=tampil;if(menyimpan)return;
  menyimpan=true;jk.disabled=true;
  amankan().then(ok=>{menyimpan=false;jk.disabled=false;
    if(!ok)return alert('Isian '+tampil+' BELUM tersimpan. Periksa internet, klik Simpan, lalu coba pindah lagi.');
    jk.value=tujuan;jk.dispatchEvent(new Event('change'))})},true);
addEventListener('beforeunload',ev=>{if(belum()){ev.preventDefault();ev.returnValue=''}});
/* daftar kelas diingat supaya langsung muncul saat menu Jadwal dibuka lagi */
let daftar=null;try{daftar=JSON.parse(localStorage.getItem('rr_kelas'))}catch(_){}
const ingat=r=>{r.clone().json().then(d=>{if(!d.ok||!d.kelas?.length)return;daftar={ok:true,kelas:d.kelas.map(k=>({kelas:k.kelas}))};try{localStorage.setItem('rr_kelas',JSON.stringify(daftar))}catch(_){}}).catch(()=>{});return r};
/* keterangan selama menunggu server */
let mulai=0;setInterval(()=>{
  const t=document.getElementById('jt'),jk=document.getElementById('jk');let n=document.getElementById('sts');
  if(!t||!jk||t.rows.length){mulai=0;n?.remove();return}
  mulai=mulai||Date.now();const lama=Date.now()-mulai>20000;
  if(!n){n=document.createElement('p');n.id='sts';n.style.cssText='font-weight:700;color:#0a6b5d';t.parentElement.before(n)}
  const teks=(jk.options.length?'⏳ Memuat jadwal dari server…':'⏳ Memuat daftar kelas dari server…')+(lama?' Server lambat atau tidak menjawab.':'');
  if(n.dataset.t===teks)return;n.dataset.t=teks;n.textContent=teks+' ';
  if(lama){const b=document.createElement('button');b.type='button';b.textContent='🔄 Coba lagi';b.onclick=()=>{mulai=0;cache.clear();go('jadwal')};n.append(b)}},400);
window.fetch=(a,o)=>{
  let q;try{q=JSON.parse(o.body)}catch(_){}
  if(q&&q.act==='a_ringkas'){
    const jk=document.getElementById('jk');
    if(jk&&!jk.options.length&&daftar){asli(a,o).then(ingat).catch(()=>{});return Promise.resolve(jawab(daftar))}
    return asli(a,o).then(ingat)}
  if(q&&q.act==='j_simpan'){
    let J=menunggu[q.kelas];
    if(J){Object.assign(J,{a,o,q,versi:ubahKe});return J.h.then(x=>x.clone())}
    J=menunggu[q.kelas]={a,o,q,versi:ubahKe};
    const h=J.h=antre.then(()=>{delete menunggu[J.q.kelas];return simpan(J.a,J.o,J.q)});
    status('⏳ Menyimpan dan memeriksa di server… jangan tutup halaman.','#0a6b5d');
    antre=h.then(x=>x.clone().json()).then(d=>{if(!d.ok)return status('🔴 GAGAL: '+(d.msg||d.err||'server menolak'),'#b91c1c');tersimpan=Math.max(tersimpan,J.versi);
      if(J.versi!==ubahKe)return clearTimeout(jeda),jeda=setTimeout(amankan,300),status('🟡 Masih ada isian baru yang belum tersimpan…','#b45309');
      status('✅ Sudah dibaca ulang dari server dan cocok: '+J.q.kelas+', '+hitung((J.q.baris||[]).filter(x=>!/(SERAGAM|WALI|JAM:\d+)$/.test(x[0])))+' kotak mapel, pukul '+new Date().toLocaleTimeString('id-ID'),'#15803d')})
      .catch(()=>status('🔴 GAGAL: server tidak menjawab. Periksa internet lalu klik Simpan.','#b91c1c'));return h.then(x=>x.clone())}
  if(q&&q.act==='j_logo')cache.clear();
  return q&&q.act==='j_muat'?muat(a,o,q):asli(a,o)};
/* Jam Siang: mulai 13.00, tiap jam 35 menit. Jam tetap bisa diketik sendiri. */
document.addEventListener('click',ev=>{
  if(!ev.target.closest?.('#jsg'))return;ev.stopImmediatePropagation();ev.preventDefault();
  const f=x=>String(x/60|0).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');
  document.querySelectorAll('#jt [data-j="0"]').forEach((el,i)=>{
    const terisi=[...el.closest('tr').querySelectorAll('[data-j]')].some(c=>c!==el&&c.value),m=780+35*i;
    el.value=i<7||terisi?f(m)+'-'+f(m+35):'';el.dispatchEvent(new Event('input',{bubbles:true}))})},true);
/* Jam berbeda per hari: disimpan sebagai baris "JAM:nomor" (kotak biru di tiap hari) */
const jam={},HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const pagi=i=>{const f=x=>String(x/60|0).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');let n=390,a=n;for(let k=0;k<=i;k++){a=n;n+=k===1?15:35}return f(a)+'-'+f(n)};
const barisTabel=()=>[...document.querySelectorAll('#jt tr')].filter(tr=>tr.querySelector('[data-j]'));
const terisi=tr=>[...tr.querySelectorAll('[data-j]')].some(c=>c.value);
const jamLayar=()=>{const o=[];barisTabel().filter(terisi).forEach((tr,k)=>o[k]=HR.map((_,c)=>{const v=tr.querySelector(`.jh[data-c="${c}"]`)?.value.trim()||'';return c===5&&v===pagi(k)?'':v}));return o};
setInterval(()=>{if(document.getElementById('jt')?.rows.length){kotakJam();alatCepat();tombolSemua()}},500);
const simpanNanti=()=>{const k=panel()?.dataset.kls;if(k)jam[k]=jamLayar();document.getElementById('js')?.click()};
/* jam siang = jam pertama mulai pukul 11 ke atas */
const siang=w=>parseInt(w)>=11;
const jumat=i=>{const f=x=>String(x/60|0).padStart(2,'0')+'.'+String(x%60).padStart(2,'0'),n=780+35*i;return f(n)+'-'+f(n+35)};
function kotakJam(){
  const k=panel()?.dataset.kls;if(!k)return;
  const ya=siang(document.querySelector('#jt [data-j="0"]')?.value),alat=document.getElementById('ajm');
  if(alat)alat.hidden=!ya;
  if(!ya){document.querySelectorAll('#jt .jh').forEach(x=>x.remove());return}
  barisTabel().forEach((tr,i)=>{for(let c=4;c<6;c++){
    const td=tr.querySelector(`[data-j="${c+1}"]`)?.parentElement;if(!td||td.querySelector('.jh'))continue;
    const x=document.createElement('input');x.className='jh';x.dataset.c=c;x.placeholder='jam '+HR[c];x.value=jam[k]?.[i]?.[c]||(c===5?pagi(i):jumat(i));
    x.style.cssText='width:100%;min-width:150px;margin-bottom:4px;background:#d6f0ff;border:1px solid #00a2e8;font-weight:700;text-align:center';
    x.oninput=ev=>ev.stopPropagation();x.onchange=simpanNanti;td.prepend(x)}})}
function alatJam(){
  const t=document.getElementById('jt');if(!t)return;
  if(!t.dataset.jam){t.dataset.jam=1;new MutationObserver(()=>kotakJam()).observe(t,{childList:true,subtree:true})}
  t.querySelectorAll('.jh').forEach(x=>x.remove());kotakJam();
  if(document.getElementById('ajm'))return;
  const d=document.createElement('p');d.id='ajm';
  d.innerHTML=`<b style="color:#0077b6">🕒 Jam khusus per hari</b> <select><option value="4">Jumat</option><option value="5">Sabtu</option></select> mulai <input value="13.00" size="5"> <button type="button" class="gh">Isi jam</button> <button type="button" class="gh">Hapus</button><br><small>Khusus jam siang: Senin-Kamis mengikuti kolom Waktu, Jumat mulai 13.00, Sabtu jam pagi.</small>`;
  t.parentElement.before(d);
  const [isi,hapus]=d.querySelectorAll('button'),f=x=>String(x/60|0).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');
  const kolom=()=>barisTabel().map(tr=>[tr,tr.querySelector(`.jh[data-c="${d.querySelector('select').value}"]`)]);
  isi.onclick=()=>{const m=/^(\d{1,2})[.:](\d\d)$/.exec(d.querySelector('input').value.trim());if(!m)return alert('Tulis jam mulai seperti 13.00');
    let n=+m[1]*60+ +m[2];kolom().forEach(([tr,x])=>{if(x)x.value=terisi(tr)?f(n)+'-'+f(n+=35):''});simpanNanti()};
  hapus.onclick=()=>{kolom().forEach(([,x])=>{if(x)x.value=''});simpanNanti()}}
/* cetak: tambah kolom Waktu biru di depan hari yang jamnya berbeda dari hari di kirinya */
function kolomJam(h){
  const m=/<title>Jadwal (.*?)<\/title>/.exec(h);if(!m||h.includes('class="wj"'))return h;
  const k=nk(m[1].replace(/&amp;/g,'&')),J=panel()?.dataset.kls===k?jamLayar():jam[k]||[];
  const doc=new DOMParser().parseFromString(h,'text/html'),[kepala,...isi]=doc.querySelectorAll('table tr'),sg=isi.filter(tr=>tr.classList.contains('sg')),rows=isi.filter(tr=>!sg.includes(tr));
  rows.forEach(tr=>{const td=tr.cells[1];if(td&&td.colSpan===6){td.colSpan=1;for(let i=0;i<5;i++)tr.append(td.cloneNode(true))}});
  const hari=[...kepala.cells].slice(1),sel=rows.map(tr=>[...tr.cells].slice(1)),sgSel=sg.map(tr=>[...tr.cells].slice(1)),utamaW=rows.map(tr=>tr.cells[0].textContent.trim());
  const efektif=c=>{if(c<4||!siang(utamaW[0]))return utamaW;
    return rows.map((tr,i)=>/[a-z]/i.test(sel[i][c]?.textContent||'')?J[i]?.[c]||(c===5?pagi(i):jumat(i)):'')};
  let kiri=utamaW.join(),ada=0;
  for(let c=0;c<6;c++){const w=efektif(c);
    if(c===5&&!w.some(Boolean))continue;
    if(w.join()===kiri)continue;kiri=w.join();ada++;
    const baru=(tag,teks)=>{const x=doc.createElement(tag);x.className='wj';x.textContent=teks;return x};
    hari[c].before(baru('th','Waktu'));rows.forEach((tr,i)=>sel[i][c].before(baru('td',w[i])));sgSel.forEach(x=>x[c].before(baru('td','')))}
  if(!ada)return h;
  doc.querySelector('colgroup')?.remove();
  const gaya=doc.createElement('style');gaya.textContent=`html body table tr .wj{width:23mm;background:#00b0f0!important;color:#000!important;font-size:9.5pt!important;font-weight:800;padding:0!important;white-space:nowrap}html body table tr th.w{width:23mm;font-size:9.5pt}html body table tr td{font-size:9.5pt!important}html body table tr td i{font-size:10pt!important}`;
  doc.body.append(gaya);
  return (/^\s*<!doctype/i.test(h)?'<!doctype html>':'')+doc.documentElement.outerHTML}
/* nama wali kelas yang diketik sendiri mengganti nama otomatis */
function isiTtd(h){
  const m=/<title>Jadwal (.*?)<\/title>/.exec(h);if(!m)return h;
  const k=nk(m[1].replace(/&amp;/g,'&')),p=panel(),[n,i]=p&&p.dataset.kls===k?isiWali():wali[k]||[];
  const tambahan=Object.keys(virt).some(x=>nk(x)===k);
  if(!n&&!tambahan)return h;
  return h.replace(/<br>Wali Kelas<b>[\s\S]*?<\/footer>/,()=>`<br>Wali Kelas<b>${e(n||'(.................................)')}</b>${i?'NIP. '+e(i):''}</div></footer>`)}
/* tambahkan baris seragam ke semua hasil cetak, PDF, PNG dan pratinjau */
function sisip(h){
  const m=/<title>Jadwal (.*?)<\/title>/.exec(h);if(!m||h.includes('class="sg"'))return h;
  const p=panel(),k=nk(m[1].replace(/&amp;/g,'&')),v=p&&p.dataset.kls===k?isian():data[k];
  if(!v||!v.some(Boolean))return h;
  return h.replace('</table>',()=>`<tr class="sg"><th class="w">👕 Seragam</th>${HARI.map((_,i)=>`<td style="background:#fff;color:#22304a;font-weight:800"><div style="display:flex;align-items:center;justify-content:center;gap:1.5mm">${ikon(v[i])}<span>${e(v[i]||'-')}</span></div></td>`).join('')}<td style="background:#fff;color:#22304a">-</td></tr></table>`)}
/* F4 mendatar, margin 1 cm, huruf besar, tabel memenuhi sisa tinggi kertas */
function besar(h){
  if(!h.includes('<title>Jadwal ')||h.includes('id="besar"'))return h;
  const n=(h.match(/<tr style="height:/g)||[]).length,f=n>12?8.5:n>10?9.5:n>8?11:12.5,B='html body ';
  const css=`@page{size:330mm 215mm;margin:10mm}${B.trim()}{margin:0!important;display:flex;flex-direction:column;box-sizing:border-box}
@media screen{html body{width:330mm!important;height:215mm!important;padding:10mm!important}}
@media print{html body{width:310mm!important;height:194mm!important;padding:0!important}}
${B}.bdr{flex:none}${B}header{flex:none;padding-top:2mm;padding-bottom:2mm}${B}h1{font-size:28pt}${B}header p{font-size:13pt;line-height:1.3}${B}.k{font-size:22pt}
${B}table{flex:1 1 0;min-height:0;height:100%;border-spacing:1.2mm;margin:1mm 0}
${B}table tr:first-child{height:10mm}${B}table tr.sg{height:12mm}${B}table tr th{font-size:17pt;padding:.5mm}${B}table tr th em{display:none}${B}table tr th.w{font-size:12.5pt}
${B}table tr td{font-size:${f}pt!important;line-height:1.05;padding:0 1mm!important}
${B}table tr td i{font-size:${f+3}pt!important}${B}table tr td.ist{font-size:${f+1}pt!important}
${B}footer{flex:none;font-size:12pt;margin:0;line-height:1.25}${B}footer b{margin-top:10mm!important}
${B}header{padding-top:1mm;padding-bottom:1mm}${B}h1{line-height:1.15;margin:0}${B}header p{line-height:1.2;margin:0}
${B}table tr td{line-height:1}${B}table tr td div{line-height:1}${B}table tr td i{line-height:1;vertical-align:middle}
${B}table tr th{line-height:1.15}${B}footer{line-height:1.15}`+(n>8&&n<=10?`${B}h1{font-size:23pt}${B}header p{font-size:11.5pt}${B}table tr th{font-size:15pt}${B}table tr td svg{width:8mm!important;height:8mm!important}${B}footer{font-size:11pt}${B}footer b{margin-top:8mm!important}`:'')+(n>10?`${B}table tr td{padding:0 .5mm!important;border-bottom-width:.8mm}${B}table tr td i{font-size:${f+1}pt!important;line-height:1}${B}table tr th{font-size:13pt;padding:0}${B}table tr th.w{font-size:9.5pt}${B}h1{font-size:22pt}${B}footer{font-size:10pt}${B}footer b{margin-top:8mm!important}`:'');
  return h.replace(/<tr style="height:[\d.]+mm">/g,'<tr>').replace(/Pramuka\/Paskibra/g,'Pramuka/<wbr>Paskibra').replace('</style>',()=>'</style><style id="besar">'+css+'</style>')}
/* cetak: mapel sama berurutan dalam satu hari digabung jadi satu kotak tinggi */
function gabung(h){
  if(!h.includes('<title>Jadwal ')||h.includes('data-gb'))return h;
  const doc=new DOMParser().parseFromString(h,'text/html'),grid=[];
  doc.querySelectorAll('table tr').forEach(tr=>{let k=0;const g={};[...tr.cells].forEach(c=>{if(c.classList.contains('wj'))return;c.classList.add('c'+(k+1));if(!tr.classList.contains('sg')&&c.tagName==='TD'&&k>0)g[k]=c;k+=c.colSpan});grid.push(g)});
  for(let k=1;k<=6;k++){let atas=null;for(const g of grid){const c=g[k];
    if(c&&atas&&c.colSpan===atas.colSpan&&/[a-z]/i.test(c.textContent)&&c.textContent.trim()===atas.textContent.trim()){atas.rowSpan++;c.remove()}else atas=c||null}}
  doc.querySelectorAll('style').forEach(x=>x.textContent=x.textContent.replace(/(th|td):nth-child\((\d+)\)/g,'$1.c$2'));
  doc.body.dataset.gb=1;
  return (/^\s*<!doctype/i.test(h)?'<!doctype html>':'')+doc.documentElement.outerHTML}
/* Isi Cepat: isian manual di tabel tetap bisa dipakai */
function alatCepat(){
  const t=document.getElementById('jt'),sel=t?.querySelector('select[data-j="1"]');if(!sel||document.getElementById('cpt'))return;
  const d=document.createElement('div');d.id='cpt';d.style.cssText='border:2px solid #0a7f6e;border-radius:12px;padding:10px 14px;margin:10px 0';
  d.innerHTML=`<b>⚡ Isi Cepat</b><p>Mapel <select>${sel.innerHTML}</select> mulai jam ke <input type="number" min="1" max="15" value="1" style="width:70px"> sebanyak <input type="number" min="1" max="15" value="1" style="width:70px"> jam</p><p>${HR.map((h,i)=>`<label style="margin-right:12px"><input type="checkbox" value="${i+1}"> ${h}</label>`).join('')}<label><input type="checkbox" data-semua> <b>Semua hari</b></label></p><button type="button" class="pr">Isi sekarang</button> <button type="button" class="gh">Kosongkan</button>`;
  t.parentElement.before(d);
  const hari=[...d.querySelectorAll('[type=checkbox][value]:not([data-semua])')].filter(c=>c.value!=='on'),[mulai,banyak]=d.querySelectorAll('[type=number]');
  d.querySelector('[data-semua]').onchange=e=>hari.forEach(c=>c.checked=e.target.checked);
  const jalankan=isi=>{
    const v=isi?d.querySelector('select').value:'',h=hari.filter(c=>c.checked).map(c=>c.value),a=+mulai.value-1,n=+banyak.value;
    if(isi&&!v)return alert('Pilih mapelnya dulu.');if(!h.length)return alert('Centang minimal satu hari.');if(!(a>=0&&n>=1&&a+n<=15))return alert('Periksa jam ke dan jumlah jam.');
    const sel=(i,j)=>t.querySelector(`[data-i="${i}"][data-j="${j}"]`);
    while(!sel(a+n-1,1)&&barisTabel().length<15)document.getElementById('jb').click();
    const kena=[];for(let i=a;i<a+n;i++)for(const j of h){const x=sel(i,j);if(x)kena.push(x)}
    if(kena.some(x=>x.value&&x.value!==v)&&!confirm(isi?'Ada kotak yang sudah terisi. Ganti?':'Kosongkan kotak terpilih?'))return;
    kena.forEach(x=>{x.value=v;x.dispatchEvent(new Event('input',{bubbles:true}));x.dispatchEvent(new Event('change',{bubbles:true}))});
    document.getElementById('js')?.click()};
  const [ok,kosong]=d.querySelectorAll('button');ok.onclick=()=>jalankan(true);kosong.onclick=()=>jalankan(false)}
/* Semua kelas: tiap kelas satu halaman F4 dalam satu kali cetak / Simpan PDF */
let selesai='';
const tunggu=ms=>new Promise(r=>setTimeout(r,ms));
async function semuaKelas(b){
  const jk=document.getElementById('jk'),awal=jk.value,halaman=[],lewat=[],label=b.textContent;b.disabled=true;
  const pindah=async v=>{selesai='';let ganti=false;const mo=new MutationObserver(()=>ganti=true);mo.observe(document.getElementById('jt'),{childList:true});jk.value=v;jk.dispatchEvent(new Event('change'));
    if(jk.value!==v)throw Error('Dibatalkan.');
    for(let i=0;selesai!==v||!ganti;i++){if(i>450)throw Error(v+' tidak bisa dimuat. Periksa internet.');await tunggu(100)}mo.disconnect();await tunggu(400)};
  try{
    if(!await amankan())throw Error('Masih ada isian yang belum tersimpan. Klik Simpan dulu.');
    cache.clear();
    const daftarK=[...jk.options].map(o=>o.value);
    for(const [n,v] of daftarK.entries()){
      b.textContent=`Memuat ${n+1} dari ${daftarK.length}…`;await pindah(v);
      if(![...document.querySelectorAll('#jt [data-j]')].some(x=>x.dataset.j!=='0'&&x.value)){lewat.push(v);continue}
      let h='';document.body.appendChild=f=>{h=f.srcdoc||'';return f};
      try{document.getElementById('jp').onclick()}finally{delete document.body.appendChild}
      if(h)halaman.push(h);else lewat.push(v)}
    await pindah(awal);
    if(!halaman.length)throw Error('Belum ada kelas yang jadwalnya terisi.');
    document.getElementById('csk')?.remove();
    const f=document.createElement('iframe');f.id='csk';f.style.cssText='position:fixed;left:-9999px;top:0;width:330mm;height:215mm;border:0';
    f.onload=()=>setTimeout(()=>{f.contentWindow.focus();f.contentWindow.print()},1500);
    f.srcdoc='<!doctype html><title>Semua Kelas</title><style>@page{size:330mm 215mm;margin:10mm}html,body{margin:0}iframe{display:block;width:310mm;height:194mm;border:0;break-after:page;break-inside:avoid}iframe:last-child{break-after:auto}</style>'+halaman.map(h=>'<iframe srcdoc="'+h.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;')+'"></iframe>').join('');
    document.body.appendChild(f);
    if(lewat.length)alert(halaman.length+' kelas siap dicetak. Belum terisi: '+lewat.join(', '))
  }catch(x){alert(x.message)}
  finally{b.disabled=false;b.textContent=label}}
function tombolSemua(){
  const jp=document.getElementById('jp');if(!jp||document.getElementById('jsm'))return;
  const b=document.createElement('button');b.id='jsm';b.type='button';b.className='pr';b.textContent='📚 PDF Semua Kelas';b.onclick=()=>semuaKelas(b);jp.after(' ',b)}
const P=HTMLIFrameElement.prototype,d=Object.getOwnPropertyDescriptor(P,'srcdoc');
Object.defineProperty(P,'srcdoc',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,besar(gabung(kolomJam(sisip(isiTtd(String(v)))))))}});
})();

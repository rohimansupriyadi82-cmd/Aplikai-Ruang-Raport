
let D=structuredClone(AWAL);
let tab='Beranda',mp=0,si=0,jenis='Rapor Akhir',semua=false;
const $=s=>document.querySelector(s),esc=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let dirty=false,tt,rev=0,autoT=null,autoOff=false,autoJam='';const stat=()=>{const s=$('#st'),f=$('#fab');if(s){s.className='chip '+(dirty?'warn':'ok');s.textContent=dirty?(autoOff?'● Belum disimpan (simpan otomatis berhenti)':'● Belum disimpan'):(autoJam?'✓ Tersimpan otomatis '+autoJam:'✓ Tersimpan')}if(f)f.classList.toggle('show',dirty)};
const toast=t=>{const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.classList.remove('show'),3200)};
const DKEY=()=>'rr_draf_'+(USER?USER.nip:'')+'_'+KELAS;
let drafT=null,drafGagal=false;
function tulisDraf(){clearTimeout(drafT);if(!dirty||!USER||!KELAS)return;try{localStorage.setItem(DKEY(),JSON.stringify({ver:VER,t:Date.now(),data:bangunData()}))}catch(e){if(!drafGagal){drafGagal=true;toast('Draf di perangkat gagal dibuat. Sering-seringlah menekan Simpan.')}}}
addEventListener('pagehide',tulisDraf);document.addEventListener('visibilitychange',()=>{if(document.hidden)tulisDraf()});
const save=()=>{dirty=true;rev++;stat();clearTimeout(drafT);drafT=setTimeout(tulisDraf,400);jadwalAuto()};
/* Simpan otomatis: 60 detik setelah perubahan terakhir, hanya menyimpan Data Rapor (ringan).
   Tab Nilai & Leger di spreadsheet diperbarui saat guru menekan tombol Simpan. */
const AUTO_MS=60000;
function jadwalAuto(){if(autoT||autoOff||!USER)return;autoT=setTimeout(()=>{autoT=null;simpanOto()},AUTO_MS)}
function simpanOto(){if(!dirty||autoOff||!USER)return;if(menyimpan)return jadwalAuto();simpanServer(false,true)}
const simpan=()=>simpanServer(false);
const SV='<button class="p sv">💾 Simpan</button>';
const inp=(p,v,x='')=>`<input data-p="${p}" value="${esc(v)}" ${x}>`,area=(p,v)=>`<textarea rows="3" data-p="${p}">${esc(v)}</textarea>`;
const avg=a=>{a=a.filter(x=>x!==''&&x!=null&&!isNaN(x)).map(Number);return a.length?a.reduce((s,x)=>s+x,0)/a.length:null};
const nil=(m,i)=>{const n=D.nilai[m][i]||(D.nilai[m][i]={f:[],t:[],s:[]});n.g=n.g||[];return n};
const DEF={tgs:30,uh:20,uts:20,sas:30},BOB=()=>{const b=D.bobot;if(!b||b.tgs==null)return{...DEF};const g=k=>{const v=parseFloat(b[k]);return isNaN(v)||v<0?0:v};return{tgs:g('tgs'),uh:g('uh'),uts:g('uts'),sas:g('sas')}},nTG=(m,i)=>avg(nil(m,i).g);
const nUH=(m,i)=>avg(nil(m,i).f),nUTS=(m,i)=>{const n=nil(m,i),u=avg([n.u]);return u!=null?u:avg(n.t)},nSAS=(m,i)=>avg(nil(m,i).s);
const akhir=(m,i)=>{const w=BOB(),c=[[nTG(m,i),w.tgs],[nUH(m,i),w.uh],[nUTS(m,i),w.uts],[nSAS(m,i),w.sas]].filter(x=>x[1]>0),b=c.reduce((s,x)=>s+x[1],0);return b&&c.every(x=>x[0]!=null)?c.reduce((s,x)=>s+x[0]*x[1],0)/b:null},pts=(m,i)=>nUTS(m,i),r=v=>v==null?'':Math.round(v+1e-9);
function capaian(m,i){const M=D.mapel[m],n=nil(m,i),a=M.tp.map((t,k)=>[avg([n.f[k],n.t[k]]),t]).filter(x=>x[0]!=null&&x[1]);if(!a.length)return['',''];
const K=+M.kktp,e=Math.round((100-K)/3),kata=v=>v>100-e?'menunjukkan penguasaan yang sangat baik dalam':v>K+e?'menunjukkan penguasaan yang baik dalam':v>=K?'menunjukkan penguasaan yang cukup baik dalam':'perlu pendampingan dalam';
return[Math.max,Math.min].map((f,q)=>{const x=a.find(y=>y[0]===f(...a.map(z=>z[0])));if(q&&a.length<2)return'';return `Ananda ${D.siswa[i][0]} ${q&&x[0]>=K?'perlu penguatan dalam':kata(x[0])} ${x[1]}`})}
const bul=v=>Math.round(v*100)/100,total=i=>bul(D.mapel.reduce((s,_,m)=>s+(akhir(m,i)||0),0));
const peringkat=i=>1+D.siswa.filter((_,j)=>total(j)>total(i)).length;
const totPts=i=>bul(D.mapel.reduce((s,_,m)=>s+(pts(m,i)||0),0)),rankPts=i=>1+D.siswa.filter((_,j)=>totPts(j)>totPts(i)).length;
const autoCat=(i,p)=>{const f=p?pts:akhir,v=D.mapel.map((M,m)=>[M,r(f(m,i))]).filter(x=>x[1]!==''),k=v.filter(x=>x[1]<+x[0].kktp).map(x=>x[0].nama);return !v.length?'':k.length?'Ananda sudah berusaha. Mari tingkatkan lagi pemahaman pada '+k.slice(0,3).join(', ')+(k.length>3?' dan mata pelajaran lainnya':'')+' dengan pendampingan guru dan orang tua.':'Ananda sudah mencapai tujuan pembelajaran dengan baik. Pertahankan dan terus kembangkan semangat belajar.'};
const hc=(m,i)=>{const v=akhir(m,i);return v==null?'':r(v)<+D.mapel[m].kktp?'low':'ok'};
const cat=(i,p)=>{const x=D.plus[i]||{};return x.catM&&x.cat?x.cat:autoCat(i,p)};
const pilih=()=>`<select id="si">${D.siswa.map((s,i)=>`<option value="${i}" ${i==si?'selected':''}>${i+1}. ${esc(s[0])}</option>`).join('')}</select>`;
const F=['Nama Lengkap','NISN','L/P','Nama Panggilan','Tempat, Tanggal Lahir','Agama','Alamat','Nama Ayah','Nama Ibu','Pekerjaan Ayah','Pekerjaan Ibu','Jalan','Kelurahan/Desa','Kecamatan','Kab./Kota','Provinsi','Nama Wali','Pekerjaan Wali','Alamat Wali','No. Telepon'];
const V={
Beranda(){const S=D.sek,P=prog(),smt=+S.Semester==2?2:1,
col=[['#1fc98b','#d6f6e6','#0b8f5a'],['#2b95f2','#d9ecff','#1a6fc2'],['#ff8a3d','#ffe8cc','#c9660d'],['#8b4be8','#ebe0ff','#6a2fc4']],
icc=['db','target','edit','print'],icol=['#1fb59b','#e5383b','#f08a1c','#16367d'],go=['Siswa','Mapel & TP','UH','Cetak'],
kk=Math.round(D.mapel.reduce((a,M)=>a+(+M.kktp||0),0)/(D.mapel.length||1)),
qt=[['q1','UH','edit','#1a9f6a','Input<br>Nilai'],['q2','Siswa','people','#2f7fe6','Data<br>Siswa'],['q3','Rekap','doc','#5a3fd1','Leger SAS'],['q4','Cetak','print','#1c3f8f','Cetak<br>Rapor']];
return `<section class="ban"><img class="k" src="${IMG.kids}" alt=""><img class="s" src="${IMG.school}" alt=""><div class="bt"><i class="sapa">Selamat datang${(n=>{if(!n)return '';const[u,...g]=n.split(',');return ' <b class="klip">'+esc([u.toUpperCase(),...g].join(','))+'</b>'})(USER&&(USER.peran=='Wali Kelas'&&D.sek['Wali Kelas']||USER.nama))}</i><h2><small>di</small> Ruang Rapor!</h2><p>Kelola penilaian dan laporan belajar<br>dengan lebih mudah.</p><span class="ul"></span></div></section>
<div class="sg4"><div class="sc c1" data-t="Siswa" tabindex="0" role="button">${ic('people')}<i class="dv"></i><div><b>${D.siswa.length}</b><span>Peserta Didik</span></div></div>
<div class="sc c2" data-t="Mapel & TP" tabindex="0" role="button">${ic('book')}<i class="dv"></i><div><b>${D.mapel.length}</b><span>Mata Pelajaran</span></div></div>
<div class="sc c3" data-t="Mapel & TP" tabindex="0" role="button">${ic('target')}<i class="dv"></i><div><b>${kk}</b><span>KKTP Rata-rata</span></div></div>
<div class="sc c4">${ic('chart')}<i class="dv"></i><div><b>${P.all}%</b><span>Progres Pengisian</span></div></div></div>
<div class="r1"><section class="pn"><div class="ph">${ic('chart')}<span>Progres Pengolahan Nilai</span><select id="smt" class="sp" aria-label="Semester"><option value="1" ${smt==1?'selected':''}>Semester Ganjil</option><option value="2" ${smt==2?'selected':''}>Semester Genap</option></select></div>
<div class="prw">${P.rows.map((r,k)=>`<div class="pr" data-t="${go[k]}" tabindex="0" role="button" title="Buka ${r[0]}">${ic(icc[k]).replace('<svg','<svg style="fill:'+icol[k]+'"')}<span>${r[0]}</span><div class="bar2"><i style="width:${r[1]}%;background:linear-gradient(90deg,${col[k][0]},${col[k][0]}d9)"></i></div><div class="pc" style="background:${col[k][1]};color:${col[k][2]}">${r[1]}%</div></div>`).join('')}</div></section>
<section class="pn"><div class="ph">${ic('bolt')}<span>Akses Cepat</span></div><div class="qa">${qt.map(q=>`<button class="qt ${q[0]}" data-t="${q[1]}">${ic(q[2]).replace('<svg','<svg style="fill:'+q[3]+'"')}<span>${q[4]}</span></button>`).join('')}</div></section></div>
<div class="r2"><section class="pn"><div class="ph">${ic('clock')}<span>Aktivitas Terbaru</span><button class="lnk" id="d-all">${semuaLog?'Ringkas':'Lihat Semua'} ${ic('arrow')}</button></div><div id="d-act">${actHTML()}</div></section>
<section class="pn"><div class="ph">${ic('cal')}<span>Informasi Semester</span></div><div class="is"><img src="${IMG.cal}" alt=""><div><small>Semester</small><b>${smt==2?'Genap':'Ganjil'}</b></div><span class="dv"></span><div class="tg"><small>Tanggal Rapor</small><b>${esc(S['Tanggal Rapor']||'-')}</b><svg viewBox="0 0 64 30" aria-hidden="true"><path d="M2 27C20 23 38 17 52 9" stroke="#f1b20a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M57 2l2 5 5 .5-4 3.5 1.2 5L57 13.5 52.800 16l1.200-5-4-3.500 5-.5z" fill="#f1b20a"/></svg></div></div></section></div>
<div class="r3"><section class="pn" id="d-ds"><div class="ph">${ic('home')}<span>Data Sekolah</span><button class="p sv">Simpan</button></div><div class="pb"><div class="g">${Object.entries(S).map(([k,v])=>`<label>${k}${inp('sek.'+k,v)}</label>`).join('')}</div></div></section>
<section class="pn"><div class="ph">${ic('book')}<span>Nilai per Mapel</span></div><div class="pb">${D.mapel.map((M,m)=>`<p style="margin:0 0 10px">${esc(M.nama)} <small>(${P.ada[m]}/${D.siswa.length})</small><progress max="${P.n}" value="${P.ada[m]}"></progress></p>`).join('')}</div></section></div>`},
Siswa(){return `<div class="card bar"><button id="add">+ Tambah Siswa</button>${SV}<small>Tip: salin blok dari Excel lalu tempel pada kotak pertama.</small></div><div class="tw"><table><tr><th>No${F.map(f=>`<th>${f}`).join('')}</tr>${D.siswa.map((s,i)=>`<tr><td>${i+1}${F.map((_,k)=>`<td>${inp(`siswa.${i}.${k}`,s[k],'style="width:150px"')}`).join('')}</tr>`).join('')}</table></div>`},
'Mapel & TP'(){return `<div class="card bar">${SV}<small>Klik nama mapel untuk membuka KKTP dan TP-nya.</small></div>`+D.mapel.map((M,m)=>`<details class="card"><summary><b>${esc(M.nama)}</b></summary>${bankUI(M,m)}<p>Nama ${inp(`mapel.${m}.nama`,M.nama)} KKTP ${inp(`mapel.${m}.kktp`,M.kktp,'type="number"')}</p>${Array.from({length:10},(_,k)=>`<p>TP ${k+1}${area(`mapel.${m}.tp.${k}`,M.tp[k])}</p>`).join('')}</details>`).join('')},
Nilai(){const M=D.mapel[mp],ids=M.tp.map((t,k)=>t?k:-1).filter(k=>k>=0),cols=[...ids.map(k=>['f',k,'TP '+(k+1)]),...ids.map(k=>['t',k,'ATS '+(k+1)]),['s',0,'SAS 1'],['s',1,'SAS 2']];
return `<div class="card bar"><select id="mp">${D.mapel.map((x,m)=>`<option value="${m}" ${m==mp?'selected':''}>${esc(x.nama)}</option>`).join('')}</select><b>KKTP ${esc(M.kktp)}</b>${SV}<small>Arahkan kursor ke judul kolom untuk membaca TP. Nilai merah = di bawah KKTP. Jika UTS sudah diisi lewat menu UTS, nilai itu yang dipakai sebagai ATS.</small></div><div class="tw"><table class="n"><tr><th>No<th>Nama${cols.map(c=>`<th title="${esc(c[0]=='s'?'':M.tp[c[1]])}">${c[2]}`).join('')}<th>Nilai Rapor<th>Capaian Tertinggi / Terendah</tr>${D.siswa.map((s,i)=>`<tr><td>${i+1}<td style="min-width:170px">${esc(s[0])}${cols.map(c=>`<td>${inp(`nilai.${mp}.${i}.${c[0]}.${c[1]}`,nil(mp,i)[c[0]][c[1]],'type="number" min="0" max="100"')}`).join('')}<td class="c hv ${hc(mp,i)}" id="h${i}">${r(akhir(mp,i))}<td id="d${i}" style="min-width:320px">${capaian(mp,i).map(esc).join('<hr>')}</tr>`).join('')}</table></div>`},
Pelengkap(){const x=D.plus[si]||(D.plus[si]={eks:[],abs:[],kok:'',cat:''});return `<div class="card bar">${pilih()}${SV}</div><div class="card"><h3 id="s-eks">Ekstrakurikuler</h3><table><tr><th>Nama<th>Predikat (A-D)</tr>${[0,1,2,3,4].map(k=>`<tr><td>${inp(`plus.${si}.eks.${k}.0`,x.eks[k]?.[0])}<td>${inp(`plus.${si}.eks.${k}.1`,x.eks[k]?.[1])}</tr>`).join('')}</table>
<h3 id="s-abs">Ketidakhadiran</h3>${['Sakit','Izin','Tanpa Keterangan'].map((l,k)=>`${l} ${inp(`plus.${si}.abs.${k}`,x.abs[k],'type="number" min="0"')} `).join('')}<h3>Kokurikuler</h3>${area(`plus.${si}.kok`,x.kok)}${koUI(si)}<h3>Catatan Wali Kelas</h3>${area(`plus.${si}.cat`,cat(si,0))}</div>`},
ATS(){return `<div class="tw"><table><tr><th>No<th>Nama${D.mapel.map(M=>`<th>${esc(M.nama)}`).join('')}<th>Jumlah<th>Peringkat</tr>${D.siswa.map((s,i)=>`<tr><td>${i+1}<td>${esc(s[0])}${D.mapel.map((_,m)=>`<td class="c">${r(pts(m,i))}`).join('')}<td class="c">${r(totPts(i))}<td class="c">${rankPts(i)}</tr>`).join('')}</table></div>`},
Panduan(){return `<div class="card"><h3>Urutan Pengerjaan</h3><ol><li>Lengkapi data sekolah di Beranda.<li>Isi data siswa, lalu mapel, KKTP, dan TP.<li>Input nilai TP, ATS, dan SAS.<li>Isi ekskul, absensi, kokurikuler, dan catatan.<li>Periksa leger, lalu cetak rapor.</ol></div>`},
Cadangan(){return `<div class="card"><p>Data tersimpan di spreadsheet (server). Cadangan JSON bersifat opsional dan hanya bisa dibuka kembali untuk kelas yang sama.</p><button class="p" id="bk">Simpan Cadangan</button> <label class="b">Buka Cadangan<input type="file" id="rs" accept=".json" hidden></label> <button id="rst">Muat Ulang dari Server</button></div>`},
Rekap(){return `<div class="card bar"><button id="xlr">⬇ Unduh Excel</button><small>Gunakan tombol PDF F4 / Excel F4 di kanan atas untuk laporan lengkap.</small></div><div class="tw"><table id="rk"><tr><th>No<th>Nama${D.mapel.map(M=>`<th>${esc(M.nama)}`).join('')}<th>Jumlah<th>Peringkat</tr>${D.siswa.map((s,i)=>`<tr><td>${i+1}<td>${esc(s[0])}${D.mapel.map((_,m)=>`<td class="c">${r(akhir(m,i))}`).join('')}<td class="c">${r(total(i))}<td class="c">${peringkat(i)}</tr>`).join('')}</table></div>`},
Cetak(){return `<div class="card no bar"><select id="jn">${['Sampul','Identitas','Rapor PTS','Rapor Akhir','Buku Induk','Mutasi'].map(j=>`<option ${j==jenis?'selected':''}>${j}</option>`).join('')}</select> ${pilih()} <label><input type="checkbox" id="all" ${semua?'checked':''}> Semua siswa</label> <button class="p" onclick="pdf()">📄 PDF F4</button><small>Pratinjau di bawah berukuran F4 (215 × 330 mm).</small></div><div class="pv">${(semua?D.siswa.map((_,i)=>i):[si]).map(i=>`<div class="page">${P(i)}</div>`).join('')}</div>`}};
const info=a=>`<table class="id">${a.map(x=>`<tr><td style="width:170px">${x[0]}<td style="width:8px">:<td>${esc(x[1])}</tr>`).join('')}</table>`;
const ttd=(ks)=>{const S=D.sek;return `<div class="sg"><div>Orang Tua/Wali<u>....................</u></div><div>${ks?`Mengetahui,<br>Kepala Sekolah<u>${esc(S['Kepala Sekolah'])}</u>NIP. ${esc(S['NIP Kepala Sekolah'])}`:''}</div><div>${esc(S['Kabupaten'])}, ${esc(S['Tanggal Rapor'])}<br>Wali Kelas ${esc(S['Kelas'])}<u>${esc(S['Wali Kelas'])}</u>NIP. ${esc(S['NIP Wali Kelas'])}</div></div>`};
function P(i){const s=D.siswa[i],S=D.sek,x=D.plus[i]||{eks:[],abs:[]};
const kepala=info([['Nama Peserta Didik',s[0]],['NISN',s[1]],['Sekolah',S['Nama Sekolah']],['Alamat',S['Alamat']],['Kelas / Fase',S['Kelas']+' / '+S['Fase']],['Semester',S['Semester']],['Tahun Ajaran',S['Tahun Pelajaran']]]);
if(jenis=='Sampul')return `<div class="c" style="padding-top:35mm;font-size:18px"><h1>R A P O R</h1><h2>PESERTA DIDIK<br>SEKOLAH DASAR<br>(SD)</h2><p style="margin-top:60mm">Nama Peserta Didik :</p><h2>${esc(s[0])}</h2><p>NISN :</p><h2>${esc(s[1])}</h2><h3 style="margin-top:45mm">${esc(S['Nama Sekolah'])}<br>KEMENTERIAN PENDIDIKAN DASAR DAN MENENGAH<br>REPUBLIK INDONESIA</h3></div>`;
if(jenis=='Identitas')return `<h3>IDENTITAS PESERTA DIDIK</h3>${info(F.map((f,k)=>[f,s[k]]))}${ttd(true)}`;
if(jenis=='Mutasi')return `<h3>KETERANGAN PINDAH SEKOLAH</h3><p>Nama Peserta Didik: ${esc(s[0])}</p><table><tr><th>Tanggal<th>Kelas yang Ditinggalkan<th>Alasan<th>Tanda Tangan Kepala Sekolah, Stempel, dan Orang Tua/Wali</tr>${'<tr style="height:65mm"><td><td><td><td>Kepala Sekolah<br><br><br>____________<br>NIP.<br><br>Orang Tua/Wali<br><br><br>____________</tr>'.repeat(3)}</table>`;
let no=0,seni=0,lok=0,rows='';const P1=jenis=='Rapor PTS',rapor=jenis=='Rapor Akhir';
D.mapel.forEach((M,m)=>{let n;if(M.grup=='seni'){if(!seni++)rows+=`<tr><td class="c">${++no}<td colspan="3">Seni (Pilihan)</tr>`;n='abcd'[seni-1]}else n=++no;
if(M.grup=='mulok'&&!lok++)rows+=`<tr><th colspan="4">MUATAN LOKAL</tr>`;const v=r(P1?pts(m,i):akhir(m,i));
if(rapor){const c=capaian(m,i);rows+=`<tr><td class="c" rowspan="2">${n}<td rowspan="2">${esc(M.nama)}<td class="c" rowspan="2">${v}<td>${esc(c[0])}</tr><tr><td>${esc(c[1])}</tr>`}else rows+=`<tr><td class="c">${n}<td>${esc(M.nama)}<td class="c">${P1?esc(M.kktp):v}<td class="c">${P1?v:v===''?'':v>=M.kktp?'Tercapai':'Belum tercapai'}</tr>`});
const jml=r(P1?totPts(i):total(i));
const tb=`<table><tr><th>No<th>Muatan Pelajaran<th>${P1?'KKTP':'Nilai Akhir'}<th>${rapor?'Capaian Kompetensi':P1?'Nilai':'Keterangan'}</tr>${rows}${rapor?'':`<tr><th colspan="3">JUMLAH SEMUA NILAI<th>${jml}</tr>`}</table>`;
if(P1)return `<h3>${esc(S['Nama Sekolah'])}<br>${esc(S['Alamat'])}</h3><hr><h3>LAPORAN HASIL ASESMEN TENGAH SEMESTER ${esc(S['Semester'])}</h3>${kepala}${tb}<p><b>SARAN-SARAN</b></p><table><tr><td style="height:50px">${esc(cat(i,1))}</tr></table>${ttd()}`;
if(!rapor)return `<h3>BUKU INDUK</h3>${kepala}${tb}${ttd(true)}`;
const ek=[0,1,2,3,4].map(k=>{const [n='-',p='']=x.eks[k]||[],w={A:'Sangat Baik dalam ',B:'Baik dalam ',C:'Cukup Baik dalam ',D:'Kurang dalam '}[p.toUpperCase()];return `<tr><td class="c">${k+1}<td>${esc(n)}<td>${w?esc(w+(D.akt[n]||'mengikuti kegiatan '+n)):''}</tr>`}).join('');
return `<h2>LAPORAN HASIL BELAJAR<br>(RAPOR)</h2>${kepala}<br>${tb}<br><table><tr><th>Kokurikuler</tr><tr><td>${esc(x.kok)}</tr></table><br><table><tr><th>No<th>Ekstrakurikuler<th>Keterangan</tr>${ek}</table><br><table style="width:55%"><tr><th colspan="2">Ketidakhadiran</tr>${['Sakit','Izin','Tanpa Keterangan'].map((l,k)=>`<tr><td>${l}<td>${esc(x.abs[k]||0)} hari</tr>`).join('')}</table><br><table><tr><th>Catatan Wali Kelas</tr><tr><td style="height:40px">${esc(cat(i,0))}</tr><tr><th>Tanggapan Orang Tua/Wali Murid</tr><tr><td style="height:50px"></tr></table>${ttd(true)}`}
const MENU=[['UTAMA',['Beranda','Beranda','home']],['DATA',['Siswa','Siswa','people'],['Mapel & TP','Mapel & TP','book']],['PENILAIAN',['DN','Daftar Nilai LM','doc'],['UH','Ulangan Harian (UH)','edit'],['UTS','ASTS','doc'],['SAS','ASAS/ASAT','doc'],['NR','Nilai Rapor','chart'],['Pelengkap','Ekskul','trophy','eks'],['Pelengkap','Absen & Kokurikuler','cal','abs']],['LAPORAN',['ATS','Leger ATS','doc'],['Rekap','Leger SAS','doc'],['Cetak','Cetak Rapor','print'],['CP','Cetak Pelengkap','print'],['CS','Cetak Sertifikat','trophy'],['ER','Export e-Rapor','grid']],['BANTUAN',['Panduan','Panduan','help'],['Cadangan','Simpan & Cadangan','db']]];
const bankUI=(M,m)=>{const a=AWAL.mapel[m].nama,b=REF.bank[a],c=REF.cp[a];return (c?`<details><summary>Capaian Pembelajaran Fase B</summary>${c.map(x=>`<p><b>${esc(x[0])}</b><br>${esc(x[1])}</p>`).join('')}</details>`:'')+(b?[1,2].map(s=>b[s].length?`<details><summary>Bank TP Kelas IV Semester ${s} (${b[s].length})</summary><p><button data-muat="${m}.${s}">Muat ke TP 1-10</button></p><ol>${b[s].map(x=>`<li>${esc(x)}`).join('')}</ol></details>`:'').join(''):'<p>Bank TP tidak tersedia untuk mapel ini.</p>')};
const tanda=i=>(D.plus[i].ko||REF.ko[i]||[]);
const koUI=i=>`<details><summary>Susun otomatis dari dimensi (centang capaian)</summary><table><tr><th>Dimensi / Sub Dimensi<th>Pilih<th>Capaian</tr>${REF.dim.map(d=>`<tr><td>${esc(d[1])}<br><small>${esc(d[2])}</small><td class="c"><input type="checkbox" data-ko="${d[0]}" ${tanda(i).includes(d[0])?'checked':''}><td>${esc(d[4])}</tr>`).join('')}</table></details>`;
let subt='',semuaLog=false;
const IMG={logo:'img/logo.jpg',foot:'img/foot.jpg',kids:'img/kids.jpg',school:'img/school.jpg',cal:'img/cal.png'};
const ICON={
home:'<path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z"/>',
people:'<path d="M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2.300 0-7 1.200-7 3.500V19h14v-2.500C15 14.200 10.300 13 8 13zm8 0c-.3 0-.6 0-1 .1 1.200.9 2 2 2 3.400V19h6v-2.500c0-2.300-4.700-3.500-7-3.500z"/>',
book:'<path d="M21 5c-1.100-.35-2.330-.5-3.500-.5-1.950 0-4.050.4-5.500 1.500-1.450-1.100-3.550-1.500-5.500-1.500S2.450 4.900 1 6v14.650c0 .25.250.5.500.5.100 0 .150-.05.250-.05C3.100 20.450 5.050 20 6.500 20c1.950 0 4.050.4 5.500 1.500 1.350-.85 3.800-1.500 5.500-1.500 1.650 0 3.350.3 4.750 1.050.1.05.150.05.250.05.250 0 .5-.25.5-.5V6c-.6-.45-1.250-.75-2-1zm0 13.500c-1.100-.35-2.300-.5-3.500-.5-1.700 0-4.150.65-5.500 1.500V8c1.350-.85 3.800-1.500 5.500-1.500 1.200 0 2.400.15 3.500.5z"/>',
edit:'<path d="M3 17.250V21h3.750L17.810 9.940l-3.750-3.750zM20.710 7.040a1 1 0 0 0 0-1.410l-2.340-2.340a1 1 0 0 0-1.410 0l-1.830 1.830 3.750 3.750z"/>',
trophy:'<path d="M19 5h-2V3H7v2H5c-1.100 0-2 .9-2 2v1c0 2.550 1.920 4.630 4.390 4.940A5.010 5.010 0 0 0 11 15.900V19H7v2h10v-2h-4v-3.100a5.010 5.010 0 0 0 3.610-2.960C19.080 12.630 21 10.550 21 8V7c0-1.100-.9-2-2-2zM5 8V7h2v3.820C5.840 10.400 5 9.300 5 8zm14 0c0 1.300-.84 2.400-2 2.820V7h2z"/>',
cal:'<path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V9h14zM7 11h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zM7 15h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2z"/>',
doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm-1 7V3.500L18.500 9zM8 13h8v1.500H8zm0 3h8v1.500H8z"/>',
print:'<path d="M19 8H5a3 3 0 0 0-3 3v6h4v4h12v-4h4v-6a3 3 0 0 0-3-3zm-3 11H8v-5h8zm3-7a1 1 0 1 1 0-2 1 1 0 0 1 0 2zM18 3H6v4h12z"/>',
help:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2zm2.070-7.750-.9.920A3.500 3.500 0 0 0 13 15h-2v-.5a4 4 0 0 1 1.170-2.830l1.240-1.260A2 2 0 1 0 10 9H8a4 4 0 1 1 7.070 2.250z"/>',
db:'<path d="M12 3C7.580 3 4 4.340 4 6v12c0 1.660 3.580 3 8 3s8-1.340 8-3V6c0-1.660-3.580-3-8-3zm0 2c3.870 0 6 .98 6 1s-2.130 1-6 1-6-.98-6-1 2.130-1 6-1zm6 13c0 .02-2.130 1-6 1s-6-.98-6-1v-2.200C7.610 16.600 9.680 17 12 17s4.390-.4 6-1.200zm0-5c0 .02-2.130 1-6 1s-6-.98-6-1v-2.200C7.610 11.600 9.680 12 12 12s4.390-.4 6-1.200z"/>',
target:'<path d="M12 2a10 10 0 1 0 10 10h-2a8 8 0 1 1-8-8z"/><path d="M12 6a6 6 0 1 0 6 6h-2a4 4 0 1 1-4-4z"/><circle cx="12" cy="12" r="2"/><path d="M12.700 10.300l6.800-6.800 1.400 1.400-6.800 6.800zM17 2.500h4.500V7l-2-.5-.5-2z"/>',
chart:'<path d="M3 21h18v-2H3zM4 12h4v6H4zM10 8h4v10h-4zM16 4h4v14h-4z"/>',
bolt:'<path d="M7 2v11h3v9l7-12h-4l4-8z"/>',
clock:'<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"/><path d="M13 7h-2v6l5 3 1-1.700-4-2.300z"/>',
arrow:'<path d="M5 11h11.200l-4.600-4.600L13 5l7 7-7 7-1.400-1.400 4.600-4.600H5z"/>',
save:'<path d="M17 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7zm-5 16a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm3-10H5V5h10z"/>',
grid:'<path d="M3 3h18v18H3zm2 2v4h6V5zm8 0v4h6V5zM5 11v4h6v-4zm8 0v4h6v-4zM5 17v2h6v-2zm8 0v2h6v-2z"/>'};
const ic=(n,c='')=>`<svg viewBox="0 0 24 24" class="${c}" aria-hidden="true">${ICON[n]||''}</svg>`;
const wkt=ts=>{const d=new Date(ts),n=new Date(),y=new Date(n);y.setDate(n.getDate()-1);const hm=d.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',hour12:false}).replace('.',':'),s=a=>a.toDateString();return s(d)==s(n)?hm+' WIB':s(d)==s(y)?'Kemarin, '+hm:d.toLocaleDateString('id-ID',{day:'numeric',month:'short'})+', '+hm};
const LOG=()=>D.log||(D.log=[]),pend=new Map();
const actHTML=()=>{const L=LOG().slice(0,semuaLog?12:3);return L.length?L.map(a=>`<div class="al"><i class="ai ${a.k=='i'?'in':'ok'}">${a.k=='i'?'i':'✓'}</i><span>${esc(a.t)}</span><time>${wkt(a.ts)}</time></div>`).join(''):'<div class="al emp">Belum ada aktivitas. Perubahan yang Anda simpan akan muncul di sini.</div>'};
const showLog=()=>{const el=$('#d-act');if(el)el.innerHTML=actHTML()};
const track=p=>{const a=p.split('.');let t,k='o';
if(a[0]=='nilai')t=`Nilai Mapel ${D.mapel[a[1]]?.nama||''} telah disimpan`;
else if(a[0]=='siswa'){t=`Data siswa kelas ${D.sek.Kelas} diperbarui`;k='i'}
else if(a[0]=='mapel'){t=`Data Mapel & TP ${D.mapel[a[1]]?.nama||''} diperbarui`;k='i'}
else if(a[0]=='plus'){t=`Data ${{eks:'ekstrakurikuler',abs:'ketidakhadiran',kok:'kokurikuler',cat:'catatan wali kelas'}[a[2]]||'pelengkap'} siswa diperbarui`;k='i'}
else if(a[0]=='sek'){t='Data sekolah diperbarui';k='i'}else return;
pend.set(t,k)};
const flushLog=()=>{pend.forEach((k,t)=>LOG().unshift({t,k,ts:Date.now()}));pend.clear();D.log=LOG().slice(0,40);showLog()};
const logAdd=(t,k)=>{LOG().unshift({t,k,ts:Date.now()});D.log=LOG().slice(0,40);showLog();try{const raw=localStorage.getItem(KEY);if(raw){const o=JSON.parse(raw);o.log=D.log;localStorage.setItem(KEY,JSON.stringify(o))}}catch(e){}};
const prog=()=>{const n=D.siswa.length||1,nm=D.mapel.length||1,pct=x=>Math.round(Math.max(0,Math.min(1,x))*100),core=[0,1,2,4,5];
const ds=D.siswa.length?D.siswa.reduce((a,s)=>a+core.filter(k=>String(s[k]??'').trim()).length/core.length,0)/n:0;
const tp=D.mapel.filter(M=>(M.tp||[]).some(x=>x&&String(x).trim())).length/nm;
const ada=D.mapel.map((_,m)=>D.siswa.filter((s,i)=>akhir(m,i)!=null).length);
const nl=ada.reduce((a,x)=>a+x,0)/(nm*n);
const siap=D.siswa.filter((s,i)=>D.mapel.every((_,m)=>akhir(m,i)!=null)&&String(D.plus[i]?.kok||'').trim()).length/n;
return{rows:[['Data Siswa',pct(ds)],['Tujuan Pembelajaran',pct(tp)],['Input Nilai',pct(nl)],['Rapor Siap Cetak',pct(siap)]],ada,n,all:pct((ds+tp+nl+siap)/4)}};
function nav(t){tab=t.dataset.t;subt=t.dataset.sub||'';draw();const s=t.dataset.sc||(subt?'s-'+subt:''),el=s&&document.getElementById(s);el?el.scrollIntoView({behavior:'smooth',block:'start'}):scrollTo(0,0)}
function draw(){const S=D.sek,tc=s=>String(s??'').toLowerCase().replace(/(^|[\s.,\-\/])(\p{L})/gu,(m,a,b)=>a+b.toUpperCase());
const kab=/^kota/i.test(S.Kabupaten||'')?tc(S.Kabupaten):'Kabupaten '+tc(String(S.Kabupaten||'').replace(/^kab\.?\s*/i,''));
$('#hn').textContent=S['Nama Sekolah']||'';$('#hs').textContent=`Kecamatan ${tc(S.Kecamatan)}, ${kab}`;
$('#sub').innerHTML=[`Kelas ${S.Kelas}`,`Fase ${S.Fase}`,`Semester ${S.Semester}`,`Tahun Pelajaran ${S['Tahun Pelajaran']}`].map(esc).join('<i>•</i>');
$('#wk').textContent=tc(S['Wali Kelas']);$('#wl').textContent='Wali Kelas '+S.Kelas;
const P=prog(),todo=P.rows.filter(r=>r[1]<100),bn=$('#bn');bn.textContent=todo.length;bn.classList.toggle('z',!todo.length);bn.parentNode.title=todo.length?'Belum selesai: '+todo.map(r=>r[0]).join(', '):'Semua pekerjaan sudah selesai';
const all=MENU.flatMap(g=>g.slice(1)),cur=all.find(x=>x[0]==tab);
$('#nav').innerHTML=`<img class="lg" src="${IMG.logo}" alt="Ruang Rapor"><div class="mn">`+MENU.map(g=>`<small>${g[0]}</small>`+g.slice(1).map(([k,l,i,s])=>`<button class="mi ${k==tab&&(!s||s==(subt||'eks'))?'on':''}" data-t="${k}" ${s?`data-sub="${s}"`:''}>${ic(i)}${esc(l)}</button>`).join('')).join('')+`</div><img class="ft" src="${IMG.foot}" alt="">`;
const lab=tab=='Pelengkap'?'Ekskul, Absen & Kokurikuler':cur[1];
document.title='Ruang Rapor - '+lab;
$('#m').innerHTML=(tab=='Beranda'?'':`<div class="ph pt">${ic(cur[2])}<span>${esc(lab)}</span></div>`)+V[tab]();
stat();const ex=(tab=='Panduan'||tab=='Cadangan'||tab=='ER')?'none':'';$('#xp').style.display=ex;$('#xx').style.display=ex}
document.addEventListener('input',e=>{const p=e.target.dataset&&e.target.dataset.p;if(p)track(p)});
document.addEventListener('change',e=>{if(e.target.id=='smt'){D.sek.Semester=e.target.value;track('sek.Semester');if(aturTglRapor())track('sek.Tanggal Rapor');save();draw()}});
document.addEventListener('click',e=>{const t=e.target.closest('#d-all,#bell');if(!t)return;if(t.id=='d-all'){semuaLog=!semuaLog;draw()}else{const todo=prog().rows.filter(r=>r[1]<100);toast(todo.length?todo.length+' pekerjaan belum selesai: '+todo.map(r=>r[0]+' '+r[1]+'%').join(', '):'Semua pekerjaan sudah selesai')}});
document.addEventListener('keydown',e=>{if((e.key=='Enter'||e.key==' ')&&e.target.matches&&e.target.matches('div[data-t]')){e.preventDefault();e.target.click()}});
const _pdf=pdf;pdf=function(){const L=lap(tab);_pdf();if(L)logAdd(L.judul+' siap dicetak','o')};
function set(p,v){const a=p.split('.'),l=a.pop();let o=D;a.forEach((k,j)=>o=o[k]??(o[k]=(a[j-1]=='eks')?['','']:{}));o[l]=v}
function unduh(n,t){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t]));a.download=n;a.click()}
document.addEventListener('input',e=>{const p=e.target.dataset.p;if(!p)return;if(p.startsWith('nilai.')&&e.target.value!=='')e.target.value=Math.min(100,Math.max(0,+e.target.value));if(/^plus\.\d+\.cat$/.test(p))(D.plus[+p.split('.')[1]]||{}).catM=1;set(p,e.target.value);save();const a=p.split('.');if(a[0]=='nilai'){const h=$('#h'+a[2]),dd=$('#d'+a[2]);if(h){h.textContent=r(akhir(mp,+a[2]));h.className='c hv '+hc(mp,+a[2])}if(dd)dd.innerHTML=capaian(mp,+a[2]).map(esc).join('<hr>');liveN(+a[1],+a[2],e)}});
document.addEventListener('change',e=>{const k=+e.target.dataset.ko;if(!k)return;const x=D.plus[si],s=new Set(tanda(si));e.target.checked?s.add(k):s.delete(k);x.ko=[...s];const t=REF.dim.filter(d=>s.has(d[0])).map(d=>`sudah ${REF.kata[d[3]]} dalam ${d[4]}`);x.kok=t.length?'Ananda '+t.join(', ')+'.':'';$(`[data-p="plus.${si}.kok"]`).value=x.kok;save()});
document.addEventListener('click',e=>{const q=e.target.dataset.muat;if(!q)return;const [m,s]=q.split('.').map(Number);if(!confirm('Ganti TP mapel ini? Periksa kembali nilai per TP setelahnya.'))return;const b=REF.bank[AWAL.mapel[m].nama][s];D.mapel[m].tp=Array.from({length:10},(_,k)=>b[k]||'');save();draw()});
document.addEventListener('paste',e=>{const t=e.target,txt=e.clipboardData.getData('text');if(!t.dataset.p||t.tagName!='INPUT'||!/[\t\n]/.test(txt.trim()))return;e.preventDefault();const td=t.closest('td'),tr=td.parentNode,tb=tr.parentNode;
txt.replace(/\r/g,'').replace(/\n$/,'').split('\n').forEach((line,y)=>line.split('\t').forEach((v,x)=>{const c=tb.rows[tr.rowIndex+y]?.cells[td.cellIndex+x]?.querySelector('input');if(c&&!c.closest('#dn .x')){if(c.dataset.p.startsWith('nilai.')){const u=v.trim().replace(',','.');if(u!==''&&isNaN(+u))return;v=u===''?'':String(Math.min(100,Math.max(0,+u)))}c.value=v;set(c.dataset.p,c.value)}}));save();draw()});
document.addEventListener('change',e=>{const t=e.target;if(t.id=='mp')mp=+t.value;else if(t.id=='si')si=+t.value;else if(t.id=='jn')jenis=t.value;else if(t.id=='all')semua=t.checked;else if(t.id=='rs'){t.files[0].text().then(x=>{try{const d=JSON.parse(x);if(!d.siswa||!d.mapel)throw 0;if(d.siswa.length!=D.siswa.length)throw 0;D.mapel=d.mapel;D.nilai=d.nilai;D.plus=d.plus;D.akt=d.akt||D.akt;if(d.bobot)D.bobot=d.bobot;si=0;save();draw()}catch(e){alert('File cadangan tidak valid')}});return}else return;draw()});
document.addEventListener('click',e=>{const t0=e.target.closest('[data-t]'),t=t0||e.target;if(t0){nav(t0)}else if(t.id=='add'){alert('Daftar siswa mengikuti tab Daftar Peserta Didik di spreadsheet. Tambah atau ubah siswa di sana.')}else if(t.id=='bk')unduh('cadangan-rapor.json',JSON.stringify(D));else if(t.id=='rst'&&confirm('Semua perubahan akan dihapus. Lanjutkan?')){muatKelas(KELAS)}else if(t.id=='csv')unduh('rekap-nilai.csv','\ufeff'+[...$('#rk').rows].map(x=>[...x.cells].map(c=>'"'+c.textContent.replace(/"/g,'""')+'"').join(';')).join('\n'))});
/* ===== MENU NILAI: SUMATIF LINGKUP MATERI (UH), UTS, SAS & NILAI RAPOR ===== */
const fm=v=>v==null?'':String(Math.round(v*100)/100).replace('.',','),
 mpSel=()=>`<select id="mp">${D.mapel.map((x,m)=>`<option value="${m}" ${m==mp?'selected':''}>${esc(x.nama)}</option>`).join('')}</select>`,
 loc=(v,K)=>v!==''&&v!=null&&!isNaN(v)&&+v<K?'lo':'',
 jmlUH=m=>{const M=D.mapel[m];let last=-1;(M.tp||[]).forEach((t,k)=>{if(t&&String(t).trim())last=Math.max(last,k)});D.siswa.forEach((_,i)=>{(nil(m,i).f||[]).forEach((v,k)=>{if(v!==''&&v!=null)last=Math.max(last,k)})});let lastD=-1;D.siswa.forEach((_,i)=>{(nil(m,i).f||[]).forEach((v,k)=>{if(v!==''&&v!=null)lastD=Math.max(lastD,k)})});const x=parseInt(M.nuh);return Math.min(10,isNaN(x)?Math.max(last+1,3):Math.max(x,lastD+1,1))};
const NIL_ATTR='type="number" min="0" max="100" step="any"';
V.UH=function(){const M=D.mapel[mp],K=+M.kktp,N=jmlUH(mp),ks=Array.from({length:N},(_,k)=>k);
return `<div class="card bar">${mpSel()}<b>KKTP ${esc(M.kktp)}</b>${SV}<button data-uh="1" ${N>=10?'disabled':''}>＋ Kolom UH</button><button data-uh="-1" ${N<=1?'disabled':''}>－ Kolom UH</button><small>UH ke-n terhubung ke TP ke-n (arahkan kursor ke judul kolom). Nilai merah = di bawah KKTP. Salin blok dari Excel lalu tempel pada kotak pertama; Enter = pindah ke siswa berikutnya.</small></div>
<div class="tw"><table class="n2"><tr><th>No<th>Nama${ks.map(k=>`<th title="${esc(M.tp[k]||'Belum ada TP untuk UH ini')}">UH ${k+1}`).join('')}<th>Rata-rata UH</tr>${D.siswa.map((s,i)=>{const n=nil(mp,i);return `<tr><td>${i+1}<td style="min-width:170px">${esc(s[0])}${ks.map(k=>`<td>${inp(`nilai.${mp}.${i}.f.${k}`,n.f[k],`${NIL_ATTR} class="${loc(n.f[k],K)}"`)}`).join('')}<td class="c hv" id="ua${i}">${fm(nUH(mp,i))}</tr>`}).join('')}</table></div>`};
const matriks=jn=>{const U=jn=='UTS',fn=U?nUTS:nSAS,w=BOB(),tot=w.tgs+w.uh+w.uts+w.sas,pc=tot?Math.round((U?w.uts:w.sas)/tot*1000)/10:0;
return `<div class="card bar"><b>${U?'Ulangan Tengah Semester (UTS)':'Ulangan Akhir Semester (UAS / SAS)'}</b>${SV}<small>Bobot ${jn} dalam Nilai Rapor: <b>${fm(pc)}%</b> (atur di menu Nilai Rapor). Satu nilai ${jn} untuk tiap mapel. Nilai merah = di bawah KKTP mapel. Salin blok dari Excel lalu tempel pada kotak pertama; Enter = pindah ke siswa berikutnya.</small></div>
<div class="tw"><table class="n2"><tr><th>No<th>Nama${D.mapel.map(M=>`<th title="KKTP ${esc(M.kktp)}" style="min-width:92px;font-size:12px;line-height:1.25">${esc(M.nama)}<br><small>KKTP ${esc(M.kktp)}</small>`).join('')}<th>Rata-rata</tr>${D.siswa.map((s,i)=>`<tr><td>${i+1}<td style="min-width:170px">${esc(s[0])}${D.mapel.map((M,m)=>{const n=nil(m,i),v=U?n.u:n.s[0],lg=U&&(v===''||v==null)?avg(n.t):null;return `<td>${inp(U?`nilai.${m}.${i}.u`:`nilai.${m}.${i}.s.0`,v,`${NIL_ATTR} class="${loc(v,+M.kktp)}"${lg!=null?` placeholder="${Math.round(lg)}" title="Nilai ATS lama (rata-rata per TP) dipakai sampai UTS diisi"`:''}`)}`}).join('')}<td class="c hv" id="rm${i}">${fm(avg(D.mapel.map((_,m)=>fn(m,i))))}</tr>`).join('')}</table></div>${U?'':'<p><small>Bila ada nilai SAS 2 (data lama), nilainya tetap dirata-ratakan dengan SAS.</small></p>'}`};
V.UTS=()=>matriks('UTS');V.SAS=()=>matriks('SAS');
const PRE=[['Aturan sekolah: LM 30 · UH 20 · UTS 20 · UAS 30',[30,20,20,30]],['Sama rata',[25,25,25,25]]],
 bbInfo=()=>{const w=BOB(),tot=w.tgs+w.uh+w.uts+w.sas;return{w,tot,pc:k=>tot?Math.round(w[k]/tot*1000)/10:0}},
 bbPre=()=>{const {w,tot}=bbInfo(),a=[w.tgs,w.uh,w.uts,w.sas];return PRE.findIndex(p=>{const t=p[1].reduce((x,y)=>x+y);return tot&&p[1].every((v,k)=>Math.abs(v/t-a[k]/tot)<.002)})},
 bbF=()=>{const {pc}=bbInfo();return `Nilai Akhir = (Rata LM × ${fm(pc('tgs'))}%) + (Rata UH × ${fm(pc('uh'))}%) + (UTS × ${fm(pc('uts'))}%) + (UAS × ${fm(pc('sas'))}%). Nilai Akhir baru muncul setelah semua komponen terisi. <b>Nilai Rapor</b> = Nilai Akhir dibulatkan.`};
function nrDyn(){const M=D.mapel[mp],K=+M.kktp,{w}=bbInfo(),n=D.siswa.length,
 rows=D.siswa.map((s,i)=>{const ak=akhir(mp,i),v=r(ak),u=nUH(mp,i),t=nUTS(mp,i),a=nSAS(mp,i),mis=[['LM',nTG(mp,i),w.tgs],['UH',u,w.uh],['UTS',t,w.uts],['SAS',a,w.sas]].filter(x=>x[1]==null&&x[2]>0).map(x=>x[0]);return{i,s,u,t,a,ak,v,mis}}),
 ok=rows.filter(x=>x.v!==''),vs=ok.map(x=>x.v),tun=ok.filter(x=>x.v>=K).length,rata=vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:null,siap=rows.filter(x=>x.v!==''&&!x.mis.length).length;
return `<div class="card"><h3>Kesiapan Nilai Rapor per Mapel</h3><div class="tw" style="margin:0"><table><tr><th>Mapel<th>KKTP<th>UH terisi<th>UTS terisi<th>SAS terisi<th>Nilai Rapor siap<th>Rata-rata kelas</tr>${D.mapel.map((X,m)=>{const c=[nUH,nUTS,nSAS].map(f=>D.siswa.filter((_,i)=>f(m,i)!=null).length),sp=D.siswa.filter((_,i)=>akhir(m,i)!=null&&[[nTG,w.tgs],[nUH,w.uh],[nUTS,w.uts],[nSAS,w.sas]].every(q=>q[1]<=0||q[0](m,i)!=null)).length,ra=avg(D.siswa.map((_,i)=>r(akhir(m,i))));return `<tr data-mpgo="${m}" style="cursor:pointer" ${m==mp?'class="sel"':''}><td><b>${esc(X.nama)}</b>${m==mp?' ◀':''}<td class="c">${esc(X.kktp)}${c.map(x=>`<td class="c">${x}/${n}`).join('')}<td class="c"><b>${sp}/${n}</b><td class="c">${fm(ra)}</tr>`}).join('')}</table></div><small>Klik sebuah baris untuk melihat Nilai Rapor mapel tersebut di bawah.</small></div>
<div class="card bar">${mpSel()}<b>KKTP ${esc(M.kktp)}</b>${SV}<span class="chip ok">Tuntas ${tun}</span><span class="chip warn">Belum tuntas ${ok.length-tun}</span><small>Rata-rata kelas ${fm(rata)||'-'} · Tertinggi ${vs.length?Math.max(...vs):'-'} · Terendah ${vs.length?Math.min(...vs):'-'} · Siap ${siap}/${n}</small><button data-t="Rekap">Lihat Leger SAS</button><button class="p" data-t="Cetak">Cetak Rapor</button></div>
<div class="tw"><table class="n2"><tr><th>No<th>Nama<th>Rata LM<th>Rata-rata UH<th>UTS<th>SAS<th>Nilai Akhir<th>Nilai Rapor<th>Keterangan<th>Kelengkapan</tr>${rows.map(x=>`<tr><td>${x.i+1}<td style="min-width:170px">${esc(x.s[0])}<td class="c">${fm(nTG(mp,x.i))}<td class="c">${fm(x.u)}<td class="c">${fm(x.t)}<td class="c">${fm(x.a)}<td class="c">${fm(x.ak)}<td class="c hv ${hc(mp,x.i)}">${x.v}<td class="c">${x.v===''?'':x.v>=K?'<span class="chip ok">Tuntas</span>':'<span class="chip warn">Belum tuntas</span>'}<td style="min-width:150px">${x.mis.length?`<small>Belum: ${x.mis.join(', ')}</small>`:x.v!==''?'✓ Lengkap':'<small>Belum ada nilai</small>'}</tr>`).join('')}</table></div>`}
V.NR=function(){const {w,tot,pc}=bbInfo(),cur=bbPre();
return `<div class="card"><h3>Cara Menghitung Nilai Rapor</h3><div class="bar"><label>Pilihan bobot <select id="bb-p">${PRE.map((p,k)=>`<option value="${p[1].join(',')}" ${k==cur?'selected':''}>${p[0]}</option>`).join('')}<option value="" ${cur<0?'selected':''}>Kustom (atur sendiri)</option></select></label>${[['tgs','LM'],['uh','Ulangan Harian (UH)'],['uts','UTS'],['sas','UAS']].map(([k,l])=>`<label>Bobot ${l} <input type="number" min="0" step="any" data-bob="${k}" value="${fm(w[k])}" style="width:84px"> <small id="bb-${k}">= ${fm(pc(k))}%</small></label>`).join('')}</div>
<p><small id="bb-f">${bbF()}</small></p></div><div id="nr-dyn">${nrDyn()}</div>`};
{const _pd=V.Panduan;V.Panduan=()=>_pd()+`<div class="card"><h3>Cara Nilai Rapor Dihitung</h3><p><b>Aturan sekolah:</b> Nilai Akhir = LM 30% + UH 20% + UTS 20% + UAS 30%. Isi LM1–LM4 dan Sikap di menu <b>Daftar Nilai LM</b>.</p><ol><li><b>Ulangan Harian (UH)</b>: input per mapel, UH ke-n terhubung ke TP ke-n. Rata-rata UH = rata-rata semua UH yang terisi.<li><b>UTS</b> dan <b>SAS</b>: satu nilai per mapel, diinput sekaligus untuk semua mapel dalam satu tabel.<li><b>Nilai Rapor</b>: Nilai Akhir = rata-rata LM, UH, UTS, dan SAS dengan bobot yang Anda pilih di menu Nilai Rapor, lalu dibulatkan. Nilai Rapor baru muncul bila semua komponen yang berbobot sudah diisi.<li>Nilai Rapor langsung dipakai di Leger SAS, Cetak Rapor, dan Excel F4.</ol></div>`}
function liveN(m,i,ev){const M=D.mapel[m];if(!M)return;const K=+M.kktp,put=(id,v)=>{const x=$('#'+id);if(x)x.textContent=v};
 if(tab=='UH')put('ua'+i,fm(nUH(m,i)));else if(tab=='UTS'||tab=='SAS'){const f=tab=='UTS'?nUTS:nSAS;put('rm'+i,fm(avg(D.mapel.map((_,k)=>f(k,i)))))}
 const t=ev&&ev.target;if(t&&t.type=='number')t.classList.toggle('lo',t.value!==''&&+t.value<K)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-uh]');
 if(b){const M=D.mapel[mp],N=jmlUH(mp),d=+b.dataset.uh;if(d<0&&D.siswa.some((_,i)=>{const v=nil(mp,i).f[N-1];return v!==''&&v!=null})){toast('UH '+N+' sudah berisi nilai, kosongkan dulu bila ingin menghapus kolomnya');return}
  M.nuh=Math.min(10,Math.max(1,N+d));save();draw();return}
 const g=e.target.closest('[data-mpgo]');if(g){mp=+g.dataset.mpgo;draw();const ts=document.querySelectorAll('#m .tw');if(ts.length)ts[ts.length-1].scrollIntoView({behavior:'smooth',block:'start'})}});
document.addEventListener('change',e=>{const t=e.target;if(t.id=='bb-p'&&t.value!==''){const [g,a,b,c]=t.value.split(',').map(Number);D.bobot={tgs:g,uh:a,uts:b,sas:c};save();draw()}});
document.addEventListener('input',e=>{const t=e.target;if(!t.dataset||!t.dataset.bob)return;const g=k=>Math.max(0,parseFloat($(`[data-bob="${k}"]`).value)||0);D.bobot={tgs:g('tgs'),uh:g('uh'),uts:g('uts'),sas:g('sas')};save();const {pc}=bbInfo();
 ['tgs','uh','uts','sas'].forEach(k=>{const x=$('#bb-'+k);if(x)x.textContent='= '+fm(pc(k))+'%'});const f=$('#bb-f');if(f)f.innerHTML=bbF();const d=$('#nr-dyn');if(d)d.innerHTML=nrDyn();const p=$('#bb-p'),c=bbPre();if(p)p.value=c<0?'':PRE[c][1].join(',')});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!='Enter'||!t.matches||!t.matches('input[data-p^="nilai."]'))return;const td=t.closest('td'),tr=td&&td.parentNode;if(!tr)return;
 const nx=tr.parentNode.rows[tr.sectionRowIndex+(e.shiftKey?-1:1)],c=nx&&nx.cells[td.cellIndex]&&nx.cells[td.cellIndex].querySelector('input');if(c){e.preventDefault();c.focus();c.select()}});
{const _lap=lap;lap=function(t){const M=D.mapel[mp];
 if(t=='UH'){const N=jmlUH(mp),ks=[...Array(N).keys()];return{judul:'Ulangan Harian (UH) '+M.nama,land:1,html:kop('DAFTAR NILAI SUMATIF LINGKUP MATERI (UH) '+esc(M.nama.toUpperCase()))+`<p>KKTP: <b>${esc(M.kktp)}</b></p><table class="lg"><tr><th>No<th>Nama${ks.map(k=>`<th>UH ${k+1}`).join('')}<th>Rata-rata</tr>${D.siswa.map((s,i)=>`<tr><td class="c">${i+1}<td>${esc(s[0])}${ks.map(k=>`<td class="c">${esc(nil(mp,i).f[k]??'')}`).join('')}<td class="c"><b>${fm(nUH(mp,i))}</b></tr>`).join('')}</table>`+tgl()}}
 if(t=='UTS'||t=='SAS'){const U=t=='UTS',fn=U?nUTS:nSAS;return{judul:U?'Daftar Nilai UTS':'Daftar Nilai SAS',land:1,html:kop(U?'DAFTAR NILAI ULANGAN TENGAH SEMESTER (UTS)':'DAFTAR NILAI ULANGAN AKHIR SEMESTER (SAS)')+`<table class="lg lgf"><tr><th>No<th>Nama${D.mapel.map(X=>vh(X.nama)).join('')}${vh('Rata-rata')}</tr>${D.siswa.map((s,i)=>`<tr><td class="c">${i+1}<td>${esc(s[0])}${D.mapel.map((_,m)=>`<td class="c">${fm(fn(m,i))}`).join('')}<td class="c"><b>${fm(avg(D.mapel.map((_,m)=>fn(m,i))))}</b></tr>`).join('')}</table>`+tgl()}}
 if(t=='NR'){const w=BOB(),tot=w.tgs+w.uh+w.uts+w.sas,pc=k=>tot?fm(Math.round(w[k]/tot*1000)/10):'0',K=+M.kktp;return{judul:'Nilai Rapor '+M.nama,land:0,html:kop('DAFTAR NILAI RAPOR '+esc(M.nama.toUpperCase()))+`<p>KKTP: <b>${esc(M.kktp)}</b> &nbsp;|&nbsp; Bobot: LM ${pc('tgs')}%, UH ${pc('uh')}%, UTS ${pc('uts')}%, SAS ${pc('sas')}%</p><table class="lg"><tr><th>No<th>Nama<th>Rata LM<th>Rata-rata UH<th>UTS<th>SAS<th>Nilai Akhir<th>Nilai Rapor<th>Keterangan</tr>${D.siswa.map((s,i)=>{const v=r(akhir(mp,i));return`<tr><td class="c">${i+1}<td>${esc(s[0])}<td class="c">${fm(nTG(mp,i))}<td class="c">${fm(nUH(mp,i))}<td class="c">${fm(nUTS(mp,i))}<td class="c">${fm(nSAS(mp,i))}<td class="c">${fm(akhir(mp,i))}<td class="c"><b>${v}</b><td class="c">${v===''?'':v>=K?'Tuntas':'Belum tuntas'}</tr>`}).join('')}</table>`+tgl()}}
 return _lap(t)}}

/* ===== SIMPAN, EKSPOR PDF F4 & EXCEL F4 ===== */
const KODE=['AGM','PKN','BIND','MTK','IPAS','MUSIK','TARI','RUPA','TEATER','PJOK','BING','KKA','MLK1'],kode=m=>KODE[m]||('M'+(m+1));
const nv=v=>v===''||v==null||isNaN(v)?null:Number(v),pl=i=>D.plus[i]||{eks:[],abs:[],kok:'',cat:''};
const PCSS=land=>`@page{size:${land?'330mm 215mm':'215mm 330mm'};margin:10mm}*{box-sizing:border-box}body{margin:0;font:11px/1.4 Arial,sans-serif;color:#000}h2,h3{text-align:center;margin:4px 0}table{border-collapse:collapse;width:100%}th,td{border:1px solid #000;padding:3px 5px;vertical-align:top}th{background:#e5e7eb}.c{text-align:center}.id td{border:0;padding:2px 5px}.sg{display:flex;justify-content:space-between;text-align:center;margin-top:18px}.sg div{width:32%}.sg u{display:block;margin-top:55px}.page{break-after:page;page-break-after:always}.page:last-child{break-after:auto;page-break-after:auto}tr{break-inside:avoid}.lg th,.lg td{font-size:${land?'8.5px':'10px'};padding:2px 3px}.vh{height:135px;padding:2px 0;vertical-align:bottom;text-align:center}.v{writing-mode:vertical-rl;transform:rotate(180deg);margin:0 auto;white-space:nowrap;max-height:130px;font-weight:700}.lgf{table-layout:fixed}.lgf th:nth-child(1){width:26px}.lgf th:nth-child(2){width:175px}hr{border:0;border-top:2px solid #000}h4{margin:10px 0 4px}`;
function cetakDoc(judul,land,body){const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';document.body.appendChild(f);const d=f.contentWindow.document;d.open();d.write(`<!doctype html><html lang="id"><meta charset="utf-8"><title>${esc(judul)}</title><style>${PCSS(land)}</style><body>${body}</body></html>`);d.close();setTimeout(()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),120000)},400)}
const kop=t=>`<h3>${esc(D.sek['Nama Sekolah'])}<br>${esc(D.sek['Alamat'])}</h3><hr><h3>${t}</h3><p class="c">Kelas ${esc(D.sek['Kelas'])} · Semester ${esc(D.sek['Semester'])} · Tahun Pelajaran ${esc(D.sek['Tahun Pelajaran'])}</p>`;
const tgl=()=>`<p style="text-align:right;margin-top:14px">${esc(D.sek['Kabupaten'])}, ${esc(D.sek['Tanggal Rapor'])}<br>Wali Kelas<br><br><br><br><u>${esc(D.sek['Wali Kelas'])}</u><br>NIP. ${esc(D.sek['NIP Wali Kelas'])}</p>`;
const vh=t=>`<th class="vh"><div class="v">${esc(t)}</div></th>`;
function lap(t){const nm=D.mapel.length,rows=a=>a.join('');
if(t=='Beranda')return{judul:'Data Sekolah',land:0,html:kop('DATA SEKOLAH')+`<table>${Object.entries(D.sek).map(([k,v])=>`<tr><td style="width:35%">${esc(k)}<td>${esc(v)}</tr>`).join('')}</table>`};
if(t=='Siswa')return{judul:'Data Siswa',land:1,html:kop('DATA SISWA')+`<table class="lg"><tr><th>No${F.map(f=>`<th>${esc(f)}`).join('')}</tr>${D.siswa.map((s,i)=>`<tr><td class="c">${i+1}${F.map((_,k)=>`<td>${esc(s[k])}`).join('')}</tr>`).join('')}</table>`};
if(t=='Mapel & TP')return{judul:'Mapel dan TP',land:0,html:kop('MATA PELAJARAN, KKTP DAN TUJUAN PEMBELAJARAN')+D.mapel.map((M,m)=>`<h4>${m+1}. ${esc(M.nama)} (KKTP ${esc(M.kktp)})</h4><table class="lg"><tr><th style="width:34px">TP<th>Tujuan Pembelajaran</tr>${M.tp.map((x,k)=>x?`<tr><td class="c">${k+1}<td>${esc(x)}</tr>`:'').join('')}</table>`).join('')};
if(t=='Nilai'){const M=D.mapel[mp],ids=M.tp.map((x,k)=>x?k:-1).filter(k=>k>=0),cols=[...ids.map(k=>['f',k,'TP '+(k+1)]),...ids.map(k=>['t',k,'ATS '+(k+1)]),['s',0,'SAS 1'],['s',1,'SAS 2']];
return{judul:'Nilai '+M.nama,land:1,html:kop('DAFTAR NILAI '+esc(M.nama.toUpperCase()))+`<p>KKTP: <b>${esc(M.kktp)}</b></p><table class="lg"><tr><th>No<th>Nama${cols.map(c=>`<th>${c[2]}`).join('')}<th>Nilai Rapor</tr>${D.siswa.map((s,i)=>`<tr><td class="c">${i+1}<td>${esc(s[0])}${cols.map(c=>`<td class="c">${esc(nil(mp,i)[c[0]][c[1]]??'')}`).join('')}<td class="c"><b>${r(akhir(mp,i))}</b></tr>`).join('')}</table><h4>Capaian Kompetensi</h4><table class="lg"><tr><th>No<th>Nama<th>Capaian Tertinggi<th>Capaian Terendah</tr>${D.siswa.map((s,i)=>{const c=capaian(mp,i);return`<tr><td class="c">${i+1}<td>${esc(s[0])}<td>${esc(c[0])}<td>${esc(c[1])}</tr>`}).join('')}</table><h4>Tujuan Pembelajaran</h4><table class="lg">${ids.map(k=>`<tr><td class="c" style="width:40px">TP ${k+1}<td>${esc(M.tp[k])}</tr>`).join('')}</table>`}}
if(t=='Pelengkap')return{judul:'Ekskul Absensi Kokurikuler',land:1,html:kop('EKSTRAKURIKULER, KETIDAKHADIRAN, KOKURIKULER DAN CATATAN WALI KELAS')+`<table class="lg"><tr><th>No<th>Nama<th>Ekstrakurikuler<th>S<th>I<th>A<th>Kokurikuler<th>Catatan Wali Kelas</tr>${D.siswa.map((s,i)=>{const x=pl(i);return`<tr><td class="c">${i+1}<td>${esc(s[0])}<td>${x.eks.filter(e=>e&&e[0]&&e[0]!='-').map(e=>esc(e[0]+' ('+(e[1]||'-')+')')).join('<br>')}<td class="c">${esc(x.abs[0]||0)}<td class="c">${esc(x.abs[1]||0)}<td class="c">${esc(x.abs[2]||0)}<td>${esc(x.kok)}<td>${esc(cat(i,0))}</tr>`}).join('')}</table>`};
if(t=='ATS'||t=='Rekap'){const P1=t=='ATS',f=(m,i)=>P1?pts(m,i):akhir(m,i);return{judul:P1?'Leger ATS':'Leger SAS',land:1,html:kop(P1?'LEGER ASESMEN TENGAH SEMESTER (ATS)':'LEGER ASESMEN SUMATIF AKHIR SEMESTER (SAS)')+`<table class="lg lgf"><tr><th>No<th>Nama${D.mapel.map(M=>vh(M.nama)).join('')}${vh('Jumlah')}${vh('Peringkat')}</tr>${D.siswa.map((s,i)=>`<tr><td class="c">${i+1}<td>${esc(s[0])}${D.mapel.map((_,m)=>`<td class="c">${r(f(m,i))}`).join('')}<td class="c"><b>${r(P1?totPts(i):total(i))}</b><td class="c">${P1?rankPts(i):peringkat(i)}</tr>`).join('')}</table>`+tgl()}}
if(t=='Cetak')return{judul:`${jenis} ${D.sek['Kelas']} ${semua?'Semua Siswa':D.siswa[si][0]}`,land:0,html:(semua?D.siswa.map((_,i)=>i):[si]).map(i=>`<div class="page">${P(i)}</div>`).join('')};return null}
function pdf(){const L=lap(tab);if(!L){toast('Menu ini tidak punya laporan untuk diekspor');return}cetakDoc(L.judul,L.land,L.html);toast('Pilih "Simpan sebagai PDF" pada jendela cetak (ukuran kertas sudah F4)')}
function muatExcel(){return window.ExcelJS?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.4.0/exceljs.min.js';s.onload=ok;s.onerror=()=>no(new Error('offline'));document.head.appendChild(s)})}
async function xlsx(){toast('Menyiapkan Excel…');try{await muatExcel()}catch(e){alert('Pustaka Excel gagal dimuat. Sambungkan internet lalu coba lagi.');return}
const wb=await buatExcel(window.ExcelJS),buf=await wb.xlsx.writeBuffer(),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'}));a.download=`Rapor_Kelas_${D.sek['Kelas']}_Smt_${D.sek['Semester']}.xlsx`.replace(/[^\w.\-]+/g,'_');a.click();toast('Excel F4 berhasil dibuat')}
async function buatExcel(EJ,opt={}){const NC=!!opt.noCache,SEL=opt.sel||1,wb=new EJ.Workbook();wb.creator='Ruang Rapor';wb.calcProperties={fullCalcOnLoad:true};
const n=D.siswa.length,nm=D.mapel.length,S=D.sek,skeys=Object.keys(S),q=s=>`'${s}'`,
col=i=>{let s='';i++;while(i>0){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=((i-m-1)/26)|0}return s},
thin={style:'thin',color:{argb:'FF8FA3B5'}},BD={top:thin,bottom:thin,left:thin,right:thin},FL=a=>({type:'pattern',pattern:'solid',fgColor:{argb:a}}),
fx=(f,res)=>NC?{formula:f}:{formula:f,result:res},
hd=(c,a='FF0F766E')=>{c.fill=FL(a);c.font={name:'Arial',size:9,bold:true,color:{argb:'FFFFFFFF'}};c.alignment={horizontal:'center',vertical:'middle',wrapText:true};c.border=BD},
bx=(c,o={})=>{c.border=BD;c.font={name:'Arial',size:o.size||9,bold:!!o.bold,color:o.color?{argb:o.color}:undefined};c.alignment={vertical:o.v||'middle',wrapText:o.wrap!==false,horizontal:o.h};if(o.fmt)c.numFmt=o.fmt;if(o.fill)c.fill=FL(o.fill)},
INP='FFFFFBEB',
mg=(ws,rg,val,fn)=>{if(rg.includes(':'))ws.mergeCells(rg);const [a,b=a]=rg.split(':'),c=ws.getCell(a);if(val!==undefined)c.value=val;ws.getCell(a);const m1=a.match(/([A-Z]+)(\d+)/),m2=b.match(/([A-Z]+)(\d+)/),cn=x=>x.split('').reduce((s,ch)=>s*26+ch.charCodeAt(0)-64,0);for(let rr=+m1[2];rr<=+m2[2];rr++)for(let cc=cn(m1[1]);cc<=cn(m2[1]);cc++)fn(ws.getCell(rr,cc));return c},
ps=(ws,land,o={})=>{ws.pageSetup={paperSize:14,orientation:land?'landscape':'portrait',fitToPage:true,fitToWidth:1,fitToHeight:o.fh||0,margins:{left:.4,right:.4,top:.5,bottom:.5,header:.2,footer:.2},horizontalCentered:true};if(o.rows)ws.pageSetup.printTitlesRow=o.rows;if(o.area)ws.pageSetup.printArea=o.area},
head=(ws,t,last)=>{mg(ws,`A1:${last}1`,t,c=>{c.font={name:'Arial',size:13,bold:true,color:{argb:'FFFFFFFF'}};c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF0F766E'}};c.alignment={horizontal:'center',vertical:'middle'}});ws.getRow(1).height=24;mg(ws,`A2:${last}2`,fx(`SEKOLAH!$B$4&" · Kelas "&SEKOLAH!$B$8&" · Semester "&SEKOLAH!$B$10&" · TP "&SEKOLAH!$B$15`,`${S['Nama Sekolah']} · Kelas ${S['Kelas']} · Semester ${S['Semester']} · TP ${S['Tahun Pelajaran']}`),c=>{c.font={name:'Arial',size:9,color:{argb:'FF475569'}};c.alignment={horizontal:'center'}})},
sk=k=>`SEKOLAH!$B$${4+skeys.indexOf(k)}`,tab=(ws,c)=>{ws.properties.tabColor={argb:c}},
SAN=['Sangat Baik dalam ','Baik dalam ','Cukup Baik dalam ','Kurang dalam '];
/* SEKOLAH (baris 4 dst; Nama Sekolah=B4, Kelas=B8, Semester=B10, TP=B15) */
if(skeys[0]!='Nama Sekolah'||skeys[4]!='Kelas'||skeys[6]!='Semester'||skeys[11]!='Tahun Pelajaran')throw new Error('urutan data sekolah berubah');
let ws=wb.addWorksheet('SEKOLAH');tab(ws,'FF0F766E');ws.getCell('A1').value='DATA SEKOLAH';ws.getCell('A1').font={name:'Arial',size:13,bold:true};ws.getColumn(1).width=26;ws.getColumn(2).width=60;
skeys.forEach((k,j)=>{const a=ws.getCell(4+j,1),b=ws.getCell(4+j,2);a.value=k;b.value=S[k];hd(a);a.alignment={horizontal:'left',vertical:'middle'};bx(b,{fill:INP})});ps(ws,0);
/* SISWA */
ws=wb.addWorksheet('SISWA');tab(ws,'FF0F766E');head(ws,'DATA SISWA',col(F.length));ws.views=[{state:'frozen',xSplit:2,ySplit:4}];
['No',...F].forEach((h,j)=>{hd(ws.getCell(4,j+1));ws.getCell(4,j+1).value=h;ws.getColumn(j+1).width=j==0?5:j==1?30:j==2?14:18});ws.getRow(4).height=30;
D.siswa.forEach((s,i)=>{const r0=5+i;bx(ws.getCell(r0,1),{h:'center'});ws.getCell(r0,1).value=i+1;F.forEach((_,k)=>{const c=ws.getCell(r0,k+2);c.value=s[k]??'';bx(c,{fill:INP,wrap:false})})});ps(ws,1,{rows:'4:4',area:`A1:${col(F.length)}${4+n}`});
/* TP */
ws=wb.addWorksheet('TP');tab(ws,'FF0F766E');head(ws,'KKTP DAN TUJUAN PEMBELAJARAN','E');ws.views=[{state:'frozen',ySplit:4}];
['Kode','Mata Pelajaran','KKTP','TP','Tujuan Pembelajaran'].forEach((h,j)=>{hd(ws.getCell(4,j+1));ws.getCell(4,j+1).value=h});[8,28,8,6,95].forEach((w,j)=>ws.getColumn(j+1).width=w);
D.mapel.forEach((M,m)=>{const a=5+m*10;for(let k=0;k<10;k++){const c=ws.getCell(a+k,4),t=ws.getCell(a+k,5);c.value=k+1;bx(c,{h:'center'});t.value=M.tp[k]||'';bx(t,{fill:INP,size:9});for(const j of [1,2,3])bx(ws.getCell(a+k,j),{});ws.getRow(a+k).height=Math.max(15,Math.ceil((M.tp[k]||'').length/105)*12.5+3)}
mg(ws,`A${a}:A${a+9}`,kode(m),c=>bx(c,{h:'center',bold:true,fill:'FFE6F4F1'}));mg(ws,`B${a}:B${a+9}`,M.nama,c=>bx(c,{bold:true,fill:'FFE6F4F1'}));mg(ws,`C${a}:C${a+9}`,nv(M.kktp),c=>bx(c,{h:'center',bold:true,fill:INP}))});ps(ws,0,{rows:'4:4',area:`A1:E${4+nm*10}`});
const tpr=(m,k)=>5+m*10+k;
/* NILAI per mapel */
const R0=8,RL=7+n;
D.mapel.forEach((M,m)=>{const nmx=kode(m);ws=wb.addWorksheet(nmx);tab(ws,'FF2563EB');head(ws,'DAFTAR NILAI '+M.nama.toUpperCase(),'AP');ws.views=[{state:'frozen',xSplit:2,ySplit:6}];
ws.getColumn(1).width=5;ws.getColumn(2).width=32;for(let c=3;c<=28;c++)ws.getColumn(c).width=8;for(let c=29;c<=38;c++)ws.getColumn(c).width=7;ws.getColumn(39).width=9;ws.getColumn(40).width=9;ws.getColumn(41).width=60;ws.getColumn(42).width=60;
['KKTP','Interval','Sangat Baik >','Baik >'].forEach((h,j)=>{const c=ws.getCell(3,2+j);c.value=h;hd(c,'FF475569')});
const K=+M.kktp,E=Math.round((100-K)/3);
ws.getCell('B4').value=fx(`TP!$C$${tpr(m,0)}`,K);ws.getCell('C4').value=fx('ROUND((100-B4)/3,0)',E);ws.getCell('D4').value=fx('100-C4',100-E);ws.getCell('E4').value=fx('B4+C4',K+E);['B4','C4','D4','E4'].forEach(a=>bx(ws.getCell(a),{h:'center',bold:true}));
mg(ws,'A5:A6','No',c=>hd(c));mg(ws,'B5:B6','Nama Siswa',c=>hd(c));mg(ws,'C5:L5','SUMATIF LINGKUP MATERI (TP)',c=>hd(c));mg(ws,'M5:V5','ASESMEN TENGAH SEMESTER (ATS / PTS)',c=>hd(c,'FF0369A1'));mg(ws,'W5:X5','SUMATIF AKHIR SEMESTER',c=>hd(c,'FF7C3AED'));mg(ws,'Y5:AA5','RATA-RATA',c=>hd(c,'FF475569'));mg(ws,'AB5:AB6','NILAI RAPOR',c=>hd(c,'FFB45309'));mg(ws,'AC5:AL5','NILAI PER TP (TP + ATS)',c=>hd(c,'FF475569'));mg(ws,'AM5:AP5','CAPAIAN KOMPETENSI',c=>hd(c,'FF475569'));
for(let k=0;k<10;k++){ws.getCell(6,3+k).value='TP '+(k+1);hd(ws.getCell(6,3+k));ws.getCell(6,13+k).value='ATS '+(k+1);hd(ws.getCell(6,13+k),'FF0369A1');ws.getCell(6,29+k).value='TP '+(k+1);hd(ws.getCell(6,29+k),'FF475569');
ws.getCell(7,3+k).value=fx(`IF(TP!$E$${tpr(m,k)}="","",TP!$E$${tpr(m,k)})`,M.tp[k]||'');ws.getCell(7,13+k).value=fx(`${col(2+k)}7`,M.tp[k]||'');ws.getCell(7,29+k).value=fx(`${col(2+k)}7`,M.tp[k]||'')}
['SAS 1','SAS 2'].forEach((h,j)=>{ws.getCell(6,23+j).value=h;hd(ws.getCell(6,23+j),'FF7C3AED')});['Lingkup','ATS','SAS'].forEach((h,j)=>{ws.getCell(6,25+j).value=h;hd(ws.getCell(6,25+j),'FF475569')});['Tertinggi','Terendah','Deskripsi Tertinggi','Deskripsi Terendah'].forEach((h,j)=>{ws.getCell(6,39+j).value=h;hd(ws.getCell(6,39+j),'FF475569')});ws.getRow(6).height=26;ws.getRow(7).hidden=true;
{const wb_=BOB();ws.getCell('X3').value='Bobot';hd(ws.getCell('X3'),'FF475569');[wb_.uh,wb_.uts,wb_.sas].forEach((v,j)=>{const c=ws.getCell(3,25+j);c.value=v;bx(c,{h:'center',bold:true,fill:INP})});const uc=ws.getCell(6,43);[['LM1',44],['LM2',45],['LM3',46],['LM4',47],['Rata LM',48]].forEach(([h,n])=>{const c=ws.getCell(6,n);c.value=h;hd(c,'FFB45309')});{const c=ws.getCell(3,48);c.value=wb_.tgs;bx(c,{h:'center',bold:true,fill:INP});ws.getCell(2,48).value='Bobot LM'}uc.value='UTS (tunggal)';hd(uc,'FF0369A1');ws.getColumn(43).width=11}
D.siswa.forEach((s,i)=>{const r0=R0+i,nl=nil(m,i),f=avg(nl.f),t=nUTS(m,i),ss=avg(nl.s),ak=akhir(m,i),cp=capaian(m,i);{const c=ws.getCell(r0,43);c.value=nv(nl.u);bx(c,{h:'center',fill:INP})}for(let k=0;k<4;k++){const c=ws.getCell(r0,44+k);c.value=nv(nl.g[k]);bx(c,{h:'center',fill:INP})}{const c=ws.getCell(r0,48);c.value=fx(`IFERROR(AVERAGE(AR${r0}:AU${r0}),"")`,avg(nl.g)??'');bx(c,{h:'center',fmt:'0.00'})}
bx(ws.getCell(r0,1),{h:'center'});ws.getCell(r0,1).value=i+1;const nc=ws.getCell(r0,2);nc.value=fx(`IF(SISWA!$B$${5+i}="","",SISWA!$B$${5+i})`,s[0]);bx(nc,{wrap:false});
for(let k=0;k<10;k++){let c=ws.getCell(r0,3+k);c.value=nv(nl.f[k]);bx(c,{h:'center',fill:INP});c=ws.getCell(r0,13+k);c.value=nv(nl.t[k]);bx(c,{h:'center',fill:INP})}
for(let k=0;k<2;k++){const c=ws.getCell(r0,23+k);c.value=nv(nl.s[k]);bx(c,{h:'center',fill:INP})}
const put=(ci,f,res,fmt,o={})=>{const c=ws.getCell(r0,ci+1);c.value=fx(f,res);bx(c,{h:'center',fmt,...o})};
put(24,`IFERROR(AVERAGE(C${r0}:L${r0}),"")`,f??'','0.00');put(25,`IF(ISNUMBER(AQ${r0}),AQ${r0},IFERROR(AVERAGE(M${r0}:V${r0}),""))`,t??'','0.00');put(26,`IFERROR(AVERAGE(W${r0}:X${r0}),"")`,ss??'','0.00');put(27,`IF(AND(OR($Y$3=0,ISNUMBER(Y${r0})),OR($Z$3=0,ISNUMBER(Z${r0})),OR($AA$3=0,ISNUMBER(AA${r0})),OR($AV$3=0,ISNUMBER(AV${r0}))),IFERROR((SUMPRODUCT(Y${r0}:AA${r0},$Y$3:$AA$3)+N(AV${r0})*$AV$3)/(SUM($Y$3:$AA$3)+$AV$3),""),"")`,ak??'','0',{bold:true,fill:'FFFEF3C7'});
const tv=[];for(let k=0;k<10;k++){const v=M.tp[k]?avg([nl.f[k],nl.t[k]]):null;tv.push(v);put(28+k,`IF(${col(28+k)}$7="","",IFERROR(AVERAGE(${col(2+k)}${r0},${col(12+k)}${r0}),""))`,v??'','0.##')}
const ok=tv.filter(x=>x!=null),mx=ok.length?Math.max(...ok):'',mn=ok.length?Math.min(...ok):'';
put(38,`IF(COUNT(AC${r0}:AL${r0})=0,"",MAX(AC${r0}:AL${r0}))`,mx,'0.##');put(39,`IF(COUNT(AC${r0}:AL${r0})=0,"",MIN(AC${r0}:AL${r0}))`,mn,'0.##');
const ds=(c,ref)=>`IF(${c}${r0}="","","Ananda "&$B${r0}&IF(${c}${r0}>$D$4," menunjukkan penguasaan yang sangat baik dalam ",IF(${c}${r0}>$E$4," menunjukkan penguasaan yang baik dalam ",IF(${c}${r0}>=$B$4," menunjukkan penguasaan yang cukup baik dalam "," perlu pendampingan dalam ")))&INDEX($AC$7:$AL$7,MATCH(${c}${r0},AC${r0}:AL${r0},0)))`;
put(40,ds('AM'),cp[0],undefined,{h:'left',size:8});put(41,ds('AN'),cp[1],undefined,{h:'left',size:8});ws.getRow(r0).height=Math.max(36,Math.ceil(Math.max(cp[0].length,cp[1].length)/70)*11+4)});
ws.addConditionalFormatting({ref:`AB${R0}:AB${RL}`,rules:[{type:'expression',formulae:[`AND(ISNUMBER(AB${R0}),ROUND(AB${R0},0)<$B$4)`],style:{font:{color:{argb:'FFB91C1C'},bold:true}}}]});
let lr=RL+2;ws.getCell(lr,2).value='Keterangan Tujuan Pembelajaran';ws.getCell(lr,2).font={name:'Arial',size:9,bold:true};
for(let k=0;k<10;k++){const rr=lr+1+k;ws.getCell(rr,2).value=fx(`IF(${col(2+k)}$7="","","TP ${k+1}: "&${col(2+k)}$7)`,M.tp[k]?`TP ${k+1}: ${M.tp[k]}`:'');mg(ws,`B${rr}:X${rr}`,undefined,c=>{c.font={name:'Arial',size:8};c.alignment={wrapText:true,vertical:'top'}});ws.getRow(rr).height=Math.max(12,Math.ceil((M.tp[k]||'').length/150)*11+2)}
ps(ws,1,{rows:'5:6',area:`A1:AV${lr+10}`})});
/* LEGER SAS & ATS */
const LJ=2+nm,LR=3+nm,L0=5,LL=4+n,sas=D.siswa.map((_,i)=>D.mapel.reduce((s,_,m)=>s+(akhir(m,i)||0),0)),pt=D.siswa.map((_,i)=>D.mapel.reduce((s,_,m)=>s+(pts(m,i)||0),0));
const leger=(nama,judul,P1)=>{const w=wb.addWorksheet(nama);tab(w,P1?'FF0369A1':'FFB45309');head(w,judul,col(LR+(P1?1:0)));w.views=[{state:'frozen',xSplit:2,ySplit:4}];
['No','Nama Siswa',...D.mapel.map(M=>M.nama),'Jumlah','Peringkat',...(P1?['Saran / Catatan']:[])].forEach((h,j)=>{const c=w.getCell(4,j+1);c.value=h;hd(c)});w.getRow(4).height=62;w.getColumn(1).width=5;w.getColumn(2).width=32;for(let j=3;j<=LR+1;j++)w.getColumn(j).width=11;if(P1)w.getColumn(LR+2).width=70;
D.siswa.forEach((s,i)=>{const r0=L0+i;bx(w.getCell(r0,1),{h:'center'});w.getCell(r0,1).value=i+1;let c=w.getCell(r0,2);c.value=fx(`IF(SISWA!$B$${5+i}="","",SISWA!$B$${5+i})`,s[0]);bx(c,{wrap:false});
D.mapel.forEach((M,m)=>{c=w.getCell(r0,3+m);const v=P1?pts(m,i):akhir(m,i);c.value=P1?fx(`${q(kode(m))}!Z${R0+i}`,v??''):fx(`${q(kode(m))}!AB${R0+i}`,v??'');bx(c,{h:'center',fmt:'0'})});
c=w.getCell(r0,LJ+1);c.value=fx(`IF($B${r0}="","",ROUND(SUM(C${r0}:${col(1+nm)}${r0}),2))`,bul(P1?pt[i]:sas[i]));bx(c,{h:'center',fmt:'0.00',bold:true,fill:'FFFEF3C7'});
c=w.getCell(r0,LR+1);const rk=P1?rankPts(i):peringkat(i);c.value=fx(`IFERROR(RANK(${col(LJ)}${r0},${col(LJ)}$${L0}:${col(LJ)}$${LL},0),"")`,rk);bx(c,{h:'center',bold:true});
if(P1){c=w.getCell(r0,LR+2);c.value=cat(i,1);bx(c,{size:8});w.getRow(r0).height=24}});ps(w,1,{rows:'4:4',area:`A1:${col(LR+(P1?1:0))}${LL}`});};
leger('REKAP','LEGER NILAI RAPOR (SAS)',0);leger('ATS','LEGER ASESMEN TENGAH SEMESTER (ATS / PTS)',1);
/* PELENGKAP */
ws=wb.addWorksheet('PELENGKAP');tab(ws,'FF7C3AED');head(ws,'EKSTRAKURIKULER, KETIDAKHADIRAN, KOKURIKULER & CATATAN WALI KELAS','V');ws.views=[{state:'frozen',xSplit:2,ySplit:4}];
const ph=['No','Nama Siswa'];for(let k=1;k<=5;k++)ph.push('Ekskul '+k,'Predikat','Keterangan '+k);ph.push('Sakit','Izin','Tanpa Ket.','Kokurikuler','Catatan Wali Kelas');ph.forEach((h,j)=>{const c=ws.getCell(4,j+1);c.value=h;hd(c)});ws.getRow(4).height=30;
[5,30,...Array(5).fill([16,8,36]).flat(),7,7,9,60,60].forEach((w,j)=>ws.getColumn(j+1).width=w);
D.siswa.forEach((s,i)=>{const r0=5+i,x=pl(i);bx(ws.getCell(r0,1),{h:'center'});ws.getCell(r0,1).value=i+1;let c=ws.getCell(r0,2);c.value=fx(`IF(SISWA!$B$${5+i}="","",SISWA!$B$${5+i})`,s[0]);bx(c,{wrap:false});
for(let k=0;k<5;k++){const e=x.eks[k]||['',''],b=3+k*3;c=ws.getCell(r0,b);c.value=e[0]||'';bx(c,{fill:INP});c=ws.getCell(r0,b+1);c.value=(e[1]||'').toUpperCase();bx(c,{fill:INP,h:'center'});
const nmc=`${col(b-1)}${r0}`,pr=`UPPER(${col(b)}${r0})`,w=SAN['ABCD'.indexOf((e[1]||'').toUpperCase())],res=w?w+(D.akt[e[0]]||'mengikuti kegiatan '+e[0]):'';
c=ws.getCell(r0,b+2);c.value=fx(`IF(${pr}="A","${SAN[0]}",IF(${pr}="B","${SAN[1]}",IF(${pr}="C","${SAN[2]}",IF(${pr}="D","${SAN[3]}",""))))&IF(OR(${pr}="A",${pr}="B",${pr}="C",${pr}="D"),IFERROR(VLOOKUP(${nmc},EKSKUL!$A$5:$B$34,2,FALSE),"mengikuti kegiatan "&${nmc}),"")`,res);bx(c,{size:8})}
for(let k=0;k<3;k++){c=ws.getCell(r0,18+k);c.value=nv(x.abs[k])||0;bx(c,{h:'center',fill:INP})}
c=ws.getCell(r0,21);c.value=x.kok||'';bx(c,{fill:INP,size:8});c=ws.getCell(r0,22);c.value=cat(i,0);bx(c,{size:8,fill:x.catM&&x.cat?INP:undefined});ws.getRow(r0).height=Math.max(40,Math.ceil((x.kok||'').length/70)*11+4)});ps(ws,1,{rows:'4:4',area:`A1:V${4+n}`});
ws=wb.addWorksheet('EKSKUL');tab(ws,'FF7C3AED');ws.getCell('A1').value='DAFTAR DESKRIPSI EKSTRAKURIKULER';ws.getCell('A1').font={name:'Arial',size:13,bold:true};['Nama Ekskul','Deskripsi (setelah "Baik dalam ...")'].forEach((h,j)=>{const c=ws.getCell(4,j+1);c.value=h;hd(c)});ws.getColumn(1).width=26;ws.getColumn(2).width=70;
const ak=Object.entries(D.akt);for(let j=0;j<30;j++){const a=ws.getCell(5+j,1),b=ws.getCell(5+j,2);a.value=ak[j]?.[0]||'';b.value=ak[j]?.[1]||'';bx(a,{fill:INP});bx(b,{fill:INP})}ps(ws,0);
/* RAPOR (pilih siswa) */
const sel=SEL,si0=sel-1,IX=(sh,c,a,b)=>`INDEX(${sh}!$${c}$${a}:$${c}$${b},$C$3)`;
const rapor=(nama,judul,P1)=>{const w=wb.addWorksheet(nama);tab(w,P1?'FF0369A1':'FFDC2626');[5,34,10,44,44].forEach((x,j)=>w.getColumn(j+1).width=x);
const T=(rg,v,o={})=>mg(w,rg,v,c=>{c.font={name:'Arial',size:o.size||10,bold:!!o.bold};c.alignment={horizontal:o.h||'left',vertical:'middle',wrapText:true};if(o.box)c.border=BD;if(o.fill)c.fill=FL(o.fill)});
T('A1:E1',judul,{h:'center',bold:true,size:14});T('A2:E2',fx(`${sk('Nama Sekolah')}`,S['Nama Sekolah']),{h:'center',bold:true,size:11});
T('A3:B3','NO. URUT SISWA (pilih 1-'+n+') →',{bold:true,h:'right'});const sc=w.getCell('C3');sc.value=sel;sc.fill=FL('FFFDE68A');sc.font={name:'Arial',size:12,bold:true};sc.alignment={horizontal:'center'};sc.border=BD;sc.dataValidation={type:'whole',operator:'between',formulae:[1,n],showErrorMessage:true,errorTitle:'No. urut',error:'Isi angka 1 sampai '+n};
const s0=D.siswa[si0];const ids=[['Nama Peserta Didik',IX('SISWA','B',5,4+n)+'&""',s0[0]],['NISN',IX('SISWA','C',5,4+n)+'&""',s0[1]],['Sekolah',sk('Nama Sekolah'),S['Nama Sekolah']],['Alamat',sk('Alamat'),S['Alamat']],['Kelas / Fase',`${sk('Kelas')}&" / "&${sk('Fase')}`,S['Kelas']+' / '+S['Fase']],['Semester',sk('Semester'),S['Semester']],['Tahun Ajaran',sk('Tahun Pelajaran'),S['Tahun Pelajaran']]];
ids.forEach((x,j)=>{T(`A${5+j}:B${5+j}`,x[0]);T(`C${5+j}:E${5+j}`,fx(x[1],x[2]),{bold:true})});
let rr=13;const H=['No','Muatan Pelajaran',P1?'KKTP':'Nilai Akhir',P1?'Nilai ATS':'Capaian Kompetensi'];
T(`A${rr}`,H[0],{h:'center',bold:true,box:1,fill:'FFE6F4F1'});T(`B${rr}`,H[1],{h:'center',bold:true,box:1,fill:'FFE6F4F1'});T(`C${rr}`,H[2],{h:'center',bold:true,box:1,fill:'FFE6F4F1'});T(`D${rr}:E${rr}`,H[3],{h:'center',bold:true,box:1,fill:'FFE6F4F1'});rr++;
let no=0,seni=0,lok=0;const SRC=P1?'ATS':'REKAP';
D.mapel.forEach((M,m)=>{let nn;if(M.grup=='seni'){if(!seni++){T(`A${rr}`,++no,{h:'center',box:1});T(`B${rr}:E${rr}`,'Seni (Pilihan)',{box:1,bold:true});rr++}nn='abcd'[seni-1]}else nn=++no;
if(M.grup=='mulok'&&!lok++){T(`A${rr}:E${rr}`,'MUATAN LOKAL',{box:1,bold:true,h:'center',fill:'FFE6F4F1'});rr++}
const v=P1?pts(m,si0):akhir(m,si0),cl=col(2+m);
if(P1){T(`A${rr}`,nn,{h:'center',box:1});T(`B${rr}`,M.nama,{box:1});T(`C${rr}`,fx(`TP!$C$${tpr(m,0)}`,+M.kktp),{h:'center',box:1});T(`D${rr}:E${rr}`,fx(`IF(${IX(SRC,cl,L0,LL)}="","",ROUND(${IX(SRC,cl,L0,LL)},0))`,v==null?'':Math.round(v+1e-9)),{h:'center',box:1,bold:1});rr++}
else{T(`A${rr}:A${rr+1}`,nn,{h:'center',box:1});T(`B${rr}:B${rr+1}`,M.nama,{box:1});T(`C${rr}:C${rr+1}`,fx(`IF(${IX(SRC,cl,L0,LL)}="","",ROUND(${IX(SRC,cl,L0,LL)},0))`,v==null?'':Math.round(v+1e-9)),{h:'center',box:1,bold:1,size:11});const c=capaian(m,si0);
T(`D${rr}:E${rr}`,fx(IX(q(kode(m)),'AO',R0,RL),c[0]),{box:1,size:8});T(`D${rr+1}:E${rr+1}`,fx(IX(q(kode(m)),'AP',R0,RL),c[1]),{box:1,size:8});w.getRow(rr).height=36;w.getRow(rr+1).height=36;rr+=2}});
if(P1){T(`A${rr}:C${rr}`,'JUMLAH SEMUA NILAI',{box:1,bold:true,h:'right'});T(`D${rr}:E${rr}`,fx(`IF(${IX('ATS',col(LJ),L0,LL)}="","",ROUND(${IX('ATS',col(LJ),L0,LL)},0))`,Math.round(pt[si0]+1e-9)),{box:1,bold:true,h:'center'});rr+=2;T(`A${rr}:E${rr}`,'SARAN-SARAN',{box:1,bold:true,h:'center',fill:'FFE6F4F1'});rr++;T(`A${rr}:E${rr}`,fx(IX('ATS',col(LR+1),L0,LL),cat(si0,1)),{box:1,size:10});w.getRow(rr).height=36;rr+=2}
else{rr++;T(`A${rr}:E${rr}`,'Kokurikuler',{box:1,bold:true,h:'center',fill:'FFE6F4F1'});rr++;T(`A${rr}:E${rr}`,fx(IX('PELENGKAP','U',5,4+n),pl(si0).kok||''),{box:1,size:9});w.getRow(rr).height=62;rr+=2;
T(`A${rr}`,'No',{box:1,bold:1,h:'center',fill:'FFE6F4F1'});T(`B${rr}`,'Ekstrakurikuler',{box:1,bold:1,h:'center',fill:'FFE6F4F1'});T(`C${rr}:E${rr}`,'Keterangan',{box:1,bold:1,h:'center',fill:'FFE6F4F1'});rr++;
for(let k=0;k<5;k++){const e=pl(si0).eks[k]||['',''],b=3+k*3,ps_=e[1]?SAN['ABCD'.indexOf(e[1].toUpperCase())]:'';T(`A${rr}`,k+1,{box:1,h:'center'});T(`B${rr}`,fx(`${IX('PELENGKAP',col(b-1),5,4+n)}&""`,e[0]||''),{box:1});T(`C${rr}:E${rr}`,fx(`${IX('PELENGKAP',col(b+1),5,4+n)}&""`,ps_?ps_+(D.akt[e[0]]||'mengikuti kegiatan '+e[0]):''),{box:1,size:9});w.getRow(rr).height=26;rr++}
rr++;T(`B${rr}:C${rr}`,'Ketidakhadiran',{box:1,bold:1,h:'center',fill:'FFE6F4F1'});rr++;['Sakit','Izin','Tanpa Keterangan'].forEach((l,k)=>{T(`B${rr}`,l,{box:1});T(`C${rr}`,fx(`${IX('PELENGKAP',col(17+k),5,4+n)}&" hari"`,(nv(pl(si0).abs[k])||0)+' hari'),{box:1,h:'center'});rr++});
rr++;T(`A${rr}:E${rr}`,'Catatan Wali Kelas',{box:1,bold:true,h:'center',fill:'FFE6F4F1'});rr++;T(`A${rr}:E${rr}`,fx(IX('PELENGKAP','V',5,4+n),cat(si0,0)),{box:1});w.getRow(rr).height=36;rr++;T(`A${rr}:E${rr}`,'Tanggapan Orang Tua/Wali Murid',{box:1,bold:true,h:'center',fill:'FFE6F4F1'});rr++;T(`A${rr}:E${rr}`,'',{box:1});w.getRow(rr).height=44;rr+=2}
T(`B${rr}`,'Orang Tua/Wali',{h:'center'});T(`D${rr}`,'Mengetahui,\nKepala Sekolah',{h:'center'});T(`E${rr}`,fx(`${sk('Kabupaten')}&", "&${sk('Tanggal Rapor')}&CHAR(10)&"Wali Kelas"`,S['Kabupaten']+', '+S['Tanggal Rapor']+'\nWali Kelas'),{h:'center'});w.getRow(rr).height=30;rr++;w.getRow(rr).height=50;rr++;
T(`B${rr}`,'....................',{h:'center'});T(`D${rr}`,fx(`${sk('Kepala Sekolah')}&CHAR(10)&"NIP. "&${sk('NIP Kepala Sekolah')}`,S['Kepala Sekolah']+'\nNIP. '+S['NIP Kepala Sekolah']),{h:'center',bold:true});T(`E${rr}`,fx(`${sk('Wali Kelas')}&CHAR(10)&"NIP. "&${sk('NIP Wali Kelas')}`,S['Wali Kelas']+'\nNIP. '+S['NIP Wali Kelas']),{h:'center',bold:true});w.getRow(rr).height=30;
ps(w,0,{area:`A1:E${rr}`})};
rapor('RAPOR','LAPORAN HASIL BELAJAR (RAPOR)',0);rapor('RAPOR PTS','LAPORAN HASIL ASESMEN TENGAH SEMESTER',1);
return wb}

document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;if(t.id=='sv'||t.id=='sv2'||t.classList.contains('sv'))simpan();else if(t.id=='xp')pdf();else if(t.id=='xx')xlsx()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='s'){e.preventDefault();simpan()}});
addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});


/* ================= RUANG RAPOR: LOGIN & SINKRON SERVER ================= */
const API_BAWAAN='https://script.google.com/macros/s/AKfycbxK6THxA2aQTztGI-57SXqZog98_MabbeaI68aXcJTouEeJkodze_7ibpE33J6qj_m_/exec';   /* <-- tempel URL Web App Apps Script di sini (atau isi lewat "Pengaturan koneksi" di layar masuk) */
try{if(localStorage.getItem('rr_api')==='https://script.google.com/macros/s/AKfycbznb2vUnK69_sokILCsJVmXWAP11Qsm5Dl4pdYAKHsZQrhqUnIwvZbqLfE7WrRVgokg/exec')localStorage.removeItem('rr_api')}catch(e){}
let API=(()=>{try{return localStorage.getItem('rr_api')}catch(e){return ''}})()||API_BAWAAN,TOKEN=(()=>{try{return sessionStorage.getItem('rr_tok')||''}catch(e){return ''}})(),USER=null,KELAS='',KLIST=[],VER='',IDS=[],BASE=[];
const apiCall=async o=>{if(!API)throw new Error('URL Web App belum diisi (Pengaturan koneksi).');const r=await fetch(API,{method:'POST',body:JSON.stringify(o)});if(!r.ok)throw new Error('Server tidak merespons ('+r.status+')');return r.json()};
const lgMsg=t=>{const m=$('#lg-msg');m.textContent=t||'';m.hidden=!t};
const lgShow=()=>{$('#lg').classList.add('show');$('#lg-url').value=API;if(!API)$('#lg-set').open=true;setTimeout(()=>$('#lg-nip').focus(),50)};
const lgHide=()=>$('#lg').classList.remove('show');
function petaUlang(sv,ids){
  const old=sv.ids||[],nm=Math.max(D.mapel.length,(sv.nilai||[]).length),nilai=Array.from({length:nm},()=>({})),plus={},cur=new Map(ids.map((id,j)=>[id,j])),orph=[];
  old.forEach((id,i)=>{let j=cur.get(id);
    if(j==null){const ada=(sv.nilai||[]).some(m=>m&&m[i])||(sv.plus&&sv.plus[i]);if(!ada||orph.includes(id))return;j=ids.length+orph.length;orph.push(id)}
    (sv.nilai||[]).forEach((m,mi)=>{if(m&&m[i]&&nilai[mi])nilai[mi][j]=m[i]});if(sv.plus&&sv.plus[i])plus[j]=sv.plus[i]});
  return{nilai,plus,orph};
}
/* Tanggal rapor mengikuti semester (kalender pendidikan 2026/2027). Tanggal yang diketik sendiri tidak diubah */
const TGL_RAPOR={1:'23 Desember 2026',2:'25 Juni 2027'};
function aturTglRapor(){const s=+D.sek.Semester==2?2:1;if(D.sek['Tanggal Rapor']!==TGL_RAPOR[3-s])return false;D.sek['Tanggal Rapor']=TGL_RAPOR[s];return true}
async function muatKelas(k){
  tulisDraf();
  const r=await apiCall({act:'muat',token:TOKEN,kelas:k});
  if(r.err){if(r.err=='sesi'){toast(r.msg);return keluar(true)}alert(r.msg||r.err);return}
  let sv={};try{sv=r.data?JSON.parse(r.data):{}}catch(e){alert('Data tersimpan rusak untuk '+r.kelas+'. Hubungi admin.');return}
  KELAS=r.kelas;VER=r.ver||'';IDS=r.ids;
  let dr=null;try{dr=JSON.parse(localStorage.getItem(DKEY()))}catch(e){}
  if(dr&&!confirm('Ada ketikan yang belum tersimpan ('+new Date(dr.t).toLocaleString('id-ID')+').\n\nOK = pulihkan. Batal = buang.')){try{localStorage.removeItem(DKEY())}catch(e){}dr=null}
  if(dr){sv=dr.data;VER=dr.ver}
BASE=structuredClone(r.siswa);
  const siswa=r.siswa,ov=sv.ov||{};siswa.forEach((s,i)=>{const o=ov[r.ids[i]];if(o)for(const f in o)s[f]=o[f]});
  const mapel=sv.mapel||structuredClone(AWAL.mapel);
  window.RR_NIS=Object.fromEntries((r.ids||[]).map((v,i)=>[v,(r.nis||[])[i]||'']));
  D={sek:Object.assign(structuredClone(AWAL.sek),sv.sek||{},{Kelas:r.romawi,Fase:r.fase,'Wali Kelas':r.wali.nama||'','NIP Wali Kelas':r.wali.nip||''}),siswa,mapel,nilai:[],plus:{},akt:sv.akt||structuredClone(AWAL.akt),bobot:sv.bobot,log:sv.log||[]};
  const pm=petaUlang(sv,r.ids);D.nilai=pm.nilai;D.plus=pm.plus;D.orph=pm.orph;
  aturTglRapor();
  si=0;mp=0;dirty=false;clearTimeout(autoT);autoT=null;autoOff=false;autoJam='';tab='Beranda';stat();isiBar(r.kelasList);draw();if(dr)save();
}
function isiBar(kl){
  KLIST=kl||KLIST;const s=$('#kls'),l=$('#kl'),adm=USER&&USER.peran!='Wali Kelas'&&KLIST.length>1;
  s.style.display=adm?'':'none';if(adm)s.innerHTML=KLIST.map(k=>`<option ${k==KELAS?'selected':''}>${esc(k)}</option>`).join('');
  l.style.display=adm?'none':'inline-block';l.textContent=KELAS;
}
function bangunData(){
  const ov={};D.siswa.forEach((s,i)=>{const b=BASE[i]||[];s.forEach((v,f)=>{if(v!==(b[f]??'')&&!(v===''&&b[f]==null)){(ov[IDS[i]]=ov[IDS[i]]||{})[f]=v}})});
  return{ids:IDS.concat(D.orph||[]),sek:D.sek,mapel:D.mapel,nilai:D.nilai,plus:D.plus,akt:D.akt,bobot:D.bobot,ov,log:D.log||[]};
}
let menyimpan=false;
async function simpanServer(force,oto){
  if(!USER||menyimpan)return;menyimpan=true;const rv=rev;
  try{flushLog();const r=await apiCall({act:'simpan',token:TOKEN,kelas:KELAS,ver:VER,force:!!force,ringan:!!oto,data:JSON.stringify(bangunData())});
    if(r.err=='konflik'){menyimpan=false;if(oto){autoOff=true;stat();toast('Simpan otomatis berhenti: data kelas diubah orang lain. Tekan Simpan untuk melanjutkan.');return}if(confirm('Data kelas ini sudah diubah oleh '+(r.oleh||'pengguna lain')+(r.pada?' ('+r.pada+')':'')+'.\n\nTekan OK untuk MENIMPA dengan data Anda, atau Batal lalu muat ulang halaman untuk mengambil data terbaru.'))return simpanServer(true);return}
    if(r.err=='sesi'){tulisDraf();TOKEN='';lgShow();lgMsg('Sesi berakhir. Masukkan PIN lagi, ketikan Anda masih ada.');return}
    if(r.err){if(oto){toast('Simpan otomatis gagal, akan dicoba lagi');jadwalAuto();return}alert('Gagal menyimpan: '+(r.msg||r.err));return}
    VER=r.ver;dirty=rev!==rv;if(dirty)tulisDraf();else{clearTimeout(drafT);try{localStorage.removeItem(DKEY())}catch(e){}}if(oto)autoJam=new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});else{autoOff=false;autoJam=''}stat();if(dirty)jadwalAuto();if(!oto)toast(r.cermin===false?'✓ Data tersimpan, tetapi tab Nilai/Leger belum terbarui (lihat tab Riwayat)':'✓ Data berhasil disimpan ke spreadsheet');
  }catch(e){if(oto){toast('Simpan otomatis gagal (koneksi), akan dicoba lagi');jadwalAuto();return}alert('Tidak bisa terhubung ke server. Data belum tersimpan. Gunakan Simpan Cadangan (menu Simpan & Cadangan) bila perlu.\n\n'+e.message)}
  finally{menyimpan=false}
}
async function masuk(){
  const nip=$('#lg-nip').value.trim(),pin=$('#lg-pin').value.trim(),url=$('#lg-url').value.trim(),b=$('#lg-go');
  if(url){API=url;try{localStorage.setItem('rr_api',url)}catch(e){}}
  lgMsg('');if(!nip||!pin)return lgMsg('NIP dan PIN wajib diisi.');
  b.disabled=true;b.textContent='Memeriksa…';
  try{const r=await apiCall({act:'login',nip,pin});if(r.err)return lgMsg(r.msg||r.err);
    const lanjut=dirty&&USER&&USER.nip===r.user.nip;if(!lanjut){tulisDraf();dirty=false}
    TOKEN=r.token;USER=r.user;try{sessionStorage.setItem('rr_tok',TOKEN)}catch(e){}
    if(lanjut){$('#lg-pin').value='';lgHide();autoOff=false;simpan();return}
    $('#lg-pin').value='';b.textContent='Memuat data…';await muatKelas(r.user.peran=='Admin'?'':r.user.kelas);lgHide();
  }catch(e){lgMsg(e.message)}finally{b.disabled=false;b.textContent='Masuk'}
}
async function keluar(diam){
  if(!diam&&dirty&&!confirm('Ada perubahan yang belum disimpan. Tetap keluar?'))return;
  try{if(TOKEN&&!diam)await apiCall({act:'logout',token:TOKEN})}catch(e){}
  try{sessionStorage.removeItem('rr_tok')}catch(e){}dirty=false;location.reload();
}
async function gantiPin(){
  const lama=prompt('PIN lama:');if(lama==null)return;const baru=prompt('PIN baru (4-8 angka):');if(baru==null)return;
  if(prompt('Ulangi PIN baru:')!==baru)return alert('Konfirmasi PIN tidak sama.');
  try{const r=await apiCall({act:'gantiPin',token:TOKEN,lama,baru});alert(r.err?(r.msg||r.err):'PIN berhasil diganti.')}catch(e){alert(e.message)}
}
async function bootLogin(){
  $('#lg-go').onclick=masuk;$('#lg-eye').onclick=e=>{const p=$('#lg-pin'),h=p.type=='password';p.type=h?'text':'password';e.currentTarget.classList.toggle('on',h);p.focus()};$('#lg').addEventListener('keydown',e=>{if(e.key=='Enter')masuk()});
  $('#out').onclick=()=>keluar(false);$('#pn').onclick=gantiPin;
  $('#kls').onchange=async e=>{const k=e.target.value;if(dirty&&!confirm('Perubahan kelas ini belum disimpan dan akan hilang. Lanjut pindah kelas?')){e.target.value=KELAS;return}await muatKelas(k)};
  if(TOKEN&&API){
    /* tutup layar sampai data kelas yang login selesai dimuat, supaya data bawaan tidak sempat terlihat */
    const tirai=document.createElement('div');tirai.textContent='⏳ Memuat data kelas…';
    tirai.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:#f4f9fc;color:#014f49;font:600 18px sans-serif';
    document.body.appendChild(tirai);
    try{const r=await apiCall({act:'sesi',token:TOKEN});if(!r.err){USER=r.user;await muatKelas(r.user.peran=='Admin'?'':r.user.kelas);return}}catch(e){}finally{tirai.remove()}}
  lgShow();
}
/* ===== EXPORT e-RAPOR (isi otomatis format import nilai rapor Kemendikdasmen) ===== */
const ER={files:[],valid:false,auto:false,open:new Set(),seq:0,kelas:null};
const erZip=()=>typeof JSZip!=='undefined'?JSZip:null;
function erMuatZip(){return erZip()?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js';s.onload=ok;s.onerror=()=>no(new Error('offline'));document.head.appendChild(s)})}
const erKey=t=>{t=String(t||'').toLowerCase();return /muatan lokal|daerah|sunda/.test(t)?'mulok':/inggris/.test(t)?'inggris':/indonesia/.test(t)?'indo':/agama|budi pekerti/.test(t)?'agama':/pancasila|kewarganegaraan|pkn/.test(t)?'pkn':/matematika/.test(t)?'mtk':/ipas|ilmu pengetahuan alam/.test(t)?'ipas':/musik/.test(t)?'musik':/\btari\b/.test(t)?'tari':/\brupa\b/.test(t)?'rupa':/teater/.test(t)?'teater':/jasmani|pjok|olahraga/.test(t)?'pjok':/koding|artifisial|\bkka\b/.test(t)?'kka':''};
const erNis=s=>String(s??'').replace(/\D/g,'').replace(/^0+/,''),erNama=s=>String(s??'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const erKlsNo=s=>{const x=String(s??'').trim().toUpperCase(),rom={I:1,II:2,III:3,IV:4,V:5,VI:6};return rom[x]||parseInt(x)||0};
const erCol=n=>{let s='';while(n>0){const m=(n-1)%26;s=String.fromCharCode(65+m)+s;n=(n-m-1)/26|0}return s},erColNo=c=>[...c].reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0);
/* aturan validasi e-Rapor (sama dengan rumus kolom VALIDASI pada file format import) */
const erValid=(g,t)=>{if(g===''||g==null)return'';const L=t.filter(x=>x=='R').length,M=t.filter(x=>x=='T').length;return g==100?(L>0?'Tidak Valid':(L+M)>0?'Valid':'Tidak Valid'):(L==0?'Tidak Valid':(L+M)>0?'Valid':'Tidak Valid')};

async function erParse(buf,name){
  const Z=erZip();if(!Z)throw new Error('Pustaka ZIP belum termuat');
  let zip;try{zip=await Z.loadAsync(buf)}catch(e){throw new Error('Bukan file Excel (.xlsx) yang valid')}
  const sheet=Object.keys(zip.files).filter(k=>/^xl\/worksheets\/[^/]+\.xml$/.test(k)).sort()[0];
  if(!sheet)throw new Error('Sheet tidak ditemukan di dalam file');
  const dp=new DOMParser(),tx=n=>[...n.getElementsByTagName('t')].map(x=>x.textContent).join(''),ss=[];
  const sf=zip.file('xl/sharedStrings.xml');
  if(sf){const d=dp.parseFromString(await sf.async('string'),'application/xml');[...d.getElementsByTagName('si')].forEach(si=>ss.push(tx(si)))}
  const d=dp.parseFromString(await zip.file(sheet).async('string'),'application/xml'),C={};
  [...d.getElementsByTagName('c')].forEach(c=>{const ref=c.getAttribute('r'),t=c.getAttribute('t'),ve=c.getElementsByTagName('v')[0],v=ve?ve.textContent:'';
    if(t=='s')C[ref]=ss[+v]??'';else if(t=='inlineStr')C[ref]=tx(c);else if(t=='str'||t=='b'||t=='e')C[ref]=v;else C[ref]=v===''?null:(isNaN(v)?v:Number(v))});
  const title=String(C.A1||'').trim(),tps=[];
  for(let n=8;;n++){const k=erCol(n),kd=String(C[k+'6']??'').trim();if(!/^TP/i.test(kd))break;tps.push({col:k,kode:kd,desc:String(C[k+'5']??'').trim(),map:-1})}
  if(!tps.length)throw new Error('Kolom TP (baris 6, mulai kolom H) tidak ditemukan — ini bukan file format import nilai e-Rapor');
  const last=erColNo(tps[tps.length-1].col),cTR=erCol(last+1),cOP=erCol(last+2),cNV=erCol(last+3);
  if(String(C[cTR+'6']).trim()!='TR'||String(C[cOP+'6']).trim()!='OP'||!/NILAI/i.test(String(C[cNV+'6']||'')))throw new Error('Kolom validasi (TR / OP / NILAI) tidak sesuai format e-Rapor');
  if(!/NILAI RAPOR/i.test(String(C.G3||'')))throw new Error('Kolom G bukan "NILAI RAPOR" — format file tidak dikenali');
  const rows=[];for(let r=7;String(C['F'+r]??'').trim();r++)rows.push({r,no:C['A'+r],nisn:String(C['E'+r]??'').trim(),nama:String(C['F'+r]).trim()});
  if(!rows.length)throw new Error('Tidak ada baris siswa pada file');
  const mt=/RAPOR\s+(.*?)\s*,\s*KELAS/i.exec(title),kt=/KELAS\s+(?:KELAS\s*)?(\d+)/i.exec(title);
  const f={id:++ER.seq,name,buf,sheet,title,mapelTxt:(mt?mt[1]:title).trim(),kelasNo:kt?+kt[1]:0,kode:String(C.D2??''),tps,cTR,cOP,cNV,rows,mapel:-1,std:0,over:{}};
  const key=erKey(f.mapelTxt),m=key?D.mapel.findIndex(M=>erKey(M.nama)==key):-1;erAtur(f,m);return f}

function erAtur(f,m){f.mapel=m;f.over={};if(m<0||!D.mapel[m]){f.mapel=-1;f.std=0;f.tps.forEach(t=>t.map=-1);return}
  const M=D.mapel[m],ids=(M.tp||[]).map((t,k)=>t&&String(t).trim()?k:-1).filter(k=>k>=0);f.std=+M.kktp||0;f.tps.forEach((t,j)=>t.map=j<ids.length?ids[j]:-1)}

function erHitung(f){
  const m=f.mapel;if(m<0||!D.mapel[m])return null;
  const byN=new Map(),byM=new Map();D.siswa.forEach((s,i)=>{const n=erNis(s[1]);if(n&&!byN.has(n))byN.set(n,i);const k=erNama(s[0]);if(k&&!byM.has(k))byM.set(k,i)});
  const K=+f.std||0,w=BOB(),nT=f.tps.length,rows=[];
  f.rows.forEach(R=>{
    const o={R,i:-1,via:'',g:'',sc:f.tps.map(()=>null),code:[],adj:[],fin:[],man:[],mis:[],stat:'',note:[],valid:''};rows.push(o);
    const n=erNis(R.nisn);
    if(n&&byN.has(n)){o.i=byN.get(n);o.via='NISN'}else{const k=erNama(R.nama);if(byM.has(k)){o.i=byM.get(k);o.via='nama'}}
    if(o.i<0){o.stat='tidak';o.note.push('Siswa tidak ditemukan di aplikasi (cek NISN/nama)');return}
    const i=o.i,ak=akhir(m,i);
    o.mis=[['LM',nTG(m,i),w.tgs],['UH',nUH(m,i),w.uh],['UTS',nUTS(m,i),w.uts],['SAS',nSAS(m,i),w.sas]].filter(x=>x[1]==null&&x[2]>0).map(x=>x[0]);
    if(o.via=='nama')o.note.push('Dicocokkan lewat nama (NISN berbeda/kosong)');
    if(ak==null){o.stat='kosong';o.note.push('Nilai Akhir belum ada');return}
    o.g=r(ak);o.stat=o.mis.length?'sebagian':'siap';
    if(o.mis.length)o.note.push('Belum diisi: '+o.mis.join(', ')+' (dihitung dari komponen yang ada)');
    if(o.g<1||o.g>100)o.note.push('Nilai di luar 1–100: tidak diterima e-Rapor');
    const nl=nil(m,i);o.sc=f.tps.map(t=>t.map>=0?avg([nl.f[t.map],nl.t[t.map]]):null);
    o.code=o.sc.map(s=>ER.auto&&s!=null&&s<K?'R':'T');
    if(ER.valid){
      if(o.g==100){o.code=o.code.map((c,j)=>{if(c=='R'){o.adj[j]='R→T karena nilai rapor 100';return'T'}return c})}
      else if(o.g<100){
        if(!o.code.includes('R')){let j=-1;o.sc.forEach((s,k)=>{if(s!=null&&(j<0||s<o.sc[j]))j=k});const nod=j<0;if(nod)j=nT-1;o.code[j]='R';o.adj[j]=nod?'Dipilih otomatis (tidak ada nilai per TP) — periksa':'Dijadikan R agar valid: nilai TP terendah';if(nod)o.note.push('Tidak ada nilai per TP: TP '+f.tps[j].kode+' dipilih R otomatis, mohon periksa')}
        if(nT>1&&!o.code.includes('T')){let j=-1;o.sc.forEach((s,k)=>{if(s!=null&&(j<0||s>o.sc[j]))j=k});if(j<0)j=0;o.code[j]='T';o.adj[j]='Dijadikan T agar ada TP yang optimal: nilai TP tertinggi'}
      }
    }
    const ov=f.over[R.r]||{};
    o.fin=o.code.map((c,j)=>ov[j]==null?c:ov[j]=='-'?'':ov[j]);o.man=o.code.map((c,j)=>ov[j]!=null&&o.fin[j]!==c);
    o.valid=erValid(o.g,o.fin);
    if(o.valid=='Tidak Valid'){const nr=o.fin.filter(x=>x=='R').length,nt=o.fin.filter(x=>x=='T').length;o.note.push(o.g==100?(nr?'Nilai rapor 100: tidak boleh ada TP "R"':'Pilih minimal 1 TP "T"'):(nr==0?'Nilai rapor < 100: wajib ada minimal 1 TP "R"':'Pilih minimal 1 TP'))}
    if(o.g!==''&&o.g<100&&nT>1&&o.fin.includes('R')&&!o.fin.includes('T'))o.note.push('Anjuran e-Rapor: pilih juga minimal 1 TP "T"');
  });
  return{rows,K}}

function erRingkas(H){const c={n:H.rows.length,cocok:0,siap:0,sebagian:0,kosong:0,tidak:0,tdkvalid:0,adj:0};
  H.rows.forEach(o=>{if(o.i>=0)c.cocok++;c[o.stat]!=null&&c[o.stat]++;if(o.g!==''&&o.valid=='Tidak Valid')c.tdkvalid++;if(o.adj.some(Boolean))c.adj++});return c}

/* tulis nilai ke XML sheet apa adanya (gaya sel, validasi, proteksi, kolom tersembunyi tetap utuh) */
function erSet(xml,ref,sp){
  const re=new RegExp('<c r="'+ref+'"([^>]*?)(?:/>|>([\\s\\S]*?)</c>)'),m=re.exec(xml);
  if(!m)throw new Error('Sel '+ref+' tidak ada pada template');
  const st=/\ss="(\d+)"/.exec(m[1]),sa=st?' s="'+st[1]+'"':'',inner=m[2]||'';
  let out;
  if(sp.n!=null)out=`<c r="${ref}"${sa}><v>${sp.n}</v></c>`;
  else if(sp.s!=null)out=`<c r="${ref}"${sa} t="inlineStr"><is><t>${sp.s}</t></is></c>`;
  else if(sp.blank)out=`<c r="${ref}"${sa}/>`;
  else{const fm=/<f[^>]*?(?:\/>|>[\s\S]*?<\/f>)/.exec(inner);if(!fm)throw new Error('Rumus validasi pada sel '+ref+' tidak ditemukan');
    out=sp.fn!=null?`<c r="${ref}"${sa}>${fm[0]}<v>${sp.fn}</v></c>`:`<c r="${ref}"${sa} t="str">${fm[0]}<v>${sp.fs}</v></c>`}
  return xml.slice(0,m.index)+out+xml.slice(m.index+m[0].length)}

async function erBangun(f,H,tipe='blob'){
  const zip=await erZip().loadAsync(f.buf);let xml=await zip.file(f.sheet).async('string');
  H.rows.forEach(o=>{const r=o.R.r,ada=o.g!=='';
    xml=erSet(xml,'G'+r,ada?{n:o.g}:{blank:1});
    f.tps.forEach((t,j)=>{const c=ada?o.fin[j]:'';xml=erSet(xml,t.col+r,c?{s:c}:{blank:1})});
    xml=erSet(xml,f.cTR+r,{fn:ada?o.fin.filter(x=>x=='R').length:0});xml=erSet(xml,f.cOP+r,{fn:ada?o.fin.filter(x=>x=='T').length:0});
    xml=erSet(xml,f.cNV+r,{fs:ada?o.valid:''})});
  zip.file(f.sheet,xml,{createFolders:false});return zip.generateAsync({type:tipe,compression:'DEFLATE'})}

const erFile=id=>ER.files.find(x=>x.id==id);
function erSimpan(blob,nama){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nama;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
function erPeringatan(f,c){const p=[];if(c.tidak+c.kosong)p.push(`• ${c.tidak+c.kosong} siswa tidak punya Nilai Akhir / tidak cocok — kolom nilai & TP-nya DIKOSONGKAN di file`);if(c.sebagian)p.push(`• ${c.sebagian} siswa komponen nilainya belum lengkap (UH/UTS/SAS)`);if(c.tdkvalid)p.push(`• ${c.tdkvalid} baris masih berstatus "Tidak Valid" menurut aturan e-Rapor`);return p.length?`Mapel ${f.mapelTxt}:\n${p.join('\n')}\n\nTetap unduh?`:''}
async function erUnduh(id){
  const f=erFile(id),H=f&&erHitung(f);if(!H){toast('Pilih mata pelajaran aplikasi terlebih dahulu');return}
  const w=erPeringatan(f,erRingkas(H));if(w&&!confirm(w))return;
  toast('Menyiapkan file…');try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  try{erSimpan(await erBangun(f,H),f.name);toast('✓ File e-Rapor '+f.mapelTxt+' siap')}catch(e){alert('Gagal membuat file: '+e.message)}}
async function erUnduhSemua(){
  const ok=ER.files.filter(f=>f.mapel>=0),skip=ER.files.length-ok.length;if(!ok.length){toast('Belum ada file dengan mapel terpilih');return}
  const ws=[];ok.forEach(f=>{const w=erPeringatan(f,erRingkas(erHitung(f)));if(w)ws.push(w.replace(/\n\nTetap unduh\?$/,''))});
  if((ws.length||skip)&&!confirm((ws.join('\n\n')||'')+(skip?`\n\n${skip} file dilewati karena mapel belum dipilih.`:'')+'\n\nTetap unduh semua?'))return;
  toast('Menyiapkan ZIP…');try{await erMuatZip()}catch(e){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  try{const z=new JSZip(),used=new Set();for(const f of ok){let n=f.name;while(used.has(n))n='_'+n;used.add(n);z.file(n,await erBangun(f,erHitung(f),'uint8array'))}
    erSimpan(await z.generateAsync({type:'blob',compression:'DEFLATE'}),`e-Rapor_Nilai_Kelas_${D.sek['Kelas']}_Smt_${D.sek['Semester']}.zip`.replace(/[^\w.\-]+/g,'_'));toast('✓ ZIP berisi '+ok.length+' file siap')}catch(e){alert('Gagal membuat ZIP: '+e.message)}}

/* ---------- tampilan ---------- */
function erKartu(f){
  const H=erHitung(f),c=H&&erRingkas(H),isOpen=ER.open.has(f.id),M=D.mapel[f.mapel];
  const opsM=`<option value="-1">— pilih mapel —</option>`+D.mapel.map((x,m)=>`<option value="${m}" ${m==f.mapel?'selected':''}>${esc(x.nama)}</option>`).join('');
  const chip=!H?'<span class="chip warn">Mapel belum dipilih</span>':(c.siap==c.n?'<span class="chip ok">Siap export</span>':`<span class="chip warn">${c.n-c.siap} perlu dicek</span>`);
  const kl=f.kelasNo&&erKlsNo(D.sek.Kelas)&&f.kelasNo!=erKlsNo(D.sek.Kelas)?`<span class="chip warn">Format kelas ${f.kelasNo}, aplikasi kelas ${esc(D.sek.Kelas)}</span>`:'';
  let h=`<details class="card er" data-erf="${f.id}" ${isOpen?'open':''}><summary><b>${esc(f.mapelTxt)}</b> <small>(${esc(f.name)})</small> ${chip} ${kl}</summary>
  <div class="bar" style="margin:8px 0"><label>Mapel di aplikasi <select data-erm="${f.id}">${opsM}</select></label>
  <label>Standar nilai TP (KKTP) <input type="number" min="0" max="100" step="any" style="width:80px" data-erstd="${f.id}" value="${esc(f.std)}"></label>
  <button class="p" data-erdl="${f.id}" ${H?'':'disabled'}>⬇ Unduh file ini</button><button data-errst="${f.id}">↺ Reset perubahan manual</button><button data-errm="${f.id}">✕ Buang</button></div>`;
  if(!H)return h+`<p><small>Pilih mapel di aplikasi yang sesuai dengan file ini.</small></p></details>`;
  h+=`<p class="erinfo"><b>${c.n}</b> siswa di format · <b>${c.cocok}</b> cocok · <span class="ok">${c.siap} siap</span> · <span class="wr">${c.sebagian} sebagian</span> · <span class="bd">${c.kosong} belum ada nilai</span> · <span class="bd">${c.tidak} tidak cocok</span> · ${c.tdkvalid?`<span class="bd">${c.tdkvalid} tidak valid</span>`:'<span class="ok">semua valid</span>'}${c.adj?` · <span class="wr">${c.adj} baris disesuaikan otomatis</span>`:''}</p>
  <table class="ermap"><tr><th>TP e-Rapor<th>Tujuan Pembelajaran e-Rapor<th>Nilai TP diambil dari TP aplikasi</tr>${f.tps.map((t,j)=>`<tr><td><b>${esc(t.kode)}</b><td>${esc(t.desc)}<td><select data-ertp="${f.id}" data-j="${j}"><option value="-1" ${t.map<0?'selected':''}>— tanpa nilai (otomatis T) —</option>${(M.tp||[]).map((x,k)=>x&&String(x).trim()?`<option value="${k}" ${t.map==k?'selected':''}>TP ${k+1}: ${esc(String(x).slice(0,70))}</option>`:'').join('')}</select></tr>`).join('')}</table>
  <small>Urutan TP e-Rapor dan TP di aplikasi bisa berbeda — pastikan pemetaan di atas sudah benar. Nilai TP = rata-rata nilai TP & ATS pada menu Ulangan Harian (UH).</small>
  <div class="tw"><table class="n2 ert"><tr><th>No<th>Nama<th>NISN<th>Nilai Rapor${f.tps.map(t=>`<th title="${esc(t.desc)}">${esc(t.kode)}`).join('')}<th>TR<th>OP<th>Validasi<th>Catatan</tr>`;
  H.rows.forEach(o=>{const R=o.R,cls=o.stat=='siap'?'':o.stat=='sebagian'?'wr':'bd';
    h+=`<tr class="${cls}"><td>${R.no??''}<td style="min-width:170px">${esc(R.nama)}<td>${esc(R.nisn)}<td class="c"><b>${o.g===''?'–':o.g}</b>`;
    f.tps.forEach((t,j)=>{if(o.g===''){h+='<td class="c">–';return}const v=o.fin[j],tip=[o.sc[j]!=null?'Nilai TP '+fm(o.sc[j])+' (standar '+fm(H.K)+')':'Tidak ada nilai TP',o.adj[j],o.man[j]?'Diubah manual':''].filter(Boolean).join(' · ');
      h+=`<td class="c"><select class="erc ${v=='R'?'r':v=='T'?'t':''} ${o.adj[j]?'adj':''} ${o.man[j]?'man':''}" title="${esc(tip)}" data-ercode="${f.id}" data-row="${R.r}" data-j="${j}"><option value="T" ${v=='T'?'selected':''}>T</option><option value="R" ${v=='R'?'selected':''}>R</option><option value="-" ${v==''?'selected':''}>(kosong)</option></select><br><small>${o.sc[j]!=null?fm(o.sc[j]):'–'}</small>`});
    const nr=o.g===''?'':o.fin.filter(x=>x=='R').length,nt=o.g===''?'':o.fin.filter(x=>x=='T').length;
    h+=`<td class="c">${nr}<td class="c">${nt}<td class="c ${o.valid=='Valid'?'okc':o.valid?'bdc':''}">${esc(o.valid||'–')}<td style="min-width:240px"><small>${o.note.map(esc).join('<br>')}</small></tr>`});
  return h+`</table></div></details>`}

function erUI(){
  if(ER.kelas!==null&&ER.kelas!==KELAS&&ER.files.length){ER.files=[];ER.open.clear();toast('Kelas berganti — daftar file format e-Rapor dikosongkan')}ER.kelas=KELAS;
  return `<div class="card"><h3>Export Nilai Rapor ke Format e-Rapor Kemendikdasmen</h3>
  <ol style="margin:0 0 10px 18px"><li>Unduh <b>format import nilai</b> tiap mapel dari e-Rapor, lalu pilih semua file (.xlsx) di bawah — boleh sekaligus banyak.<li>Aplikasi mencocokkan mapel &amp; siswa (NISN, lalu nama), mengisi <b>Nilai Rapor</b>, dan mengisi kode TP: <b>T</b> untuk semua TP (otomatis). Kode tiap siswa bisa Anda ubah manual lewat dropdown, atau aktifkan opsi R otomatis di bawah.<li>Periksa kolom <b>Validasi</b>, lalu unduh file dan impor ke e-Rapor.</ol>
  <div class="bar"><label class="b p" style="padding:8px 14px;border-radius:10px;cursor:pointer;background:var(--p);color:#fff">📂 Pilih file format e-Rapor<input type="file" id="er-file" accept=".xlsx" multiple hidden></label>
  <label><input type="checkbox" id="er-auto" ${ER.auto?'checked':''}> Tandai R otomatis bila nilai TP di bawah standar (KKTP)</label>
  <label><input type="checkbox" id="er-valid" ${ER.valid?'checked':''}> Sesuaikan otomatis agar lolos validasi e-Rapor (menambah R)</label>
  <button class="p" id="er-zip" ${ER.files.length?'':'disabled'}>⬇ Unduh semua (ZIP)</button></div>
  <p><small><b>T</b> = TP dicapai dengan sangat optimal · <b>R</b> = TP masih perlu peningkatan. Aturan e-Rapor: nilai rapor &lt; 100 harus punya minimal 1 R (dan dianjurkan 1 T); nilai 100 tidak boleh ada R. Bila centang di atas aktif dan tidak ada TP di bawah standar, aplikasi menjadikan TP bernilai terendah sebagai R (ditandai kuning) — Anda tetap bisa mengubahnya. Perubahan manual berlaku selama halaman ini terbuka. Nilai Rapor yang diekspor = Nilai Akhir dibulatkan (menu Nilai Rapor); cek kesiapan nilai di sana lebih dulu.</small></p></div>
  <div id="er-list">${ER.files.length?ER.files.map(erKartu).join(''):'<div class="card"><small>Belum ada file. Pilih file format import nilai e-Rapor (mis. f_nilai Kelas 6 Bahasa Indonesia.xlsx).</small></div>'}</div>`}
V.ER=()=>erUI();
function erRender(){const el=$('#er-list');if(!el)return;el.innerHTML=ER.files.length?ER.files.map(erKartu).join(''):'<div class="card"><small>Belum ada file. Pilih file format import nilai e-Rapor.</small></div>';const z=$('#er-zip');if(z)z.disabled=!ER.files.length}

{const st=document.createElement('style');st.textContent=`.er summary{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.erinfo .ok,.okc{color:#047857}.erinfo .wr{color:#b45309}.erinfo .bd,.bdc{color:#b91c1c}.okc{font-weight:700}.bdc{font-weight:700}.ert tr.wr td{background:#fffbeb}.ert tr.bd td{background:#fef2f2}.ert td{vertical-align:middle}
select.erc{width:74px;padding:4px;font-weight:700;text-align:center}select.erc.t{background:#ecfdf5;color:#047857}select.erc.r{background:#fee2e2;color:#b91c1c}select.erc.adj{outline:2px solid #f59e0b}select.erc.man{outline:2px solid #2563eb}.ermap{margin:8px 0}.ermap select{max-width:420px}`;document.head.appendChild(st)}
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.dataset&&d.dataset.erf){d.open?ER.open.add(+d.dataset.erf):ER.open.delete(+d.dataset.erf)}},true);
document.addEventListener('change',async e=>{const t=e.target,ds=t.dataset||{};
  if(t.id=='er-file'){const fl=[...t.files];t.value='';if(!fl.length)return;toast('Membaca file format…');try{await erMuatZip()}catch(x){alert('Pustaka ZIP gagal dimuat. Sambungkan internet lalu coba lagi.');return}
    const bad=[];for(const fi of fl){try{const f=await erParse(await fi.arrayBuffer(),fi.name);ER.files=ER.files.filter(x=>x.name!=f.name);ER.files.push(f);if(fl.length==1)ER.open.add(f.id)}catch(x){bad.push(fi.name+': '+x.message)}}
    ER.files.sort((a,b)=>a.name.localeCompare(b.name));erRender();toast(bad.length?'Sebagian file gagal dibaca':'✓ '+fl.length+' file dibaca');if(bad.length)alert('File berikut tidak bisa dipakai:\n\n'+bad.join('\n'));return}
  if(t.id=='er-auto'){ER.auto=t.checked;ER.files.forEach(f=>f.over={});erRender();return}
  if(t.id=='er-valid'){ER.valid=t.checked;erRender();return}
  if(ds.erm){const f=erFile(ds.erm);if(f){erAtur(f,+t.value);erRender()}return}
  if(ds.erstd!=null){const f=erFile(ds.erstd);if(f){f.std=Math.max(0,Math.min(100,+t.value||0));f.over={};erRender()}return}
  if(ds.ertp!=null){const f=erFile(ds.ertp);if(f){f.tps[+ds.j].map=+t.value;f.over={};erRender()}return}
  if(ds.ercode!=null){const f=erFile(ds.ercode);if(f){(f.over[ds.row]=f.over[ds.row]||{})[+ds.j]=t.value;erRender()}}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.id=='er-zip')erUnduhSemua();else if(b.dataset.erdl)erUnduh(b.dataset.erdl);
  else if(b.dataset.errst){const f=erFile(b.dataset.errst);if(f){f.over={};erRender();toast('Perubahan manual direset')}}
  else if(b.dataset.errm){ER.files=ER.files.filter(x=>x.id!=b.dataset.errm);erRender()}});
{const _p=V.Panduan;V.Panduan=()=>_p()+`<div class="card"><h3>Export Nilai ke e-Rapor</h3><ol><li>Selesaikan UH, UTS, SAS dan cek menu <b>Nilai Rapor</b>.<li>Buka menu <b>Export e-Rapor</b>, pilih file format import nilai dari e-Rapor (satu atau banyak mapel).<li>Periksa pemetaan TP, kode T/R, dan status Validasi, lalu unduh dan impor ke e-Rapor.</ol></div>`}
/* ===== /EXPORT e-RAPOR ===== */
bootLogin();

/* ===== Remedial per TP & tampilan peringkat ===== */
{const nr=V.NR;V.NR=()=>{const M=D.mapel[mp],K=+M.kktp,
 rows=D.siswa.map((s,i)=>{const n=nil(mp,i),b=(M.tp||[]).map((t,k)=>[k,avg([n.f[k],n.t[k]]),t]).filter(x=>x[1]!=null&&x[1]<K);return b.length?`<tr><td style="min-width:170px">${esc(s[0])}<td>${b.map(x=>`TP ${x[0]+1} (${fm(x[1])}): ${esc(x[2]||'TP belum ditulis')}`).join('<br>')}</tr>`:''}).join('');
 return nr()+`<div class="card"><h3>Perlu Remedial per Tujuan Pembelajaran</h3><p>KKTP ${esc(M.nama)}: <input type="number" min="0" max="100" style="width:80px" id="kk-r" data-p="mapel.${mp}.kktp" value="${esc(M.kktp)}"> (bisa diubah guru, lalu tekan Simpan). Untuk memperbaiki nilai setelah remedial, ubah di menu Ulangan Harian (UH).</p>${rows?`<div class="tw" style="margin:0"><table><tr><th>Nama<th>TP di bawah KKTP</tr>${rows}</table></div>`:'<p>Belum ada nilai TP di bawah KKTP.</p>'}</div>`};
const hide=()=>{try{return localStorage.getItem('rr_rank')=='0'}catch(e){return false}};
for(const v of ['ATS','Rekap']){const f=V[v];V[v]=()=>`<div class="card bar"><label><input type="checkbox" id="rank" ${hide()?'':'checked'}> Tampilkan peringkat (hanya untuk keperluan internal)</label></div>`+f().replace('<table',`<table data-rank="${hide()?0:1}"`)}
document.head.insertAdjacentHTML('beforeend','<style>table[data-rank="0"] tr>*:last-child{display:none}</style>');
document.addEventListener('change',e=>{if(e.target.id=='rank'){try{localStorage.setItem('rr_rank',e.target.checked?'1':'0')}catch(x){}draw()}if(e.target.id=='kk-r')draw()});}

/* ===== Daftar Nilai per Mapel (format sekolah) ===== */
{const num=(p,v,x='')=>`<td${x}>${inp(p,v,NIL_ATTR+' style="width:64px"')}`,
sel=(i,v)=>`<select data-sk="${i}">${['','A','B','C','D'].map(x=>`<option ${x==(v||'')?'selected':''}>${x}</option>`).join('')}</select>`,
hasil=i=>{const v=r(akhir(mp,i));return[fm(nTG(mp,i)),fm(nUH(mp,i)),v,v===''?'':v>=+D.mapel[mp].kktp?'Tuntas':'Remedial']};
V.DN=()=>{const M=D.mapel[mp],N=Math.max(2,jmlUH(mp)),ks=[...Array(N).keys()],U2=D.siswa.some((_,i)=>{const v=nil(mp,i).s[1];return v!==''&&v!=null});
return `<div class="card bar">${mpSel()}<b>KKTP/KKM ${esc(M.kktp)}</b>${SV}<button id="dn-p">Cetak daftar nilai</button><small>${bbF()} Sikap: A Sangat Baik, B Baik, C Cukup, D Kurang.</small></div><div class="tw"><style>#dn .x{display:none}</style><table class="n2" id="dn"><tr><th>No<th>Nama<th>NISN<th>L/P<th>LM1<th>LM2<th>LM3<th>LM4<th>Rata LM${ks.map(k=>`<th class="x">UH ${k+1}`).join('')}<th class="x">Rata UH<th class="x">UTS<th class="x">UAS${U2?'<th class="x">UAS 2':''}<th class="x">Nilai Akhir<th>Sikap<th class="x">Ket.</tr>${D.siswa.map((s,i)=>{const n=nil(mp,i),h=hasil(i),p=`nilai.${mp}.${i}.`;return `<tr data-i="${i}"><td>${i+1}<td style="min-width:170px">${esc(s[0])}<td>${esc(s[1])}<td>${esc(s[2])}${[0,1,2,3].map(k=>num(p+'g.'+k,n.g[k])).join('')}<td class="c a">${h[0]}${ks.map(k=>num(p+'f.'+k,n.f[k],' class="x"')).join('')}<td class="c b x">${h[1]}${num(p+'u',n.u!=null&&n.u!==''?n.u:(avg(n.t)==null?'':Math.round(avg(n.t)*100)/100),' class="x"')}${num(p+'s.0',n.s[0],' class="x"')}${U2?num(p+'s.1',n.s[1],' class="x"'):''}<td class="c d x">${h[2]}<td>${sel(i,n.k)}<td class="c e x">${h[3]}</tr>`}).join('')}</table></div>`};
document.addEventListener('input',e=>{const t=e.target;if(t.dataset&&t.dataset.sk!=null){nil(mp,+t.dataset.sk).k=t.value;save();return}const tr=t.closest&&t.closest('#dn tr[data-i]');if(!tr)return;const h=hasil(+tr.dataset.i);['a','b','d','e'].forEach((c,k)=>tr.querySelector('.'+c).textContent=h[k])});
document.addEventListener('click',e=>{if(e.target.id!='dn-p')return;const c=$('#dn').cloneNode(true);c.querySelectorAll('input,select').forEach(x=>x.replaceWith($('#dn').querySelector(x.dataset.p?`[data-p="${x.dataset.p}"]`:`[data-sk="${x.dataset.sk}"]`).value));const w=open('');if(!w)return alert('Izinkan pop-up untuk mencetak.');w.document.write(`<title>Daftar Nilai</title><style>@page{size:A4 landscape;margin:10mm}body{font:11px Arial}table{width:100%;border-collapse:collapse}th,td{border:1px solid #444;padding:3px;text-align:center}td:nth-child(2){text-align:left}</style><h3 style="text-align:center">DAFTAR NILAI PER-MAPEL - KELAS ${esc(D.sek.Kelas)}</h3><p>Mapel: ${esc(D.mapel[mp].nama)} · Semester: ${esc(D.sek.Semester)} · Tahun Ajaran ${esc(D.sek['Tahun Pelajaran'])} · KKM: ${esc(D.mapel[mp].kktp)}</p>${c.outerHTML}<p>${bbF()}<br>Sikap: A = Sangat Baik, B = Baik, C = Cukup, D = Kurang</p><p>Babelan, ................ <br>Guru Kelas<br><br><br>( ${esc(D.sek['Wali Kelas']||'................')} )</p>`);w.document.close();w.print()});}

/* ===== Peran Guru PAI ===== */
{const asli=draw,boleh=['Mapel & TP','DN','UH','UTS','SAS','NR','Nilai','Panduan','Jadwal','Peringatan','Deskripsi','Grafik'];
draw=function(){const peran=USER&&USER.peran,m=D.mapel.findIndex(x=>/agama|\bPAI\b/i.test(x.nama)),pai=peran=='Guru PAI';
if(pai&&m>=0){mp=m;if(!boleh.includes(tab)){tab='DN';subt=''}}
const h=asli.apply(this,arguments);
if(pai){$('#wl').textContent='Guru PAI';$('#wk').textContent=USER.nama}
document.querySelectorAll('[data-t]').forEach(a=>a.style.display=pai&&!boleh.includes(a.dataset.t)?'none':'');
if(m>=0&&(pai||peran=='Wali Kelas')){
 document.querySelectorAll('#mp option').forEach(o=>{if(pai&&+o.value!=m)o.remove()});
 document.querySelectorAll('[data-p],[data-sk],[data-bob],#bb-p').forEach(x=>{const p=x.dataset.p||'',milik=p.startsWith(`nilai.${m}.`)||p.startsWith(`mapel.${m}.`)||(x.dataset.sk!=null&&mp==m);
  if(pai?!milik:milik){x.disabled=true;x.title=pai?'Diisi wali kelas':'Diisi Guru PAI'}});
}
return h};}

/* Ekspor PDF di menu Daftar Nilai */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(tab=='DN'&&b&&/Ekspor PDF/.test(b.textContent)){e.preventDefault();e.stopImmediatePropagation();$('#dn-p').click()}},true);

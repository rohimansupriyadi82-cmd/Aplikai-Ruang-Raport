/* Menu "Hari Efektif": rekap per bulan + cetak. Muat SESUDAH kaldik.js. Tidak menyentuh nilai. */
(()=>{
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
/* Semester 2: libur Ramadan dan Idul Fitri masih perkiraan */
const SM={1:{a:'2026-07-15',z:'2026-12-25',libur:`2026-08-17 HUT Kemerdekaan RI
2026-08-25 Maulid Nabi Muhammad SAW
2026-12-24 Cuti bersama Natal
2026-12-25 Hari Raya Natal`},
2:{a:'2027-01-11',z:'2027-06-25',libur:`2027-02-05 Cuti bersama Imlek
2027-02-06 Tahun Baru Imlek
2027-02-08..2027-02-12 Libur awal Ramadan (perkiraan)
2027-03-08..2027-03-19 Libur Idul Fitri (perkiraan)
2027-03-25 Cuti bersama Wafat Yesus Kristus
2027-03-26 Wafat Yesus Kristus
2027-05-01 Hari Buruh
2027-05-06 Kenaikan Yesus Kristus
2027-05-17 Idul Adha
2027-05-18 Cuti bersama Idul Adha
2027-05-19 Cuti bersama Waisak
2027-05-20 Hari Raya Waisak
2027-06-01 Hari Lahir Pancasila`}};
let smt=0,hs=6;
const baca=k=>{try{return localStorage.getItem(k)}catch(e){return null}},tulis=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const iso=d=>d.toLocaleDateString('sv-SE'),tg=s=>{const[y,m,d]=s.split('-');return +d+' '+BL[m-1]+' '+y};
let atur={};
const teks=()=>atur.libur?.[smt]??SM[smt].libur;
async function muatAtur(){try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({act:'p_muat',token:TOKEN})})).json();if(!r.ok||!r.atur)return false;const b=JSON.stringify(r.atur)!==JSON.stringify(atur);atur=r.atur;if(atur.hs)hs=atur.hs;return b}catch(e){return false}}
function hitung(){
 const L=teks().split('\n').map(x=>x.trim().match(/^(\d{4}-\d\d-\d\d)(?:\.\.(\d{4}-\d\d-\d\d))?\s+(.*)$/)).filter(Boolean);
 const bln={},mg={};
 for(let d=new Date(SM[smt].a+'T12:00');iso(d)<=SM[smt].z;d.setDate(d.getDate()+1)){
  const s=iso(d),w=d.getDay(),k=s.slice(0,7);bln[k]??={he:0,me:0};
  if(w==0||(hs==5&&w==6)||L.some(m=>s>=m[1]&&s<=(m[2]||m[1])))continue;
  bln[k].he++;
  const kam=new Date(d);kam.setDate(d.getDate()+4-w);mg[iso(kam)]=(mg[iso(kam)]||0)+1;
 }
 /* minggu efektif: minimal 3 hari belajar, masuk ke bulan hari Kamisnya */
 for(const[k,n]of Object.entries(mg)){const b=bln[k.slice(0,7)];if(b&&n>=3)b.me++}
 return{bln,L};
}
const IK=['🎆','💝','🌷','🌙','🌻','🌈','🎒','🎈','📚','🍂','☔','🎉'];
const CSS=`.hew table{border:0!important;border-radius:14px;overflow:hidden;background:#fff;color:#243}
.hew td,.hew th{border:1px solid #e4e7f5}
.hew th{background:linear-gradient(135deg,#7b5cff,#ff6fae);color:#fff}
.hew tr:nth-child(even) td{background:#fff7e6}.hew tr:nth-child(odd) td{background:#eefaff}
.hew h4{background:#e8fff1;color:#176b45;border-left:6px solid #2ec27e;border-radius:10px;padding:8px 12px}
.hek{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
.hek div{flex:1;min-width:130px;border-radius:18px;padding:12px;text-align:center;color:#fff;font-weight:700}
.hek b{display:block;font-size:28px}
.hew,.hew *{-webkit-print-color-adjust:exact;print-color-adjust:exact}`;
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');
function kartu(){const v=Object.values(hitung().bln),H=v.reduce((t,x)=>t+x.he,0),M=v.reduce((t,x)=>t+x.me,0);
 return '<div class="hek">'+[['📅',M,'Minggu Efektif','#0f9d8a,#2ec27e'],['✏️',H,'Hari Efektif','#1e88e5,#6a5cff'],['🏫',hs,'Hari Sekolah / Minggu','#ff8a00,#ff5c8a']].map(c=>`<div style="background:linear-gradient(135deg,${c[3]})">${c[0]}<b>${c[1]}</b>${c[2]}</div>`).join('')+'</div>'}
function tabel(){
 const{bln}=hitung();let H=0,M=0;
 const r=Object.entries(bln).map(([k,v],i)=>{H+=v.he;M+=v.me;return `<tr><td>${i+1}</td><td style="text-align:left">${IK[+k.slice(5)-1]} ${BL[+k.slice(5)-1]} ${k.slice(0,4)}</td><td>${v.me}</td><td>${v.he}</td></tr>`}).join('');
 return `<table style="width:100%;border-collapse:collapse;text-align:center" border="1" cellpadding="6"><tr><th>No<th>Bulan<th>Minggu Efektif<th>Hari Efektif</tr>${r}<tr><th colspan="2">Jumlah<th>${M}<th>${H}</tr></table>`;
}
const HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
function urai(){
 const{L}=hitung(),N=HR.slice(0,hs),mg={},bh={};
 for(let d=new Date(SM[smt].a+'T12:00');iso(d)<=SM[smt].z;d.setDate(d.getDate()+1)){
  const s=iso(d),w=d.getDay();if(w==0||(hs==5&&w==6))continue;
  const kam=new Date(d);kam.setDate(d.getDate()+4-w);
  const m=mg[iso(kam)]??={a:s,z:s,n:0,ket:[]};m.z=s;
  const b=bh[s.slice(0,7)]??=Array(hs).fill(0),l=L.find(x=>s>=x[1]&&s<=(x[2]||x[1]));
  if(l){if(!m.ket.includes(l[3]))m.ket.push(l[3])}else{m.n++;b[w-1]++}
 }
 const T='<table style="width:100%;border-collapse:collapse;text-align:center;margin-bottom:12px" border="1" cellpadding="4">',nb=k=>IK[+k.slice(5,7)-1]+' '+BL[+k.slice(5,7)-1]+' '+k.slice(0,4);
 const jml=N.map((_,i)=>Object.values(bh).reduce((t,b)=>t+b[i],0));
 const a=`<h4>🗓️ Uraian per nama hari</h4>${T}<tr><th>Bulan${N.map(h=>'<th>'+h).join('')}<th>Jumlah</tr>${Object.entries(bh).map(([k,b])=>`<tr><td>${nb(k)}${b.map(x=>'<td>'+x).join('')}<td><b>${b.reduce((t,x)=>t+x,0)}</b></tr>`).join('')}<tr><th>Jumlah${jml.map(x=>'<th>'+x).join('')}<th>${jml.reduce((t,x)=>t+x,0)}</tr></table>`;
 let lama='',no=0;
 const r=Object.entries(mg).map(([k,m])=>{const bl=k.slice(0,7);no=bl==lama?no+1:1;const h=bl==lama?'':`<tr><th colspan="5">${nb(bl)}</tr>`;lama=bl;
  return h+`<tr><td>${no}<td>${tg(m.a)} – ${tg(m.z)}<td>${m.n}<td>${m.n>=3?'✅ Efektif':'🏖️ Tidak efektif'}<td style="text-align:left">${m.ket.map(esc).join(', ')||'-'}</tr>`}).join('');
 return a+`<h4>🐣 Uraian per minggu</h4>${T}<tr><th>Minggu ke<th>Tanggal<th>Hari Efektif<th>Status<th>Keterangan Libur</tr>${r}</table>`;
}
/* Alokasi jam: dihitung dari Jadwal Pelajaran (1 baris jadwal = 1 JP) x hari efektif */
const JDW={};
const kelasKini=()=>{const k=document.getElementById('kls');return k&&k.value||''};
function jamHtml(){
 const d=JDW[kelasKini()],J='<h4>⏰ Alokasi Jam Pelajaran (JP)</h4>';
 if(!d)return J+'<p>Memuat jadwal…</p>';
 if(!d.ok)return J+'<p>'+esc(d.msg||'Jadwal gagal dimuat.')+'</p>';
 if(!d.baris.length)return J+'<p>Jadwal kelas ini belum diisi Admin.</p>';
 const{L}=hitung(),n=Array(7).fill(0);
 for(let x=new Date(SM[smt].a+'T12:00');iso(x)<=SM[smt].z;x.setDate(x.getDate()+1)){
  const t=iso(x),w=x.getDay();if(w&&!(hs==5&&w==6)&&!L.some(m=>t>=m[1]&&t<=(m[2]||m[1])))n[w]++}
 const M={};
 for(const r of d.baris)for(let w=1;w<=hs;w++){const v=String(r[w]||'').trim(),k=v.toLowerCase().replace(/\s+/g,' ');
  if(!v||/istirahat/.test(k))continue;const m=M[k]??={nama:v,mg:0,sm:0};m.mg++;m.sm+=n[w]}
 const a=Object.values(M),T=f=>a.reduce((t,m)=>t+m[f],0);
 return J+`<table style="width:100%;border-collapse:collapse;text-align:center" border="1" cellpadding="6"><tr><th>No<th>Mata Pelajaran / Kegiatan<th>JP per Minggu<th>JP Semester ${smt}</tr>${a.map((m,i)=>`<tr><td>${i+1}<td style="text-align:left">${esc(m.nama)}<td>${m.mg}<td>${m.sm}</tr>`).join('')}<tr><th colspan="2">Jumlah<th>${T('mg')}<th>${T('sm')}</tr></table>`;
}
async function muatJam(){
 const k=kelasKini(),isi=()=>{const el=document.getElementById('he-jam');if(el)el.innerHTML=jamHtml()};
 if(!JDW[k]||!JDW[k].ok){
  try{JDW[k]=await(await fetch(API,{method:'POST',body:JSON.stringify({act:'j_muat',token:TOKEN,kelas:k})})).json()}
  catch(e){JDW[k]={msg:'Jadwal gagal dimuat. Periksa internet.'}}
 }
 isi();
}
function cetak(){
 const S=D.sek,w=open('','_blank');if(!w)return alert('Izinkan pop-up untuk mencetak.');
 const lb=hitung().L.map(m=>`<li>${tg(m[1])}${m[2]?' – '+tg(m[2]):''}: ${esc(m[3])}</li>`).join('');
 const ttd=(j,n,p)=>`<div>${j}<br><br><br><br><br><b><u>${esc(n||'..............................')}</u></b><br>NIP. ${esc(p||'..............................')}</div>`;
 w.document.write(`<!doctype html><meta charset="utf-8"><title>Hari Efektif Semester ${smt}</title><style>@page{size:215mm 330mm;margin:15mm}body{font:11pt Arial}h3{text-align:center}ul{columns:2;font-size:9pt}.t{display:flex;justify-content:space-between;text-align:center;margin-top:10mm;break-inside:avoid}${CSS}</style>
<body class="hew"><h3>🌟 RINCIAN MINGGU DAN HARI EFEKTIF<br>${esc(S['Nama Sekolah']||'')}<br>SEMESTER ${smt} TAHUN PELAJARAN 2026/2027 🌟</h3><p>${hs} hari sekolah per minggu</p>${kartu()}${tabel()}${urai()}${jamHtml()}<p>🎈 Hari libur yang diperhitungkan:</p><ul>${lb}</ul>
<div class="t">${ttd('<br>Mengetahui,<br>Kepala Sekolah',S['Kepala Sekolah'],S['NIP Kepala Sekolah'])}${ttd('Babelan, ....................<br><br>Wali Kelas',typeof USER!='undefined'&&USER&&USER.peran=='Wali Kelas'?USER.nama:'','')}</div>`);
 w.document.close();setTimeout(()=>w.print(),400);
}
V.HE=()=>{smt=smt||(+D.sek.Semester==2?2:1);setTimeout(muatJam);muatAtur().then(b=>{if(b)draw()});
 return `<div class="card hew"><h3>🌈 Hari Efektif 2026/2027</h3><p><label>Semester <select id="he-s"><option value="1" ${smt==1?'selected':''}>1 (Ganjil)</option><option value="2" ${smt==2?'selected':''}>2 (Genap)</option></select></label> <b>${hs} hari sekolah</b> <button type="button" id="he-c">🖨️ Cetak / Simpan PDF</button></p>${kartu()}${tabel()}<div style="overflow-x:auto">${urai()}</div>
<div id="he-jam" style="overflow-x:auto">${jamHtml()}</div>
<p>🎉 Daftar libur dan jumlah hari sekolah diatur oleh Admin.</p></div>`};
document.addEventListener('change',e=>{const t=e.target;if(t.id=='he-s')smt=+t.value;else if(t.id=='he-h')hs=+t.value;else if(t.id=='he-l')tulis('he-libur-'+smt,t.value);else return;e.stopPropagation();draw()},true);
document.addEventListener('click',e=>{if(e.target.closest('#he-c'))cetak()});
MENU[0].push(['HE','Hari Efektif','cal']);
draw();
})();

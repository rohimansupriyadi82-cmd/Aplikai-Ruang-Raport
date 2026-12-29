/* Menu "Alokasi Jam" (Permendikdasmen 13/2025, Lampiran II). Muat SESUDAH hari-efektif.js. Tidak menyentuh nilai. */
(()=>{
/* nama, ikon, warna, pola pencocokan jadwal, JP/minggu kelas I..VI, ada kokurikuler */
const MP=[['Pendidikan Agama dan Budi Pekerti','🕌','#d9f5f2',/agama|pai/i,[3,3,3,3,3,3],1],
['Pendidikan Pancasila','🦅','#fff3bf',/pancasila|ppkn/i,[4,4,4,4,4,4],1],
['Bahasa Indonesia','📚','#ffe9d6',/indonesia|b\.? ?indo/i,[7,8,6,6,6,6],1],
['Matematika','🧮','#dcecff',/matematika|mtk/i,[4,5,5,5,5,5],1],
['IPAS','🔬','#dbf7e6',/ipas/i,[0,0,5,5,5,5],1],
['PJOK','⚽','#e6f7c8',/pjok|olahraga/i,[3,3,3,3,3,3],1],
['Seni dan Budaya','🎨','#ffdfe8',/seni|sbdp/i,[3,3,3,3,3,3],1],
['Bahasa Inggris','🔤','#fde2f3',/inggris/i,[0,0,2,2,2,2],0],
['Bahasa Sunda','🎎','#f3e4ff',/sunda/i,[2,2,2,2,2,2],0]];
let jdw={},atur={};
const kls=()=>{const v=String(D.sek.Kelas||'').toUpperCase().replace(/KELAS|\s/g,'');return ['I','II','III','IV','V','VI'].indexOf(v)+1||Math.min(6,Math.max(1,parseInt(v)||1))};
const sel=()=>{const k=document.getElementById('kls');return k&&k.value||''};
function data(){
 const n=kls(),mg=n==6?32:36,jp=m=>atur.jp?.[m[0]]?.[n-1]??m[4][n-1],j=jdw[sel()],ada=j&&j.ok&&j.baris.length;
 const sel2=ada?j.baris.flatMap(r=>r.slice(1,7)).filter(Boolean):[];
 const baris=MP.filter(m=>jp(m)).map(m=>{const w=jp(m),intra=w*mg,koku=m[5]?mg:0,di=ada?sel2.filter(v=>m[3].test(v)).length:null;
  return{nama:m[0],ikon:m[1],warna:m[2],w,intra,koku,total:intra+koku,di,beda:di===null?null:di-w}});
 return{n,mg,baris,ada};
}
function ttd(){
 const S=D.sek,t=(j,n,p)=>`<div>${j}<br><br><br><br><br><b><u>${esc(n||'..............................')}</u></b><br>NIP. ${esc(p||'..............................')}</div>`;
 return `<div class="t">${t('Mengetahui,<br>Kepala Sekolah',S['Kepala Sekolah'],S['NIP Kepala Sekolah'])}${t('<br>Wali Kelas '+kls(),S['Wali Kelas'],S['NIP Wali Kelas'])}</div>`;
}
const HEAD=['No','Mata Pelajaran','JP / Minggu','Intrakurikuler / Tahun','Kokurikuler / Tahun','Total / Tahun','Di Jadwal','Selisih'];
const nilai=(b,i)=>[i+1,b.nama,b.w,b.intra,b.koku,b.total,b.di??'-',b.beda??'-'];
const jumlah=d=>{const t=k=>d.baris.reduce((a,b)=>a+(b[k]||0),0);return['','Jumlah',t('w'),t('intra'),t('koku'),t('total'),d.ada?t('di'):'-',d.ada?t('beda'):'-']};
const CSS=`.alk table{width:100%;border-collapse:separate;border-spacing:0 4px;text-align:center;color:#22304a}
.alk th{background:linear-gradient(135deg,#7b5cff,#ff6fae);color:#fff;padding:8px 5px}
.alk td{padding:7px 5px;font-weight:600}.alk td:first-child{border-radius:12px 0 0 12px}.alk td:last-child{border-radius:0 12px 12px 0}
.alk .t{display:flex;justify-content:space-between;gap:16px;text-align:center;margin-top:28px;padding:0 24px;break-inside:avoid}
.alk tfoot th{background:linear-gradient(135deg,#0f9d8a,#2ec27e)}
.alk,.alk *{-webkit-print-color-adjust:exact;print-color-adjust:exact}`;
document.head.insertAdjacentHTML('beforeend','<style>'+CSS+'</style>');
function tabel(){
 const d=data(),tanda=x=>x===null?'➖':x===0?'✅':x<0?'🔻 '+x:'🔺 +'+x;
 return `<table><thead><tr>${HEAD.map(h=>'<th>'+h).join('')}</tr></thead><tbody>${d.baris.map((b,i)=>`<tr style="background:${b.warna}"><td>${i+1}<td style="text-align:left">${b.ikon} ${b.nama}<td>${b.w}<td>${b.intra}<td>${b.koku||'-'}<td>${b.total}<td>${b.di??'-'}<td>${tanda(b.beda)}</tr>`).join('')}</tbody><tfoot><tr>${jumlah(d).map(x=>'<th>'+x).join('')}</tr></tfoot></table>
<p>🌱 ${d.mg} minggu per tahun · 1 JP = 35 menit · ✅ sesuai 🔻 kurang 🔺 lebih${d.ada?'':' · Jadwal kelas belum tersedia'}${d.n>=5?' · Koding/KA (pilihan) belum dihitung':''}</p>`;
}
const judul=()=>`ALOKASI JAM PELAJARAN KELAS ${kls()} · TAHUN PELAJARAN ${D.sek['Tahun Pelajaran']||'2026/2027'}`;
function cetak(){
 const S=D.sek,w=open('','_blank');if(!w)return alert('Izinkan pop-up untuk mencetak.');
 w.document.write(`<!doctype html><meta charset="utf-8"><title>${judul()}</title><style>@page{size:215mm 330mm;margin:12mm}body{font:10pt Arial}h3{text-align:center}${CSS}</style>
<body class="alk"><h3>🌈 ${judul()} 🌈<br>${esc(S['Nama Sekolah']||'')}</h3>${tabel()}${ttd()}`);
 w.document.close();setTimeout(()=>w.print(),400);
}
function buku(X){
 const d=data(),wb=new X.Workbook(),s=wb.addWorksheet('Alokasi Jam',{pageSetup:{paperSize:14,orientation:'portrait',fitToPage:true,fitToWidth:1,fitToHeight:1}});
 s.columns=[5,36,11,15,14,11,10,9].map(width=>({width}));
 [judul(),D.sek['Nama Sekolah']||''].forEach((v,i)=>{s.addRow([v]);s.mergeCells(i+1,1,i+1,8);const c=s.getCell(i+1,1);c.font={bold:true,size:13};c.alignment={horizontal:'center'}});
 const baris=(v,warna,tebal)=>{const r=s.addRow(v);r.eachCell({includeEmpty:true},(c,n)=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF'+warna.slice(1)}};c.border={top:{style:'thin'},bottom:{style:'thin'},left:{style:'thin'},right:{style:'thin'}};c.alignment={vertical:'middle',wrapText:true,horizontal:n==2?'left':'center'};c.font={bold:!!tebal}})};
 s.addRow([]);baris(HEAD,'#d9d2ff',1);
 d.baris.forEach((b,i)=>{const v=nilai(b,i);v[1]=b.ikon+' '+b.nama;baris(v,b.warna)});
 baris(jumlah(d),'#bdeed9',1);
 const S=D.sek,titik='..............................';
 s.addRow([]);
 for(const[kiri,kanan,gaya]of[['Mengetahui,','',{}],['Kepala Sekolah','Wali Kelas '+kls(),{}],['','',{}],['','',{}],['','',{}],[S['Kepala Sekolah']||titik,S['Wali Kelas']||titik,{bold:true,underline:true}],['NIP. '+(S['NIP Kepala Sekolah']||titik),'NIP. '+(S['NIP Wali Kelas']||titik),{}]]){
  const r=s.addRow([]),n=r.number;
  for(const[a,z,v]of[[1,2,kiri],[5,8,kanan]]){s.mergeCells(n,a,n,z);const c=s.getCell(n,a);c.value=v;c.font=gaya;c.alignment={horizontal:'center'}}
 }
 return wb;
}
async function excel(){
 try{await muatExcel();const buf=await buku(window.ExcelJS).xlsx.writeBuffer(),a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([buf]));a.download=`Alokasi_Jam_Kelas_${kls()}.xlsx`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
 catch(e){alert('Excel gagal dibuat. Periksa internet lalu coba lagi.')}
}
async function muat(){
 const k=sel();
 if(!jdw[k]||!jdw[k].ok){try{jdw[k]=await(await fetch(API,{method:'POST',body:JSON.stringify({act:'j_muat',token:TOKEN,kelas:k})})).json()}catch(e){}}
 try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify({act:'p_muat',token:TOKEN})})).json();if(r.ok&&r.atur)atur=r.atur}catch(e){}
 const el=document.getElementById('al-isi');if(el)el.innerHTML=tabel();
}
V.AL=()=>{setTimeout(muat);return `<div class="card alk"><h3>⏰ Alokasi Jam Kelas ${kls()} 🎒</h3><p><button type="button" id="al-pdf">🖨️ PDF F4</button> <button type="button" id="al-xls">📗 Excel F4</button></p><div id="al-isi" style="overflow-x:auto">${tabel()}</div>${ttd()}</div>`};
document.addEventListener('click',e=>{if(e.target.closest('#al-pdf'))cetak();else if(e.target.closest('#al-xls'))excel()});
MENU[0].push(['AL','Alokasi Jam','cal']);
draw();
})();

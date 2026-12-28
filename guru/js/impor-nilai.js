/* Template Excel dan Impor Nilai untuk Tugas (DN), UH, UTS, dan UAS/SAS. Tidak mengubah rumus nilai. */
(()=>{
const JUDUL={DN:'TUGAS',UH:'ULANGAN HARIAN',UTS:'UTS',SAS:'UAS/SAS'},TIPE='RR-NILAI';
const agama=m=>/agama|\bPAI\b/i.test(D.mapel[m].nama);
/* aturan peran sama dengan layar: Guru PAI hanya PAI, wali kelas tidak mengisi PAI */
const boleh=m=>!USER||(USER.peran==='Guru PAI'?agama(m):!(USER.peran==='Wali Kelas'&&agama(m)));
const perMapel=j=>j==='DN'||j==='UH';
const kolom=j=>j==='DN'?[0,1,2,3].map(k=>({h:'LM'+(k+1),m:mp,f:'g',k})):
  j==='UH'?Array.from({length:jmlUH(mp)},(_,k)=>({h:'UH '+(k+1),m:mp,f:'f',k})):
  D.mapel.map((M,m)=>({h:M.nama,m,f:j==='UTS'?'u':'s',k:0})).filter(c=>boleh(c.m));
const baca=(c,i)=>{const n=nil(c.m,i);return c.f==='u'?n.u:(n[c.f]||[])[c.k]};
const tulis=(c,i,v)=>{const n=nil(c.m,i);if(c.f==='u')n.u=v;else(n[c.f]||(n[c.f]=[]))[c.k]=v};

async function template(j){
  if(perMapel(j)&&!boleh(mp)){alert('Mapel ini diisi oleh guru lain.');return}
  try{await muatExcel()}catch(e){alert('Pustaka Excel gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  const ks=kolom(j),mapel=perMapel(j)?D.mapel[mp].nama:'Semua Mapel',wb=new ExcelJS.Workbook(),ws=wb.addWorksheet('NILAI',{views:[{state:'frozen',xSplit:3,ySplit:3}]});
  ws.addRow([TIPE,j,mapel,String(D.sek.Kelas)]).hidden=true;
  ws.addRow([`Nilai ${JUDUL[j]} · ${mapel} · Kelas ${D.sek.Kelas} — isi kolom kuning (0-100). Kotak kosong tidak mengubah nilai.`]);
  ws.addRow(['No','NISN','Nama Siswa',...ks.map(c=>c.h)]);
  D.siswa.forEach((s,i)=>ws.addRow([i+1,String(s[1]||''),s[0],...ks.map(c=>{const v=baca(c,i);return v===''||v==null?null:Number(v)})]));
  const g={style:'thin',color:{argb:'FF999999'}},bd={top:g,bottom:g,left:g,right:g};
  ws.getRow(2).font={bold:true};
  for(let r=3;r<=3+D.siswa.length;r++)for(let c=1;c<=3+ks.length;c++){const x=ws.getCell(r,c);x.border=bd;
    if(r===3){x.font={bold:true};x.alignment={wrapText:true,horizontal:'center',vertical:'middle'};x.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFD9EAD3'}}}
    else if(c>3){x.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FFFFF2CC'}};x.dataValidation={type:'decimal',operator:'between',formulae:[0,100],allowBlank:true,showErrorMessage:true,error:'Isi angka 0 sampai 100'}}}
  [5,16,34,...ks.map(()=>12)].forEach((w,c)=>ws.getColumn(c+1).width=w);
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([await wb.xlsx.writeBuffer()]));
  a.download=`Template_${j}_${mapel}_Kelas_${D.sek.Kelas}.xlsx`.replace(/[^\w.\-]+/g,'_');a.click()}

/* reset: kosongkan nilai pada menu ini, lalu langsung simpan ke spreadsheet */
async function reset(j){
  if(perMapel(j)&&!boleh(mp)){alert('Mapel ini diisi oleh guru lain.');return}
  const ks=j==='UH'?Array.from({length:10},(_,k)=>({m:mp,f:'f',k})):kolom(j);
  const mapel=perMapel(j)?D.mapel[mp].nama:'SEMUA mapel yang Anda isi';
  const jawab=prompt(`HAPUS semua nilai ${JUDUL[j]} untuk ${mapel}, kelas ${D.sek.Kelas}, seluruh siswa?\nNilai juga hilang di spreadsheet. Unduh Template dulu bila ingin punya salinan.\n\nKetik RESET untuk melanjutkan.`);
  if(String(jawab||'').trim().toUpperCase()!=='RESET')return;
  D.siswa.forEach((_,i)=>ks.forEach(c=>{const n=nil(c.m,i);
    if(c.f==='u'){n.u='';n.t=[]}else n[c.f]=[]}));
  save();draw();await simpan();
  toast(dirty?'⚠️ Nilai dikosongkan di layar, tetapi BELUM tersimpan. Tekan Simpan Data.':`✓ Nilai ${JUDUL[j]} sudah direset dan tersimpan`)}

const isi=c=>{let v=c.value;if(v&&typeof v==='object')v=v.result!=null?v.result:v.richText?v.richText.map(t=>t.text).join(''):'';return v==null?'':String(v).trim()};

async function impor(j,file){
  try{await muatExcel()}catch(e){alert('Pustaka Excel gagal dimuat. Sambungkan internet lalu coba lagi.');return}
  const kelas=KELAS,wb=new ExcelJS.Workbook();
  try{await wb.xlsx.load(await file.arrayBuffer())}catch(e){alert('File tidak bisa dibaca. Gunakan file .xlsx dari tombol Unduh Template.');return}
  const ws=wb.getWorksheet('NILAI'),meta=k=>isi(ws.getCell(1,k));
  if(!ws||meta(1)!==TIPE){alert('Ini bukan template nilai dari aplikasi ini.');return}
  if(meta(2)!==j){alert(`File ini template ${JUDUL[meta(2)]||meta(2)}, bukan ${JUDUL[j]}.`);return}
  if(meta(4)!==String(D.sek.Kelas)||kelas!==KELAS){alert(`File ini untuk kelas ${meta(4)}, sedangkan yang dibuka kelas ${D.sek.Kelas}.`);return}
  if(perMapel(j)){const m=D.mapel.findIndex(M=>M.nama===meta(3));if(m<0){alert('Mapel "'+meta(3)+'" tidak ada.');return}if(!boleh(m)){alert('Mapel ini diisi oleh guru lain.');return}mp=m}
  /* kolom dikenali dari judulnya */
  const semua=j==='UH'?Array.from({length:10},(_,k)=>({h:'UH '+(k+1),m:mp,f:'f',k})):kolom(j),peta=[];
  ws.getRow(3).eachCell((c,n)=>{if(n>3){const x=semua.find(y=>y.h===String(isi(c)).replace(/^Tugas (\d)$/,'LM$1'));if(x)peta.push([n,x])}});
  const ubah=[],salah=[],asing=[],kena=new Set();
  ws.eachRow((row,r)=>{if(r<4)return;const nisn=erNis(isi(row.getCell(2))),nama=erNama(isi(row.getCell(3)));if(!nisn&&!nama)return;
    let i=nisn?D.siswa.findIndex(s=>erNis(s[1])===nisn):-1;if(i<0){const sm=D.siswa.map((s,k)=>erNama(s[0])===nama?k:-1).filter(k=>k>=0);if(sm.length===1)i=sm[0]}
    if(i<0){asing.push(isi(row.getCell(3))||nisn);return}
    peta.forEach(([n,c])=>{const t=isi(row.getCell(n)).replace(',','.');if(t==='')return;const v=Number(t);
      if(isNaN(v)||v<0||v>100){salah.push(`${D.siswa[i][0]} · ${c.h}: "${t}"`);return}
      if(String(baca(c,i)??'')!==String(v)){ubah.push([c,i,String(v)]);kena.add(i)}})});
  const catatan=(salah.length?`\n\nDilewati, bukan angka 0-100:\n${salah.slice(0,8).join('\n')}${salah.length>8?'\n…':''}`:'')+(asing.length?`\n\nSiswa tidak ditemukan:\n${asing.slice(0,8).join('\n')}`:'');
  if(!ubah.length){alert('Tidak ada nilai baru atau berubah di file ini.'+catatan);return}
  if(!confirm(`Masukkan ${ubah.length} nilai untuk ${kena.size} siswa (${JUDUL[j]}${perMapel(j)?' · '+D.mapel[mp].nama:''})?\nNilai lama pada kotak yang sama akan diganti.${catatan}`))return;
  ubah.forEach(([c,i,v])=>tulis(c,i,v));save();draw();toast(`✓ ${ubah.length} nilai masuk. Tekan Simpan Data.`)}

const kartu=j=>`<div class="card bar"><b>Impor nilai ${JUDUL[j]}</b><button data-tpl="${j}">⬇ Unduh Template</button><label class="b" style="cursor:pointer;padding:8px 14px;border:1px solid #94a3b8;border-radius:10px">📥 Impor Nilai<input type="file" data-imp="${j}" accept=".xlsx" hidden></label><button data-rst="${j}" style="color:#b91c1c;border-color:#b91c1c">🗑 Reset Nilai</button><small>${perMapel(j)?'Untuk mapel yang sedang dipilih.':'Semua mapel dalam satu file.'}</small></div>`;
for(const j of Object.keys(JUDUL)){const asli=V[j];V[j]=function(){return kartu(j)+asli.apply(this,arguments)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tpl]');if(b)template(b.dataset.tpl);const x=e.target.closest('[data-rst]');if(x)reset(x.dataset.rst)});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.imp){const f=t.files[0],j=t.dataset.imp;t.value='';if(f)impor(j,f)}});
})();

/* Admin: pemantauan, cek data, impor jadwal & guru bentrok */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='pd'),0,['pantau','Pantau & Cek Data','🚦'],['imjad','Impor Jadwal & Bentrok','⏱️']);
const H=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],kartu=h=>`<div class="card" style="overflow-x:auto">${h}</div>`,ul=a=>a.length?'<ul>'+a.map(x=>'<li>'+esc(x)).join('')+'</ul>':'<p>✅ Tidak ada masalah.</p>';
PG.pantau=async()=>{
  $('#m').innerHTML=head('Pantau & Cek Data','Periksa sebelum rapor dicetak.')+'<div id="ph">Memeriksa…</div>';
  try{const s=await call('f_status',{}),r=await call('a_ringkas',{}),p=await call('a_baca',{tab:'PD'});
    const pantau=s.kelas.map(k=>{const n=(r.kelas.find(x=>x.kelas===k.kelas)||{}).siswa||1,parah=!k.ada||k.kurang.some(m=>m.siswa.length*2>=n);
      return kartu(`<h3>${!k.ada||parah?'🔴':k.kurang.length?'🟡':'🟢'} ${esc(k.kelas)}</h3>`+(!k.ada?'<p>Belum ada nilai.</p>':k.kurang.map(m=>`<details><summary>${m.siswa.length*2>=n?'🔴':'🟡'} ${esc(m.mapel)}: ${m.siswa.length} siswa belum lengkap</summary>${ul(m.siswa)}</details>`).join('')||'<p>Lengkap.</p>'))}).join('');
    const nama={},nisn={},cek=[];
    p.rows.forEach(({v})=>{const n=v[1].toLowerCase().trim();(nama[n]=nama[n]||[]).push(v[42]||'tanpa rombel');
      if(!v[4])cek.push(`NISN kosong: ${v[1]} (${v[42]})`);else(nisn[v[4]]=nisn[v[4]]||[]).push(v[1]);if(!v[42])cek.push('Belum punya rombel: '+v[1])});
    Object.entries(nama).forEach(([n,k])=>{if(k.length>1)cek.push(`Nama ganda: ${n} (${k.join(', ')})`)});
    Object.values(nisn).forEach(a=>{if(a.length>1)cek.push('NISN ganda: '+a.join(', '))});
    r.kelas.forEach(k=>{if(!k.wali)cek.push('Rombel tanpa wali kelas: '+k.kelas)});
    $('#ph').innerHTML=kartu('<h3>Kelengkapan data</h3>'+ul(cek))+pantau}
  catch(e){$('#ph').textContent='⚠️ '+e.message}};
/* Guru ditulis di sel setelah garis miring: "PJOK / Pak Budi" */
function bentrok(j){
  const a=[],h=[];
  for(const [kelas,rows] of Object.entries(j))for(const r of rows){const t=String(r[0]).match(/(\d{1,2})[.:](\d\d)\s*[-–]\s*(\d{1,2})[.:](\d\d)/);if(!t)continue;
    for(let d=1;d<=6;d++){const g=String(r[d]||'').split('/')[1];if(g&&g.trim())a.push({kelas,d,g:g.trim(),a:+t[1]*60+ +t[2],b:+t[3]*60+ +t[4],w:r[0]})}}
  a.forEach((x,i)=>a.slice(i+1).forEach(y=>{if(x.kelas!==y.kelas&&x.d===y.d&&x.g.toLowerCase()===y.g.toLowerCase()&&x.a<y.b&&y.a<x.b)h.push(`${x.g}, ${H[x.d-1]}: ${x.kelas} (${x.w}) dan ${y.kelas} (${y.w})`)}));
  return h}
const pustaka=()=>window.XLSX?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';s.onload=ok;s.onerror=()=>no(new Error('Pustaka Excel gagal dimuat.'));document.head.appendChild(s)});
PG.imjad=async()=>{
  $('#m').innerHTML=head('Impor Jadwal & Bentrok','Tulis guru setelah garis miring, contoh: PJOK / Pak Budi')+kartu('<p><button id="it">Unduh format Excel</button> <input type="file" id="if" accept=".xlsx,.xls"></p><div id="ih">Memuat…</div>');
  try{const daftar=(await call('a_ringkas',{})).kelas.map(k=>k.kelas),lama={};
    for(const k of daftar)lama[k]=(await call('j_muat',{kelas:k})).baris;
    $('#ih').innerHTML='<h3>Guru bentrok pada jadwal tersimpan</h3>'+ul(bentrok(lama));
    $('#it').onclick=async()=>{await pustaka();const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([['Kelas','Waktu',...H],...daftar.map(k=>[k,'07.00-07.35'])]),'Jadwal');XLSX.writeFile(wb,'format-jadwal.xlsx')};
    $('#if').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
      try{await pustaka();const wb=XLSX.read(await f.arrayBuffer()),v=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:'',raw:false});
        if(String(v[0]&&v[0][0]).trim()!=='Kelas'||String(v[0][1]).trim()!=='Waktu')throw new Error('Kolom harus: Kelas, Waktu, Senin … Sabtu. Pakai format yang diunduh.');
        const baru={},asing=new Set();
        v.slice(1).forEach(r=>{const n=String(r[0]).trim(),k=daftar.find(x=>x.toLowerCase()===n.toLowerCase()),isi=Array.from({length:7},(_,i)=>String(r[i+1]??'').trim());
          if(!n||!isi.slice(1).some(Boolean))return;if(k)(baru[k]=baru[k]||[]).push(isi);else asing.add(n)});
        const ks=Object.keys(baru);
        $('#ih').innerHTML=`<h3>Akan diganti: ${esc(ks.join(', ')||'tidak ada')}</h3>`+(asing.size?'<p>⚠️ Kelas tidak dikenal, dilewati: '+esc([...asing].join(', '))+'</p>':'')+'<h3>Guru bentrok</h3>'+ul(bentrok({...lama,...baru}))+(ks.length?'<button class="pr" id="is">Simpan jadwal</button>':'');
        if(ks.length)$('#is').onclick=async ev=>{if(!confirm('Ganti jadwal '+ks.length+' kelas?'))return;ev.target.disabled=true;
          try{for(const k of ks){await call('j_simpan',{kelas:k,baris:baru[k]});lama[k]=baru[k]}toast('✓ Jadwal tersimpan')}catch(x){toast(x.message,1);ev.target.disabled=false}}}
      catch(x){$('#ih').textContent='⚠️ '+x.message}}}
  catch(e){$('#ih').textContent='⚠️ '+e.message}};
if(U&&$('#nv').children.length)nav();
})();

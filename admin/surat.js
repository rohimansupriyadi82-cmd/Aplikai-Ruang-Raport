/* Nomor induk, surat pindah, dan surat keterangan diterima */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='pd')+1,0,['induk','Nomor Induk','🔢']);
NAV.splice(NAV.findIndex(n=>n[0]==='cetak')+1,0,['surat','Surat Mutasi','✉️']);
const kartu=h=>`<div class="card" style="overflow-x:auto">${h}</div>`;
PG.induk=()=>{
  $('#m').innerHTML=head('Nomor Induk Siswa','Hanya siswa yang belum punya nomor yang diisi.')+kartu('<p>Nomor awal (kosongkan = lanjutan otomatis) <input id="im" inputmode="numeric"> <button id="ic">Periksa</button></p><div id="ih"></div>');
  const jalan=async terapkan=>{try{
    const r=await call('a_induk',{mulai:$('#im').value,terapkan});
    if(terapkan){R=null;toast('✓ Nomor induk tersimpan')}
    $('#ih').innerHTML=`<p>Nomor terbesar sebelumnya: <b>${r.terakhir||'-'}</b>. ${terapkan?'Tersimpan':'Akan dibuat'}: <b>${r.daftar.length}</b></p><table><tr><th>Kelas<th>Nama<th>Nomor induk</tr>${r.daftar.map(d=>`<tr><td>${esc(d.kelas)}<td>${esc(d.nama)}<td>${esc(d.no)}`).join('')}</table>`+(!terapkan&&r.daftar.length?'<p><button class="pr" id="is">Simpan nomor induk</button></p>':'');
    if($('#is'))$('#is').onclick=()=>{if(confirm('Simpan nomor induk ke spreadsheet?'))jalan(true)}}
    catch(e){toast(e.message,1)}};
  $('#ic').onclick=()=>jalan(false)};
const F={sekolah:['Alamat sekolah','Kepala Sekolah','NIP Kepala Sekolah'],
 pindah:['Nomor surat','Nama murid','NISN','Nomor induk','Tempat, tanggal lahir','Jenis kelamin','Kelas','Nama orang tua/wali','Alamat','Sekolah tujuan','Alasan pindah','Tanggal pindah'],
 terima:['Nomor surat','Nama murid','NISN','Tempat, tanggal lahir','Jenis kelamin','Diterima di kelas','Nama orang tua/wali','Alamat','Sekolah asal','Nomor surat pindah','Mulai tanggal']};
function surat(j,d,s){
  const e=k=>esc(d[k]||'..............................'),baris=a=>'<table>'+a.map(k=>`<tr><td style="width:55mm">${k}<td style="width:5mm">:<td>${e(k)}`).join('')+'</table>';
  const badan=j==='pindah'
   ?`<p>Yang bertanda tangan di bawah ini, Kepala SDN Muara Bakti 01, menerangkan bahwa:</p>${baris(F.pindah.slice(1,9))}<p>Berdasarkan permohonan orang tua/wali, murid tersebut mengajukan pindah ke <b>${e('Sekolah tujuan')}</b> terhitung mulai ${e('Tanggal pindah')} dengan alasan ${e('Alasan pindah')}.</p><p>Sesuai Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 3 Tahun 2025 tentang Sistem Penerimaan Murid Baru, perpindahan murid dilaksanakan atas persetujuan kepala satuan pendidikan asal dan tujuan. Dengan ini kami menyetujui perpindahan tersebut.</p>`
   :`<p>Yang bertanda tangan di bawah ini, Kepala SDN Muara Bakti 01, menerangkan bahwa:</p>${baris(F.terima.slice(1,8))}<p>Murid tersebut, pindahan dari <b>${e('Sekolah asal')}</b> (surat keterangan pindah nomor ${e('Nomor surat pindah')}), <b>diterima</b> di sekolah kami pada kelas ${e('Diterima di kelas')} terhitung mulai ${e('Mulai tanggal')}.</p><p>Penerimaan ini dilakukan sesuai Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 3 Tahun 2025, dengan daya tampung yang masih tersedia. Data murid akan dimutakhirkan pada Dapodik paling lambat 14 hari kerja setelah diterima.</p>`;
  return `<div style="text-align:center;border-bottom:4px double #000;padding-bottom:6px"><div>PEMERINTAH KABUPATEN BEKASI<br>DINAS PENDIDIKAN</div><b style="font-size:17pt">SDN MUARA BAKTI 01</b><div style="font-size:10pt">NPSN 20218290 • ${esc(s['Alamat sekolah']||'')}</div></div><p style="text-align:center"><b><u>SURAT KETERANGAN ${j==='pindah'?'PINDAH SEKOLAH':'DITERIMA DI SEKOLAH'}</u></b><br>Nomor: ${e('Nomor surat')}</p>${badan}<p>Demikian surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.</p><div style="margin-left:60%;margin-top:24px">Bekasi, ${new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}<br>Kepala Sekolah<br><br><br><br><b><u>${esc(s['Kepala Sekolah']||'..............................')}</u></b><br>NIP. ${esc(s['NIP Kepala Sekolah']||'')}</div>`}
const isian=(a,p)=>a.map(k=>`<label style="display:block">${k}<input data-${p}="${k}" style="width:100%"></label>`).join('');
PG.surat=async()=>{
  $('#m').innerHTML=head('Surat Mutasi','Isi, periksa, sunting bila perlu, lalu cetak.')+kartu(`<p><select id="sj"><option value="pindah">Surat keterangan pindah</option><option value="terima">Surat keterangan diterima</option></select> <select id="ss"><option value="">Isi manual</option></select></p><p>Format nomor <input id="np" style="width:320px"> Mulai urut <input id="nm" inputmode="numeric" style="width:80px" placeholder="otomatis"> <button id="nb">Ambil nomor otomatis</button></p><div id="sf"></div><h4>Data sekolah</h4>${isian(F.sekolah,'s')}<p><button id="sb">Buat pratinjau</button> <button class="pr" id="sc">Cetak F4</button></p>`)+'<div class="card"><div id="sp" contenteditable="true" style="background:#fff;color:#000;font:12pt/1.5 \'Times New Roman\',serif;padding:20px"></div></div>';
  let s={};try{s=JSON.parse(localStorage.getItem('sekolahSurat'))||{}}catch(_){}
  document.querySelectorAll('[data-s]').forEach(i=>i.value=s[i.dataset.s]||'');
  const form=()=>{$('#sf').innerHTML=isian(F[$('#sj').value],'d');$('#sp').innerHTML='';$('#ss').value=''};form();$('#sj').onchange=form;
  const BAKU='400.3.12.1/{urut}/SDN-MB01/{romawi}/{tahun}';
  $('#np').value=s.pola&&!s.pola.includes('400.3.5.09')?s.pola:BAKU;
  $('#nb').onclick=async()=>{try{
    const r=await call('a_nomor',{jenis:$('#sj').value,nama:$('[data-d="Nama murid"]').value,pola:$('#np').value,mulai:$('#nm').value});
    $('[data-d="Nomor surat"]').value=r.nomor;buat();toast(r.lama?'Surat ini sudah punya nomor.':'✓ Nomor dicatat di Register Surat')}catch(e){toast(e.message,1)}};
  const buat=()=>{const d={},sk={};document.querySelectorAll('[data-d]').forEach(i=>d[i.dataset.d]=i.value);document.querySelectorAll('[data-s]').forEach(i=>sk[i.dataset.s]=i.value);sk.pola=$('#np').value;try{localStorage.setItem('sekolahSurat',JSON.stringify(sk))}catch(_){}$('#sp').innerHTML=surat($('#sj').value,d,sk)};
  $('#sb').onclick=buat;
  $('#sc').onclick=()=>{if(!$('#sp').innerHTML)buat();const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';f.onload=()=>{f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=`<meta charset="utf-8"><style>@page{size:215mm 330mm;margin:18mm 20mm}body{font:12pt/1.5 'Times New Roman',serif}td{vertical-align:top}</style>${$('#sp').innerHTML}`;document.body.appendChild(f)};
  try{const rows=(await call('a_baca',{tab:'PD'})).rows;
    $('#ss').insertAdjacentHTML('beforeend',rows.map((r,i)=>`<option value="${i}">${esc(r.v[42])} - ${esc(r.v[1])}</option>`).join(''));
    $('#ss').onchange=e=>{const r=rows[e.target.value];if(!r)return;const v=r.v,isi={'Nama murid':v[1],'Nomor induk':v[2],NISN:v[4],'Jenis kelamin':v[3]==='L'?'Laki-laki':v[3]==='P'?'Perempuan':v[3],'Tempat, tanggal lahir':[v[5],v[6]].filter(Boolean).join(', '),Kelas:v[42],'Diterima di kelas':v[42],'Nama orang tua/wali':v[24]||v[30],Alamat:v[9]};
      document.querySelectorAll('[data-d]').forEach(i=>{if(i.dataset.d in isi)i.value=isi[i.dataset.d]||''})}}
  catch(x){toast(x.message,1)}};
})();

/* Menu panel admin: Jadwal Pelajaran */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='pd'),0,['jadwal','Jadwal Pelajaran','🗓️']);
const H=['Waktu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const x=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const kosong=()=>Array(7).fill('');
let kelas='',data=[],ubah=false,logo='',op=12;
const gambar=()=>{$('#jt').innerHTML='<tr>'+H.map(h=>'<th>'+h).join('')+'</tr>'+data.map((r,i)=>'<tr>'+H.map((h,j)=>`<td><input data-i="${i}" data-j="${j}" value="${x(r[j])}" style="width:100%;min-width:90px">`).join('')+'</tr>').join('')};
function lihat(){const i=$('#li');if(!i)return;i.style.display=logo?'':'none';if(logo)i.src=logo;i.style.opacity=op/100;$('#lo').value=op;$('#lv').textContent=op+'%'}
/* perkecil agar muat di satu sel spreadsheet; PNG menjaga latar transparan */
async function kecilkan(f){const g=await createImageBitmap(f);for(let s=500;s>=100;s-=50){const k=Math.min(1,s/Math.max(g.width,g.height)),c=document.createElement('canvas');c.width=Math.round(g.width*k);c.height=Math.round(g.height*k);c.getContext('2d').drawImage(g,0,0,c.width,c.height);const d=c.toDataURL('image/png');if(d.length<45000)return d}throw 0}
async function muat(k){
  try{const r=await call('j_muat',{kelas:k});kelas=r.kelas;ubah=false;logo=r.logo||'';op=r.op||12;lihat();
    data=r.baris.length?r.baris:Array.from({length:8},kosong);gambar()}
  catch(e){toast(e.message,1)}}
/* Desain cetak jadwal, F4 mendatar (330 x 215 mm) */
function desainJadwal(kelas,data,wali,logo,op){
  const wm=/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(logo||'')?`<img class="wm" src="${logo}" style="opacity:${(+op||12)/100}">`:'';
  const e=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const hari=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],warna=[['#e5484d','#fde8e8'],['#e8890c','#fff0db'],['#b59500','#fff8cc'],['#2f9e58','#e2f6e8'],['#2b7fd4','#e3f0fd'],['#8a55c9','#f0e8fb']];
  const ikon=[[/istirahat/i,'🍱'],[/upacara/i,'🚩'],[/matematika|mtk/i,'➗'],[/indonesia/i,'📚'],[/inggris/i,'🔤'],[/sunda|daerah/i,'🎎'],[/ipas|ipa\b/i,'🔬'],[/pancasila|ppkn/i,'🦅'],[/agama|pai/i,'🕌'],[/pjok|olahraga|senam/i,'⚽'],[/seni/i,'🎨'],[/pramuka/i,'⛺']];
  const ik=t=>(ikon.find(i=>i[0].test(t))||[0,'✏️'])[1];
  const isi=data.filter(r=>r.some(Boolean)),t=Math.min(14,Math.floor(112/Math.max(isi.length,1)));
  const baris=isi.map(r=>{const c=r.slice(1,7),sama=c[0]&&c.every(v=>v===c[0]);
    return `<tr style="height:${t}mm"><th class="w">${e(r[0])}</th>`+(sama?`<td colspan="6" class="ist">${ik(c[0])} ${e(c[0]).toUpperCase()} ${ik(c[0])}</td>`:c.map((v,i)=>`<td style="background:${warna[i][1]};border-color:${warna[i][0]}">${v?`<i>${ik(v)}</i>${e(v)}`:''}</td>`).join(''))+'</tr>'}).join('');
  return `<!doctype html><meta charset="utf-8"><title>Jadwal ${e(kelas)}</title><style>
@page{size:330mm 215mm;margin:8mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;width:314mm;font-family:Poppins,"Segoe UI",Arial,sans-serif;color:#173b36}
header{background:linear-gradient(100deg,#0c7d6e,#014f49);color:#fff;border-radius:7mm;border-bottom:2.5mm solid #f2b92f;padding:4mm 8mm;display:flex;justify-content:space-between;align-items:center}
h1{margin:0;font-size:25pt;letter-spacing:1px}header p{margin:0;font-size:11pt}.k{background:#f2b92f;color:#014f49;font-weight:800;font-size:20pt;border-radius:5mm;padding:2mm 8mm}
table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:1.5mm;margin-top:2mm}
th{color:#fff;border-radius:3mm;font-size:13pt;padding:2mm}.w{background:#014f49;font-size:10pt}
td{border:.5mm solid;border-radius:3mm;text-align:center;font-weight:600;font-size:10pt;line-height:1.15;padding:.5mm}td i{font-style:normal;margin-right:1.5mm;font-size:13pt}
.ist{background:repeating-linear-gradient(45deg,#fff3c4 0 4mm,#ffe69a 4mm 8mm);border-color:#f2b92f;font-size:13pt;letter-spacing:3px}
footer{display:flex;justify-content:space-between;text-align:center;font-size:10pt;margin-top:3mm;padding:0 14mm}footer div{width:70mm}footer b{display:block;margin-top:13mm;text-decoration:underline}
.wm{position:fixed;left:50%;top:55%;transform:translate(-50%,-50%);max-height:135mm;max-width:190mm;height:135mm;object-fit:contain;pointer-events:none;z-index:9}
.m{align-self:center;width:auto;color:#0c7d6e;font-weight:700;font-style:italic}</style>
${wm}<header><div><h1>🌟 JADWAL PELAJARAN 🌟</h1><p>SDN MUARA BAKTI 01 • Kabupaten Bekasi</p></div><div class="k">${e(kelas).toUpperCase()}</div></header>
<table><colgroup><col style="width:30mm"></colgroup><tr><th class="w">⏰ Waktu</th>${hari.map((h,i)=>`<th style="background:${warna[i][0]}">${h}</th>`).join('')}</tr>${baris}</table>
<footer><div>Mengetahui,<br>Kepala Sekolah<b>(.................................)</b></div><div class="m">Rajin belajar, raih cita-cita! 🚀</div><div><br>Wali Kelas<b>${e(wali&&wali.nama||'(.................................)')}</b>${wali&&/^\d{18}$/.test(wali.nip)?'NIP. '+wali.nip:''}</div></footer>`;
}
function cetakJadwal(html){
  const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';
  f.onload=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=html;document.body.appendChild(f)}
function cetak(){cetakJadwal(desainJadwal(kelas,data,null,logo,op))}
PG.jadwal=async()=>{
  $('#m').innerHTML=head('Jadwal Pelajaran','Isi per kelas, lalu simpan.')+`<div class="card"><p><select id="jk"></select> <button id="jb">+ Baris</button> <button id="jc">Isi contoh</button> <button id="jp">Cetak F4</button> <button class="pr" id="js">Simpan</button></p><div style="overflow-x:auto"><table id="jt"></table></div></div><div class="card"><h3>Logo watermark</h3><p><input type="file" id="lf" accept="image/*"> Ketebalan <input type="range" id="lo" min="3" max="40"> <b id="lv"></b></p><img id="li" alt="Pratinjau logo" style="max-height:160px"><p><button class="pr" id="ls">Simpan logo</button> <button id="lh">Hapus logo</button></p></div>`;
  $('#lo').oninput=e=>{op=+e.target.value;lihat()};
  $('#lf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{logo=await kecilkan(f);lihat()}catch(_){toast('Gambar tidak bisa dibaca.',1)}};
  const simpanLogo=async()=>{try{await call('j_logo',{logo,op});toast('✓ Logo tersimpan')}catch(e){toast(e.message,1)}};
  $('#ls').onclick=simpanLogo;$('#lh').onclick=()=>{if(confirm('Hapus logo watermark?')){logo='';lihat();simpanLogo()}};
  $('#jt').oninput=e=>{const d=e.target.dataset;data[d.i][d.j]=e.target.value;ubah=true};
  $('#jb').onclick=()=>{data.push(kosong());ubah=true;gambar()};
  $('#jc').onclick=()=>{if(data.some(r=>r.some(Boolean))&&!confirm('Ganti isian dengan contoh?'))return;
    data=[['07.00-07.35','Upacara','Matematika','PJOK','B. Indonesia','Senam','Pramuka'],['07.35-08.10','Matematika','Matematika','PJOK','B. Indonesia','Pend. Agama','Seni Budaya'],['08.10-08.45','B. Indonesia','IPAS','Pancasila','Matematika','Pend. Agama','Seni Budaya'],['08.45-09.15',...Array(6).fill('Istirahat')]];ubah=true;gambar()};
  $('#jp').onclick=cetak;
  $('#js').onclick=async()=>{try{await call('j_simpan',{kelas,baris:data.filter(r=>r.some(Boolean))});ubah=false;toast('✓ Jadwal tersimpan')}catch(e){toast(e.message,1)}};
  $('#jk').onchange=e=>{if(ubah&&!confirm('Perubahan belum disimpan. Pindah kelas?')){e.target.value=kelas;return}muat(e.target.value)};
  try{const r=await call('a_ringkas',{});$('#jk').innerHTML=r.kelas.map(k=>`<option>${x(k.kelas)}</option>`).join('');await muat($('#jk').value)}catch(e){toast(e.message,1)}};
if(U&&$('#nv').children.length)nav();
})();

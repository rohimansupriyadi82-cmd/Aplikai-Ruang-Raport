/* Jadwal pelajaran untuk aplikasi guru. Muat SEBELUM aplikasi.js */
(()=>{
/* Desain cetak jadwal, F4 mendatar (330 x 215 mm) */
function desainJadwal(kelas,data,wali,logo,op){
  const wm=/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(logo||'')?`<img class="wm" src="${logo}" style="opacity:${(+op||12)/100}">`:'';
  const e=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const hari=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'],hw=['#ff5d73','#ff9f1c','#e9b400','#2ec27e','#2f9bff','#9b6bff'],hi=['🦁','🐼','🐰','🐯','🐨','🦊'];
  const ikon=[[/istirahat/i,'🍱'],[/upacara/i,'🚩','#ffe3e3'],[/matematika|mtk/i,'🧮','#dcecff'],[/inggris/i,'🔤','#fde2f3'],[/indonesia/i,'📚','#ffe9d6'],[/sunda|daerah/i,'🎎','#f3e4ff'],[/ipas|ipa\b/i,'🔬','#dbf7e6'],[/pancasila|ppkn/i,'🦅','#fff3bf'],[/agama|pai/i,'🕌','#d9f5f2'],[/pjok|olahraga|senam/i,'⚽','#e6f7c8'],[/seni/i,'🎨','#ffdfe8'],[/pramuka/i,'⛺','#f1e6d6'],[/koding|informatika|komputer|\bka\b/i,'💻','#e2e6ff']];
  const cari=t=>ikon.find(i=>i[0].test(t))||[0,'✏️','#eef2f7'];
  const S=typeof D!='undefined'&&D.sek||{},sm=/1|ganjil/i.test(S['Semester'])&&!/genap/i.test(S['Semester'])?'1':'2',tp=S['Tahun Pelajaran']||'2026/2027';
  const isi=data.filter(r=>r.some(Boolean)),n=Math.max(isi.length,1),t=Math.min(14,Math.floor((108-1.6*n)/n*10)/10);
  const baris=isi.map(r=>{const c=r.slice(1,7),sama=c[0]&&c.every(v=>v===c[0]);
    return `<tr style="height:${t}mm"><th class="w">${e(r[0])}</th>`+(sama?`<td colspan="6" class="ist">${cari(c[0])[1]} ✨ ${e(c[0]).toUpperCase()} ✨ ${cari(c[0])[1]}</td>`:c.map((v,i)=>v?`<td style="background:${cari(v)[2]};border-bottom-color:${hw[i]}"><div><i>${cari(v)[1]}</i><span>${e(v)}</span></div></td>`:'<td class="ksg">⭐</td>').join(''))+'</tr>'}).join('');
  return `<!doctype html><meta charset="utf-8"><title>Jadwal ${e(kelas)}</title><style>
@page{size:330mm 215mm;margin:7mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;width:316mm;font-family:Poppins,"Segoe UI",Arial,sans-serif;color:#22304a;background:radial-gradient(#cfe8ff 1mm,transparent 1.2mm) 0 0/8mm 8mm,#f7fcff}
.bdr{height:5mm;background:conic-gradient(from 150deg at 50% 100%,#0000,#0000) ,repeating-linear-gradient(90deg,#ff5d73 0 8mm,#ff9f1c 8mm 16mm,#ffd23f 16mm 24mm,#2ec27e 24mm 32mm,#2f9bff 32mm 40mm,#9b6bff 40mm 48mm);-webkit-mask:radial-gradient(4mm at 50% 0,#000 98%,#0000) 0 0/8mm 100%}
header{background:linear-gradient(100deg,#6a5cff,#c65bd9 50%,#ff7a59);color:#fff;border-radius:8mm;border:1.2mm solid #fff;box-shadow:0 1.5mm 0 #ffd23f;padding:2.5mm 7mm;display:flex;justify-content:space-between;align-items:center}
h1{margin:0;font-size:25pt;letter-spacing:2px;text-shadow:0 1mm 0 #0004}header p{margin:0;font-size:11pt}.e{font-size:30pt}
.k{background:#fff;color:#6a5cff;font-weight:800;font-size:19pt;border-radius:10mm;padding:2mm 8mm;border:1mm dashed #ffb703}
table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:1.6mm;margin-top:1mm}
th{color:#fff;border-radius:5mm;font-size:13pt;padding:1.5mm}th em{display:block;font-style:normal;font-size:17pt;line-height:1.1}
.w{background:linear-gradient(135deg,#17a398,#0c6b8a);font-size:10pt}
td{border-radius:4mm;border-bottom:1.5mm solid;text-align:center;font-weight:700;font-size:9.5pt;line-height:1.1;padding:.3mm 1mm;overflow:hidden}
td div{display:flex;align-items:center;justify-content:center;gap:1.5mm}td i{font-style:normal;font-size:16pt}
.ksg{background:#fff9;border-bottom-color:#dde6f0;opacity:.6}
.ist{background:repeating-linear-gradient(45deg,#fff3c4 0 5mm,#ffe58a 5mm 10mm);border-bottom-color:#ffb703;font-size:14pt;letter-spacing:4px;color:#9a5b00}
footer{display:flex;justify-content:space-between;text-align:center;font-size:10pt;margin-top:1mm;padding:0 14mm}footer div{width:70mm}footer b{display:block;margin-top:10mm;text-decoration:underline}
.wm{position:fixed;left:50%;top:55%;transform:translate(-50%,-50%);max-height:135mm;max-width:190mm;height:135mm;object-fit:contain;pointer-events:none;z-index:9}
footer .m{align-self:center;width:auto;background:#fff;border:1mm solid #ffd23f;border-radius:8mm;padding:2mm 7mm;color:#c2185b;font-weight:800}${n>7?`table{border-spacing:${n>10?.8:1.2}mm}td{border-bottom-width:.8mm;font-size:${n>10?8:9}pt;padding:0 1mm}td i{font-size:${n>10?9:12}pt;line-height:1}.w{font-size:9pt;padding:0}.ist{font-size:${n>10?9:11}pt}`:''}</style>
${wm}<div class="bdr"></div><header><span class="e">🎒</span><div style="text-align:center"><h1>JADWAL PELAJARAN</h1><p>SDN MUARA BAKTI 01 • Kabupaten Bekasi</p><p style="font-weight:700">📅 Semester ${sm} • Tahun Pelajaran ${e(tp)}</p></div><div class="k">🏫 ${e(kelas).toUpperCase()}</div></header>
<table><colgroup><col style="width:30mm"></colgroup><tr><th class="w">⏰ Waktu</th>${hari.map((h,i)=>`<th style="background:${hw[i]}"><em>${hi[i]}</em>${h}</th>`).join('')}</tr>${baris}</table>
<footer><div>Mengetahui,<br>Kepala Sekolah<b>(.................................)</b></div><div class="m">🌈 Rajin belajar, raih cita-cita! 🚀</div><div><br>Wali Kelas<b>${e(wali&&wali.nama||'(.................................)')}</b>${wali&&/^\d{18}$/.test(wali.nip)?'NIP. '+wali.nip:''}</div></footer>`;
}
/* Pilihan tema: hanya mengubah tampilan, bukan data jadwal */
const TEMA={
O:['Original','🌟','Rajin belajar, raih cita-cita! 🚀','.bdr{display:none}header{border:0;box-shadow:none;border-bottom:2.5mm solid}th em{display:none}footer .m{border:0;background:none}h1{text-shadow:none}body{background:#fff;color:#173b36}header{background:linear-gradient(100deg,#0c7d6e,#014f49);border-bottom-color:#f2b92f;border-radius:7mm}.k{background:#f2b92f;color:#014f49;border:0}.w{background:#014f49!important}footer .m{color:#0c7d6e}th:nth-child(2){background:#e5484d!important}td:nth-child(2):not(.ist){background:#fde8e8!important;border:.5mm solid #e5484d!important}th:nth-child(3){background:#e8890c!important}td:nth-child(3):not(.ist){background:#fff0db!important;border:.5mm solid #e8890c!important}th:nth-child(4){background:#b59500!important}td:nth-child(4):not(.ist){background:#fff8cc!important;border:.5mm solid #b59500!important}th:nth-child(5){background:#2f9e58!important}td:nth-child(5):not(.ist){background:#e2f6e8!important;border:.5mm solid #2f9e58!important}th:nth-child(6){background:#2b7fd4!important}td:nth-child(6):not(.ist){background:#e3f0fd!important;border:.5mm solid #2b7fd4!important}th:nth-child(7){background:#8a55c9!important}td:nth-child(7):not(.ist){background:#f0e8fb!important;border:.5mm solid #8a55c9!important}'],
T:['Taman Alam','🌻','🌻 Tumbuh, belajar, dan bahagia 🌻','.bdr{display:none}header{border:0;box-shadow:none;border-bottom:2.5mm solid}th em{display:none}footer .m{border:0;background:none}h1{text-shadow:none}body{background:linear-gradient(#dff3ff 0,#f4fbe9 45%,#d9f0c4)}header{background:linear-gradient(100deg,#4c8c2b,#7cb342);border-bottom-color:#8d5a2b;border-radius:14mm}.k{background:#ffe066;color:#33691e;border:0}.w{background:#8d5a2b!important}th{border-radius:7mm 1mm 7mm 1mm}td:not(.ist){border-radius:6mm 1mm 6mm 1mm;background:#fffdf4!important}footer .m{color:#33691e}'],
L:['Laut Biru','🐠','🐠 Selami ilmu seluas samudra 🐬','.bdr{display:none}header{border:0;box-shadow:none;border-bottom:2.5mm solid}th em{display:none}footer .m{border:0;background:none}h1{text-shadow:none}body{background:linear-gradient(#e3f7ff,#a9def5)}header{background:linear-gradient(100deg,#023e8a,#0096c7);border-bottom-color:#48cae4;border-radius:4mm 14mm}.k{background:#ff9f68;color:#03254c;border:0}.w{background:#023e8a!important}th:not(.w){background:#0077b6!important}th{border-radius:8mm}td:not(.ist){border-radius:8mm;border:.6mm solid #48cae4!important;background:#fff!important}tr:nth-child(odd) td:not(.ist){background:#e6f8ff!important}.ist{background:#ffe8b0}footer .m{color:#023e8a}'],
P:['Pelangi Ceria','🎒','🌈 Rajin belajar, raih cita-cita! 🚀',''],
A:['Permen Pastel','🐰 🐻','🌸 Belajar itu menyenangkan 🌸','body{background:#fff0f5}.bdr{display:none}header{background:linear-gradient(100deg,#ffb3c9,#ffd6a5,#c7e9ff);color:#7a2e55;box-shadow:0 1.5mm 0 #ff8fb1;border-radius:14mm}h1{text-shadow:0 .8mm 0 #fff}th{border-radius:8mm 8mm 3mm 3mm;color:#5a2a48}th:not(.w){filter:saturate(.6) brightness(1.3)}.w{background:#ffc2d4}td{border-radius:7mm;border:.6mm dashed #ff9dbb;background:#fff!important}.ist{background:#ffe3ee!important;color:#b0306a}.k{color:#c2185b;border-color:#ff8fb1}'],
B:['Luar Angkasa','🚀 🪐','✨ Gapai cita setinggi bintang ✨','html{background:#1b1f5c}body{background:radial-gradient(#fff .4mm,transparent .6mm) 0 0/13mm 11mm,linear-gradient(#141a4a,#2b2170);color:#fff}.bdr{display:none}header{background:linear-gradient(100deg,#3a2fa0,#0e7fc0);box-shadow:0 0 6mm #66e0ff;border-color:#8ff}td{color:#22304a;box-shadow:0 0 2.5mm #8fe8ff}.w{background:#4b3bc4}.ksg{background:#ffffff22;opacity:1}footer .m{color:#2b2170}'],
C:['Elegan Hijau Emas','🦋 🌿','❝ Ilmu adalah cahaya ❞','body{background:#fbf7ee;color:#123b33}.bdr{height:2mm;background:#b8903c;-webkit-mask:none}header{background:#0f3d34;border-radius:3mm;border:.8mm solid #c9a24a;box-shadow:none;color:#f6e3ac}h1{font-family:Georgia,serif;letter-spacing:5px}th{background:#0f3d34!important;color:#f6e3ac;border-radius:1.5mm;border-bottom:1mm solid #c9a24a}td{background:#fff!important;border:.3mm solid #d8c48d;border-bottom:1.2mm solid #c9a24a;border-radius:1.5mm}.ist{background:#f3e8c8!important;color:#7a5a12}.k{background:#f6e3ac;color:#0f3d34;border:0}footer .m{color:#7a5a12;border-color:#c9a24a}']};
let tema='P';try{const t=localStorage.getItem('tema-jadwal');if(TEMA[t])tema=t}catch(_){}
function berTema(h){const[,ik,moto,css]=TEMA[tema];
  return h.replace('<span class="e">🎒</span>',()=>'<span class="e">'+ik+'</span>').replace('🌈 Rajin belajar, raih cita-cita! 🚀',()=>moto).replace('</style>',()=>css+'</style>')}
function cetakJadwal(html){
  const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';
  f.onload=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=html;document.body.appendChild(f)}
let url='',token='';const wali={},asli=window.fetch.bind(window);
window.fetch=async(a,o)=>{let q;try{q=JSON.parse(o.body)}catch(_){}
  if(q&&q.token){url=a;token=q.token}
  const r=await asli(a,o);
  if(q&&q.act==='muat')r.clone().json().then(d=>{if(d.ok)wali[d.kelas]=d.wali}).catch(()=>{});
  return r};
/* Menu sidebar "Jadwal Pelajaran" */
let simpanan={};
async function isiJadwal(){
  const k=document.getElementById('kls'),kelas=k&&k.value||'';
  let d=simpanan[kelas];
  if(!d){try{d=await(await asli(url,{method:'POST',body:JSON.stringify({act:'j_muat',token,kelas})})).json()}catch(_){d={msg:'Jadwal gagal dimuat. Periksa internet.'}}
    if(d.ok)simpanan[kelas]=d}
  const el=document.getElementById('jdw');if(!el)return;
  for(const id of ['xp','xx'])document.getElementById(id).style.display='none';
  if(!d.ok){el.textContent=d.msg||'Jadwal gagal dimuat.';return}
  if(!d.baris.length){el.textContent='Jadwal '+d.kelas+' belum diisi Admin.';return}
  const dasar=desainJadwal(d.kelas,d.baris,wali[d.kelas],d.logo,d.op);let html=berTema(dasar);const sk=Math.min(1,(el.clientWidth||1200)/1200);
  el.innerHTML=`<p><label>🎨 Tema <select>${Object.entries(TEMA).map(([k,v])=>`<option value="${k}" ${k===tema?'selected':''}>${v[0]}</option>`).join('')}</select></label> <button class="bb b2">🖨️ Cetak F4</button></p><div style="width:${1200*sk}px;height:${820*sk}px;overflow:hidden;background:#fff"><iframe title="Jadwal pelajaran" style="width:1200px;height:820px;border:0;transform:scale(${sk});transform-origin:0 0"></iframe></div>`;
  el.querySelector('iframe').srcdoc=html;el.querySelector('select').onchange=x=>{tema=x.target.value;try{localStorage.setItem('tema-jadwal',tema)}catch(_){}html=berTema(dasar);el.querySelector('iframe').srcdoc=html};el.querySelector('button').onclick=()=>cetakJadwal(html)}
document.addEventListener('DOMContentLoaded',()=>{
  V.Jadwal=()=>{setTimeout(isiJadwal);return '<section class="pn"><div id="jdw">Memuat jadwal…</div></section>'};
  (MENU.find(g=>g[0]==='UTAMA')||MENU[0]).push(['Jadwal','Jadwal Pelajaran','cal']);
  const awal=V.Beranda;
  V.Beranda=function(){setTimeout(hariIni);return '<section class="pn" id="jhi">Memuat jadwal hari ini…</section>'+awal.apply(this,arguments)};
  async function hariIni(){
    const k=document.getElementById('kls'),kelas=k&&k.value||'',h=new Date().getDay();
    let d=simpanan[kelas];
    if(!d&&token){try{d=await(await asli(url,{method:'POST',body:JSON.stringify({act:'j_muat',token,kelas})})).json();if(d.ok)simpanan[kelas]=d}catch(_){}}
    const el=document.getElementById('jhi');if(!el)return;
    const r=d&&d.ok&&h?d.baris.filter(x=>x[h]):[];
    el.innerHTML='<b>🗓️ Jadwal hari ini</b><br>';
    el.append(r.length?r.map(x=>x[0]+' '+x[h]).join('  •  '):d&&d.ok?'Tidak ada jadwal.':'Jadwal belum dapat dimuat.')}
  /* ambil ulang dari server setiap menu dipilih */
  document.addEventListener('click',e=>{if(e.target.closest('[data-t="Jadwal"]'))simpanan={}},true);
});
})();

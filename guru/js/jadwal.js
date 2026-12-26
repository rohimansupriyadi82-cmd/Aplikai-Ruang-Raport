/* Jadwal pelajaran untuk aplikasi guru. Muat SEBELUM aplikasi.js */
(()=>{
/* Desain cetak jadwal, F4 mendatar (330 x 215 mm) */
function desainJadwal(kelas,data,wali){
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
.m{align-self:center;width:auto;color:#0c7d6e;font-weight:700;font-style:italic}</style>
<header><div><h1>🌟 JADWAL PELAJARAN 🌟</h1><p>SDN MUARA BAKTI 01 • Kabupaten Bekasi</p></div><div class="k">${e(kelas).toUpperCase()}</div></header>
<table><colgroup><col style="width:30mm"></colgroup><tr><th class="w">⏰ Waktu</th>${hari.map((h,i)=>`<th style="background:${warna[i][0]}">${h}</th>`).join('')}</tr>${baris}</table>
<footer><div>Mengetahui,<br>Kepala Sekolah<b>(.................................)</b></div><div class="m">Rajin belajar, raih cita-cita! 🚀</div><div><br>Wali Kelas<b>${e(wali&&wali.nama||'(.................................)')}</b>${wali&&/^\d{18}$/.test(wali.nip)?'NIP. '+wali.nip:''}</div></footer>`;
}
function cetakJadwal(html){
  const f=document.createElement('iframe');f.style.cssText='position:fixed;width:0;height:0;border:0';
  f.onload=()=>{f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=html;document.body.appendChild(f)}
let url='',token='';const wali={},asli=window.fetch.bind(window);
window.fetch=async(a,o)=>{let q;try{q=JSON.parse(o.body)}catch(_){}
  if(q&&q.token){url=a;token=q.token}
  const r=await asli(a,o);
  if(q&&q.act==='muat')r.clone().json().then(d=>{if(d.ok)wali[d.kelas]=d.wali}).catch(()=>{});
  return r};
async function buka(){
  if(!token)return alert('Silakan masuk dulu.');
  const s=document.getElementById('kls');
  let d;try{d=await(await asli(url,{method:'POST',body:JSON.stringify({act:'j_muat',token,kelas:s?s.value:''})})).json()}catch(_){return alert('Jadwal gagal dimuat. Periksa internet.')}
  if(!d.ok)return alert(d.msg||'Jadwal gagal dimuat.');
  if(!d.baris.length)return alert('Jadwal '+d.kelas+' belum diisi Admin.');
  const html=desainJadwal(d.kelas,d.baris,wali[d.kelas]),l=document.createElement('div');
  l.style.cssText='position:fixed;inset:0;z-index:9999;background:#000b;overflow:auto;padding:12px;text-align:center';
  const sk=Math.min(1,(innerWidth-40)/1200);
  l.innerHTML=`<p><button class="bb b2">🖨️ Cetak F4</button> <button class="bb b5">Tutup</button></p><div style="width:${1200*sk}px;height:${820*sk}px;margin:auto;overflow:hidden;background:#fff"><iframe style="width:1200px;height:820px;border:0;transform:scale(${sk});transform-origin:0 0"></iframe></div>`;
  l.querySelector('iframe').srcdoc=html;const b=l.querySelectorAll('button');b[0].onclick=()=>cetakJadwal(html);b[1].onclick=()=>l.remove();document.body.appendChild(l)}
const t=document.createElement('button');t.className='bb b4';t.textContent='🗓️ Jadwal';t.onclick=buka;
const bar=document.querySelector('#bar .ac');bar.insertBefore(t,document.getElementById('pn'));
})();

/* Cetak / simpan PDF F4 Kalender Pendidikan per semester. Muat SESUDAH kaldik.js. Data kalender diambil dari tampilan, tidak diubah. */
(()=>{
const asli=V.Kaldik;
let smt='';
const bawaan=()=>smt||(new Date().getMonth()>=6?'1':'2');
V.Kaldik=function(){return `<div class="card bar"><label>Semester <select id="kc-smt"><option value="1" ${bawaan()==='1'?'selected':''}>1 (Juli–Desember)</option><option value="2" ${bawaan()==='2'?'selected':''}>2 (Januari–Juni)</option></select></label><label><input type="checkbox" id="kc-info"> Sertakan info lain (lomba SMA/SMK, imunisasi, dll.)</label><button type="button" class="p" id="kc-cetak">🖨️ Cetak / Simpan PDF F4</button></div>`+asli.apply(this,arguments)};
const CSS=`@page{size:215mm 330mm;margin:8mm}*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{margin:0;font:9pt/1.25 Arial,sans-serif;color:#000}#isi{width:199mm}
.kop{text-align:center;border-bottom:3px double #000;padding-bottom:2mm}.kop img{display:block;margin:auto;height:30mm;max-width:100%;object-fit:contain}
h2{text-align:center;font-size:13pt;margin:3mm 0 2mm}.leg{text-align:center;margin-bottom:2mm}.leg span{display:inline-block;color:#fff;border-radius:3mm;padding:.5mm 2.5mm;margin:0 .5mm}
.g{display:grid;grid-template-columns:1fr 1fr;gap:3mm}.kd-b{border:1px solid #94a3b8;border-radius:2mm;overflow:hidden;break-inside:avoid}.kd-b h4{margin:0;padding:1mm;text-align:center;color:#fff;font-size:10pt}
.kd-t{display:grid;grid-template-columns:repeat(7,1fr);gap:.6mm;padding:1.2mm;text-align:center}.kd-t>*{height:5.4mm;line-height:5.4mm}.kd-t button{border:0;padding:0;border-radius:1mm;background:#f1f5f9;font:inherit;line-height:5.4mm;color:#000}.kd-t button.e{color:#fff;font-weight:700}
.ket{padding:0 2mm 1.5mm;font-size:8pt}
.ttd{margin:4mm 0 0 62%;text-align:center;break-inside:avoid}.cat{font-size:7.5pt;margin-top:2mm}`;
function cetak(){
  const info=document.getElementById('kc-info').checked,dok=new DOMParser().parseFromString(asli(),'text/html');
  const bulan=[...dok.querySelectorAll('.kd-b')].slice(bawaan()==='1'?0:6,bawaan()==='1'?6:12);
  if(bulan.length!==6)return toast('Kalender belum bisa dibaca.');
  bulan.forEach(b=>{
    b.querySelectorAll('.kd-t button').forEach(t=>{t.textContent=parseInt(t.textContent);t.classList.remove('h')});
    const ket=b.querySelector('.kd-t').nextElementSibling;ket.removeAttribute('style');ket.className='ket';
    if(!info)[...ket.children].forEach(x=>{if(x.textContent.startsWith('ℹ'))x.remove()})});
  const opsi=dok.querySelector('#kdth'),tp=opsi?(opsi.querySelector('[selected]')||opsi.options[0]).textContent.trim():'';
  const leg=[...dok.querySelectorAll('.kd-c')].filter(x=>!x.textContent.startsWith('ℹ')).map(x=>x.outerHTML).join(''),sumber=dok.querySelector('small');
  const S=D.sek,kop=`<h3 style="margin:0">PEMERINTAH KABUPATEN BEKASI<br>DINAS PENDIDIKAN<br>${esc(S['Nama Sekolah']||'')}</h3>`;
  const html=`<!doctype html><meta charset="utf-8"><title>Kalender Pendidikan Semester ${bawaan()} ${esc(tp)}</title><style>${CSS}</style><body><div id="isi">
<div class="kop"><img src="${new URL('../admin/kop.png',location.href).href}" alt=""><div id="kt" hidden>${kop}</div></div>
<h2>KALENDER PENDIDIKAN SEMESTER ${bawaan()} (${bawaan()==='1'?'GANJIL':'GENAP'})<br>TAHUN PELAJARAN ${esc(tp)}</h2><div class="leg">${leg}</div>
<div class="g">${bulan.map(b=>b.outerHTML).join('')}</div>
<div class="ttd">Babelan, ....................<br>Kepala Sekolah,<br><br><br><br><b><u>${esc(S['Kepala Sekolah']||'..............................')}</u></b><br>NIP. ${esc(S['NIP Kepala Sekolah']||'-')}</div>
<div class="cat">${sumber?sumber.innerHTML:''}</div></div>`;
  const f=document.createElement('iframe');f.style.cssText='position:fixed;left:-9999px;top:0;width:199mm;height:314mm;border:0';
  f.onload=()=>{const d=f.contentDocument,img=d.querySelector('.kop img');
    if(!img.naturalWidth){img.remove();d.getElementById('kt').hidden=false}
    /* paskan ke satu halaman F4 */
    const isi=d.getElementById('isi'),maks=312*96/25.4,h=isi.getBoundingClientRect().height;if(h>maks)isi.style.zoom=maks/h;
    f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),120000)};
  f.srcdoc=html;document.body.appendChild(f)}
document.addEventListener('change',e=>{if(e.target.id==='kc-smt')smt=e.target.value});
document.addEventListener('click',e=>{if(e.target.id==='kc-cetak')cetak()});
})();

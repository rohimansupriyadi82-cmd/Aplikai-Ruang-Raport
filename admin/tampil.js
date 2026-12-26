/* Tampilan Dasbor. Hanya menghias: data dan rumus tetap dari aplikasi. Muat PALING AKHIR */
(()=>{
const css=document.createElement('style');
css.textContent=`.hero{display:grid;grid-template-columns:1fr auto;gap:18px;align-items:center;background:radial-gradient(circle at 85% 0,#2dd4bf66,transparent 45%),linear-gradient(120deg,#012f2c,#015550 40%,#0e8d80)!important;border-bottom:4px solid #f6c23e}
.tgl{display:inline-block;margin-top:10px;padding:5px 14px;border-radius:99px;background:#ffffff1f;border:1px solid #ffffff33;font-size:13px}
.cin{width:128px;height:128px;border-radius:50%;display:grid;place-items:center;position:relative;z-index:1}
.cin div{width:102px;height:102px;border-radius:50%;background:#013f3a;display:grid;place-content:center;text-align:center}.cin b{font-size:28px;color:#ffd66b}.cin small{font-size:11px}
.aksi{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin-bottom:18px}
.aksi button{background:#fff;border:1px solid #dcebee;border-radius:16px;padding:14px;cursor:pointer;font:600 13.5px inherit;color:#015550;display:flex;gap:10px;align-items:center;box-shadow:0 4px 12px #0a3c4612;transition:.18s}
.aksi button:hover,.st:hover{transform:translateY(-3px);box-shadow:0 10px 22px #0a3c4628}.aksi i{font-style:normal;font-size:24px}
.st{position:relative;overflow:hidden;transition:.18s}.st:after{content:'';position:absolute;right:-25px;bottom:-35px;width:100px;height:100px;border-radius:50%;background:#ffffff22}
.cols{align-items:start}.cols .row{border:1px solid #edf3f5;margin-bottom:6px}.cols .row:hover{background:#eefaf8;border-color:#9bdcd3}.cols .bar{height:12px}
.ringkasan{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.ringkasan span{padding:5px 12px;border-radius:99px;font-size:12.5px;font-weight:600}
@media(prefers-reduced-motion:no-preference){.hero,.st,.aksi button,.card{animation:naik .45s ease both}@keyframes naik{from{opacity:0;translate:0 10px}}}
@media(max-width:700px){.hero{grid-template-columns:1fr}}`;
document.head.appendChild(css);
const asli=PG.dasbor;
PG.dasbor=async function(){
  await asli.apply(this,arguments);
  const h=document.querySelector('#m .hero');if(!h||h.querySelector('.cin'))return;
  const k=R.kelas,all=k.length?Math.round(k.reduce((a,x)=>a+x.terisi,0)/k.length):0; /* rumus sama dengan Dasbor */
  const teks=document.createElement('div');while(h.firstChild)teks.appendChild(h.firstChild);h.appendChild(teks);
  teks.insertAdjacentHTML('beforeend',`<span class="tgl">📅 ${new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span>`);
  h.insertAdjacentHTML('beforeend',`<div class="cin" style="background:conic-gradient(#ffd66b ${all*3.6}deg,#ffffff2b 0)"><div><b>${all}%</b><small>terisi</small></div></div>`);
  const aksi=[['kelas','🏫','Kelas & Nilai'],['pantau','🚦','Pantau & Cek Data'],['jadwal','🗓️','Jadwal Pelajaran'],['impor','📥','Impor Dapodik'],['cetak','🖨️','Cetak Dokumen'],['akun','🔐','Akun & PIN']].filter(a=>NAV.some(n=>n[0]===a[0]));
  const st=document.querySelector('#m .sg');
  if(st)st.insertAdjacentHTML('afterend',`<div class="aksi">${aksi.map(a=>`<button data-g="${a[0]}"><i>${a[1]}</i>${a[2]}</button>`).join('')}</div>`);
  const j=document.querySelector('#m .cols h3');
  const n=f=>k.filter(f).length;
  if(j)j.insertAdjacentHTML('afterend',`<div class="ringkasan"><span style="background:#dcf7e9;color:#0b7a4b">✅ Lengkap: ${n(x=>x.ada&&x.terisi===100)}</span><span style="background:#fff2cc;color:#8a5a00">⏳ Sedang diisi: ${n(x=>x.ada&&x.terisi<100)}</span><span style="background:#fde3e3;color:#b42318">⭕ Belum ada data: ${n(x=>!x.ada)}</span></div>`);
};
if(typeof U!=='undefined'&&U&&document.querySelector('#m .hero'))go('dasbor');
})();

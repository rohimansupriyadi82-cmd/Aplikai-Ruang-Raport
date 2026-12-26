/* Sidebar admin ringkas: kelompok bisa dilipat. Muat PALING AKHIR */
(()=>{
/* kumpulkan menu jadwal & pemantauan */
const pindah=['jadwal','imjad','pantau'].map(k=>NAV.find(n=>n[0]===k)).filter(Boolean);
pindah.forEach(x=>NAV.splice(NAV.indexOf(x),1));
pindah.forEach(x=>{if(x[0]==='imjad')x[1]='Impor & Bentrok'});
if(pindah.length){const i=NAV.findIndex(n=>n.length===1&&/E-RAPOR|CETAK/.test(n[0]));NAV.splice(i<0?NAV.length:i,0,['JADWAL & PANTAUAN'],...pindah)}
const css=document.createElement('style');
css.textContent=`@media(min-width:901px){nav a{padding:6px 12px!important}nav small.h{cursor:pointer;display:flex;justify-content:space-between;padding-top:9px!important;margin:5px 0 0!important}
nav small.h::after{content:'▸'}nav small.h.buka::after{content:'▾'}nav a.tutup{display:none!important}nav .br{padding-bottom:8px!important}nav .me{padding:8px 10px!important}}`;
document.head.appendChild(css);
const nv=document.getElementById('nv');let buka='',lama='';
function atur(){
  const cari=(document.getElementById('nc')||{}).value,grup=[];
  for(const el of nv.children){if(el.matches('small.h'))grup.push({h:el,isi:[]});else if(el.matches('a[data-g]')&&grup.length)grup[grup.length-1].isi.push(el)}
  const on=grup.find(g=>g.isi.some(a=>a.classList.contains('on'))),aktif=on?on.h.textContent:'';
  if(aktif!==lama){lama=aktif;buka=aktif}
  for(const g of grup){const t=!!cari||g.h.textContent===buka;g.h.classList.toggle('buka',t);g.h.tabIndex=0;g.h.setAttribute('aria-expanded',t);g.isi.forEach(a=>a.classList.toggle('tutup',!t))}}
const lipat=e=>{const h=e.target.closest('small.h');if(!h)return;if(e.type==='keydown'&&e.key!=='Enter'&&e.key!==' ')return;e.preventDefault();buka=buka===h.textContent?'':h.textContent;atur()};
nv.addEventListener('click',lipat);nv.addEventListener('keydown',lipat);nv.addEventListener('input',atur);
document.addEventListener('click',e=>{if(!e.target.closest('small.h'))setTimeout(atur,50)});
new MutationObserver(atur).observe(nv,{childList:true});
if(typeof U!=='undefined'&&U&&nv.children.length)nav();
atur();
})();

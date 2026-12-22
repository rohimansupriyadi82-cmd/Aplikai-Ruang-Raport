
/* Menu berkelompok: hanya mengatur tampil/sembunyi, tidak mengubah fitur atau rumus */
(()=>{const nv=document.getElementById('nav');let buka='',aktifLama='';
function atur(){const mn=nv.querySelector('.mn');if(!mn)return;const grup=[];
for(const el of mn.children){if(el.tagName==='SMALL')grup.push({h:el,isi:[]});else if(grup.length)grup[grup.length-1].isi.push(el)}
const on=grup.find(g=>g.isi.some(b=>b.classList.contains('on')));const aktif=on?on.h.textContent:'';
if(aktif!==aktifLama){aktifLama=aktif;buka=aktif}
for(const g of grup){if(g.isi.length<2)continue;const t=g.h.textContent===buka;g.h.classList.add('lipat');g.h.tabIndex=0;g.h.setAttribute('role','button');g.h.setAttribute('aria-expanded',t);g.isi.forEach(b=>b.classList.toggle('tutup',!t))}}
const pilih=e=>{const h=e.target.closest('small.lipat');if(!h)return;if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault()}buka=buka===h.textContent?'':h.textContent;atur()};
nv.addEventListener('click',pilih);nv.addEventListener('keydown',pilih);
new MutationObserver(atur).observe(nv,{childList:true});atur()})();

/* Sidebar: kelompok menu, lipat/buka, dan pencarian. Hanya mengatur tampilan, tidak mengubah fitur atau rumus */
(()=>{
const URUT=[['UTAMA',['Beranda']],['DATA',['Siswa','Mapel & TP']],['INPUT NILAI',['DN','UH','UTS','SAS']],['HASIL & PELENGKAP',['NR','Pelengkap|eks','Pelengkap|abs']],['LEGER & EKSPOR',['ATS','Rekap','ER']],['CETAK DOKUMEN',['Cetak','CP','CS','Label']],['KELULUSAN',['KS','KB','LL','LC']],['BANTUAN',['Panduan','Cadangan']]];
/* 'Nilai' = Input Nilai per TP, disembunyikan karena datanya sama dengan Ulangan Harian (UH) */
const kunci=x=>x[3]?x[0]+'|'+x[3]:x[0],semua=MENU.flatMap(g=>g.slice(1)).filter(x=>x[0]!=='Nilai');
const baru=URUT.map(([n,ks])=>[n,...ks.map(k=>semua.find(x=>kunci(x)===k)).filter(Boolean)]).filter(g=>g.length>1);
const sisa=semua.filter(x=>!baru.some(g=>g.includes(x)));if(sisa.length)baru.push(['LAINNYA',...sisa]);
MENU.splice(0,MENU.length,...baru);
const nv=document.getElementById('nav');let buka='',aktifLama='',q='';
const rapi=t=>t.toLowerCase().replace(/raport/g,'rapor').trim();
function atur(){const mn=nv.querySelector('.mn');if(!mn)return;
 /* bila menu digambar sebelum berkas ini dimuat, sembunyikan tombol lamanya */
 mn.querySelectorAll('.mi').forEach(b=>{if(rapi(b.textContent)==='input nilai per tp')b.remove()});
 let cari=mn.querySelector('.cari');
 if(!cari){cari=document.createElement('input');cari.type='search';cari.className='cari';cari.placeholder='🔍 Cari menu…';cari.setAttribute('aria-label','Cari menu');cari.value=q;mn.prepend(cari);
  const k=document.createElement('p');k.className='nihil';k.textContent='Menu tidak ditemukan.';mn.append(k)}
 const grup=[];for(const el of mn.children){if(el.tagName==='SMALL')grup.push({h:el,isi:[]});else if(grup.length&&el.classList.contains('mi'))grup[grup.length-1].isi.push(el)}
 const on=grup.find(g=>g.isi.some(b=>b.classList.contains('on'))),aktif=on?on.h.textContent:'';
 if(aktif!==aktifLama){aktifLama=aktif;buka=aktif}
 const c=rapi(q);let ada=0;
 for(const g of grup){const nama=g.h.textContent,cocokGrup=c&&rapi(nama).includes(c),lipat=g.isi.length>1,t=!!c||!lipat||nama===buka;let n=0;
  g.isi.forEach(b=>{const boleh=b.style.display!=='none';const ok=boleh&&(!c||cocokGrup||rapi(b.textContent).includes(c));if(ok)n++;b.classList.toggle('sembunyi',!ok);b.classList.toggle('tutup',!t)});
  ada+=n;g.h.classList.toggle('sembunyi',!n);g.h.classList.toggle('lipat',lipat);g.h.dataset.n=g.isi.filter(b=>b.style.display!=='none').length;
  if(lipat){g.h.tabIndex=0;g.h.setAttribute('role','button');g.h.setAttribute('aria-expanded',t)}}
 mn.querySelector('.nihil').hidden=!!ada}
const pilih=e=>{const h=e.target.closest('small.lipat');if(!h||q)return;if(e.type==='keydown'){if(e.key!=='Enter'&&e.key!==' ')return;e.preventDefault()}buka=buka===h.textContent?'':h.textContent;atur()};
nv.addEventListener('click',pilih);nv.addEventListener('keydown',pilih);
nv.addEventListener('input',e=>{if(e.target.classList.contains('cari')){q=e.target.value;atur()}});
nv.addEventListener('keydown',e=>{if(!e.target.classList.contains('cari'))return;
 if(e.key==='Escape'){q=e.target.value='';atur()}
 if(e.key==='Enter'&&q){const b=nv.querySelector('.mi:not(.sembunyi)');if(b){q=e.target.value='';b.click()}}});
/* setelah memilih menu dari hasil pencarian, kosongkan pencarian */
nv.addEventListener('click',e=>{if(q&&e.target.closest('.mi')){q='';const c=nv.querySelector('.cari');if(c)c.value='';atur()}},true);
new MutationObserver(atur).observe(nv,{childList:true});atur()})();

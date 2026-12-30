/* Ulang tahun guru: ucapan di Beranda + menu. Muat SESUDAH menu.js. (ultah.js tetap untuk siswa) */
(()=>{
let janji=null,hariMuat='';
const muat=()=>{const h=new Date().toDateString();if(!janji||h!==hariMuat){hariMuat=h;janji=fetch(API,{method:'POST',body:JSON.stringify({act:'u_muat',token:TOKEN})}).then(r=>r.json()).then(r=>{if(!r.ok)throw Error(r.msg||r.err);
 const n=new Date(),kini=new Date(n.getFullYear(),n.getMonth(),n.getDate());
 return r.orang.map(o=>{let u=new Date(kini.getFullYear(),o.m-1,o.d);if(u<kini)u=new Date(kini.getFullYear()+1,o.m-1,o.d);return{...o,u,sisa:Math.round((u-kini)/864e5)}}).sort((a,b)=>a.sisa-b.sisa)}).catch(e=>{janji=null;throw e})}return janji};
const tg=d=>d.toLocaleDateString('id-ID',{day:'numeric',month:'long'});
const isi=(id,buat,galat)=>setTimeout(()=>muat().then(a=>{const d=document.getElementById(id);if(d)d.innerHTML=buat(a)}).catch(e=>{const d=document.getElementById(id);if(d&&galat)d.textContent='Data belum bisa dibaca: '+e.message}));
const ucapan=a=>{const x=a.filter(o=>!o.sisa);return x.length?`<div class="card" style="background:linear-gradient(135deg,#ffe4ef,#fff3c4);color:#3b1d4a"><h3>🎉 Selamat Ulang Tahun!</h3><p>${x.map(o=>`<b>${esc(o.nama)}</b> (${esc(o.ket)})`).join(', ')}</p><p>Semoga sehat, bahagia, dan penuh berkah.</p></div>`:''};
const asli=V.Beranda;V.Beranda=function(){isi('ug-b',ucapan);return '<div id="ug-b"></div>'+asli.apply(this,arguments)};
V.UG=()=>{isi('ug-d',a=>ucapan(a)+`<div style="overflow-x:auto"><table style="width:100%"><tr><th>Nama<th>Tugas<th>Ulang tahun<th>Sisa</tr>${a.map(o=>`<tr><td>${esc(o.nama)}<td>${esc(o.ket)}<td>${tg(o.u)}<td>${o.sisa?o.sisa+' hari lagi':'🎂 Hari ini'}</tr>`).join('')||'<tr><td colspan="4">Belum ada tanggal lahir.</tr>'}</table></div>`,true);
 return '<div class="card"><h3>🎂 Ulang Tahun Guru</h3><div id="ug-d">Memuat…</div></div>'};
MENU[0].push(['UG','Ulang Tahun Guru','cal']);
draw();
})();

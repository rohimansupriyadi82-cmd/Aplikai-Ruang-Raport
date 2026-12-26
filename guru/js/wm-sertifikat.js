/* Logo watermark Sertifikat Peringkat. Muat SESUDAH cetak-pelengkap.js. Tidak mengubah nilai atau rumus. */
(()=>{
const KUNCI='rr_wm_sert';
const baca=()=>{try{return JSON.parse(localStorage.getItem(KUNCI)||'{}')}catch(_){return{}}};
const tulis=o=>{try{localStorage.setItem(KUNCI,JSON.stringify(o));return true}catch(_){alert('Penyimpanan penuh, pakai gambar yang lebih kecil.');return false}};
/* ganti gambar watermark di tengah sertifikat (pratinjau dan cetak) */
const ubah=h=>{const w=baca();return h.replace(/<image href="([^"]*)" (x="271" y="147"[^>]*?)opacity="\.1"/g,(m,asal,attr)=>`<image href="${/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(w.logo||'')?w.logo:asal}" ${attr}opacity="${(+w.op||10)/100}"`)};
const p=HTMLIFrameElement.prototype,d=Object.getOwnPropertyDescriptor(p,'srcdoc');
Object.defineProperty(p,'srcdoc',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,ubah(String(v)))}});
const asli=V.CS;
V.CS=function(){const w=baca(),op=+w.op||10;
  return `<div class="card"><h3>Logo watermark sertifikat</h3><p><label>Unggah logo (PNG transparan paling bagus)<br><input type="file" accept="image/*" id="wm-file"></label></p><p><label>Ketebalan: ${op}%<br><input type="range" id="wm-op" min="3" max="40" value="${op}"></label></p>${w.logo?`<p><img src="${esc(w.logo)}" alt="Logo watermark" style="max-height:90px"><br><button id="wm-del">Hapus logo</button></p>`:'<p>Saat ini memakai logo bawaan.</p>'}</div>`+asli.apply(this,arguments)};
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='wm-op'){if(tulis({...baca(),op:+t.value}))draw()}
  else if(t.id==='wm-file'&&t.files[0]){const i=new Image(),u=URL.createObjectURL(t.files[0]);
    i.onload=()=>{const k=Math.min(1,600/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);if(tulis({...baca(),logo:c.toDataURL('image/png')}))draw()};
    i.onerror=()=>alert('Gambar tidak bisa dibaca.');i.src=u}});
document.addEventListener('click',e=>{if(e.target.id==='wm-del'){const w=baca();delete w.logo;if(tulis(w))draw()}});
})();

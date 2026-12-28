/* Isi tanda tangan cetak jadwal. Muat SEBELUM jadwal.js (admin dan guru) */
(()=>{
const data={},asli=window.fetch.bind(window);
window.fetch=async(a,o)=>{const r=await asli(a,o);
  try{if(JSON.parse(o.body).act==='j_muat'){const d=await r.clone().json();if(d.ttd)data[d.kelas]=d.ttd}}catch(_){}
  return r};
const e=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const orang=p=>`<b>${e(p.nama)}</b>NIP. ${e(p.nip&&/\d/.test(p.nip)?p.nip.replace(/^NIP\W*/i,''):'-')}`;
function isi(h){
  const m=/<title>Jadwal (.*?)<\/title>/.exec(h),t=m&&Object.entries(data).find(x=>e(x[0])===m[1]);
  if(!m)return h;
  let{kepsek,wali}=t?t[1]:{};
  /* cadangan: ambil dari Data Sekolah bila server tidak mengirim nama */
  const S=typeof D!='undefined'&&D.sek||{},angka=v=>{const x=String(v||'').toUpperCase().replace(/KELAS|\s/g,'');return String(['I','II','III','IV','V','VI'].indexOf(x)+1||x)};
  const cad=(n,p)=>S[n]?{nama:S[n],nip:String(S[p]||'')}:null;
  if(!kepsek||!kepsek.nama)kepsek=cad('Kepala Sekolah','NIP Kepala Sekolah');
  if((!wali||!wali.nama)&&angka(S['Kelas'])===angka(m[1]))wali=cad('Wali Kelas','NIP Wali Kelas');
  if(kepsek)h=h.replace('Kepala Sekolah<b>(.................................)</b>',()=>(kepsek.plt?'Plt. ':'')+'Kepala Sekolah'+orang(kepsek));
  if(wali)h=h.replace(/<br>Wali Kelas<b>[\s\S]*?<\/footer>/,()=>'<br>Wali Kelas'+orang(wali)+'</div></footer>');
  return h}
const p=HTMLIFrameElement.prototype,asliDoc=Object.getOwnPropertyDescriptor(p,'srcdoc');
Object.defineProperty(p,'srcdoc',{configurable:true,enumerable:true,get:asliDoc.get,set(v){asliDoc.set.call(this,isi(String(v)))}});
})();

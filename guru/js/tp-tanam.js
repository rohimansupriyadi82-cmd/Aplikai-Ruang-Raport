/* Bank TP e-Rapor kelas 1-6, semester 1 & 2. Muat SESUDAH aplikasi.js dan data_tp.js. Tidak mengubah nilai atau rumus. */
(()=>{
const DB=globalThis.ERAPOR_TP;
let smtPilih=null,kelasTerakhir='';
const noKelas=()=>+(String(KELAS).match(/[1-6]/)||[0])[0]||erKlsNo(String(D.sek.Kelas||'').split(/[\s\-]/)[0]);
const smt=()=>smtPilih||(/2|genap/i.test(String(D.sek.Semester))?'2':'1');
const bank=m=>{const k=noKelas(),f=DB.fase['ABC'[Math.floor((k-1)/2)]],kunci=erKey(D.mapel[m].nama),x=kunci&&DB.mapel.find(y=>erKey(y.nama)===kunci);return x&&f&&f.kelas[k]&&f.kelas[k][x.id]&&f.kelas[k][x.id][smt()]||null};
const pai=m=>/agama|\bPAI\b/i.test(D.mapel[m].nama);
/* sama dengan hak isi di aplikasi: PAI oleh Guru PAI, lainnya oleh wali kelas */
const boleh=m=>{const p=USER&&USER.peran;return p==='Guru PAI'?pai(m):p==='Wali Kelas'?!pai(m):!!p};
const kosong=m=>!(D.mapel[m].tp||[]).some(t=>String(t||'').trim());
const adaNilai=m=>D.siswa.some((_,i)=>(nil(m,i).f||[]).some(v=>v!==''&&v!=null));
const isi=m=>{const b=bank(m);if(!b)return false;D.mapel[m].tp=Array.from({length:10},(_,k)=>b[k]||'');return true};
const asli=V['Mapel & TP'];
V['Mapel & TP']=function(){
  if(kelasTerakhir!==KELAS){kelasTerakhir=KELAS;smtPilih=null}
  let n=0;D.mapel.forEach((_,m)=>{if(boleh(m)&&kosong(m)&&isi(m))n++});
  if(n){save();setTimeout(()=>toast(n+' mapel yang kosong diisi dari Bank TP. Periksa lalu Simpan.'))}
  let m=0;
  const html=asli.apply(this,arguments).replace(/<\/summary>(?=(?:<details><summary>(?:Capaian|Bank)|<p>Bank|<p>Nama ))/g,()=>{const i=m++;return '</summary>'+(boleh(i)&&bank(i)?`<p><button type="button" data-tp-isi="${i}">Pakai TP Semester ${smt()} dari Bank TP</button></p>`:'')});
  return `<div class="card bar"><b>Bank TP e-Rapor · Kelas ${noKelas()||'?'}</b><label>Semester <select id="tp-smt"><option value="1" ${smt()==='1'?'selected':''}>1 (Ganjil)</option><option value="2" ${smt()==='2'?'selected':''}>2 (Genap)</option></select></label><button type="button" data-tp-isi="semua">Ganti TP semua mapel</button><small>TP Bahasa Daerah kelas 1–6 dan Bahasa Inggris kelas 1–2 masih draf, cocokkan dengan kurikulum sekolah.</small></div>`+html};
document.addEventListener('change',e=>{if(e.target.id==='tp-smt'){smtPilih=e.target.value;draw()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tp-isi]');if(!b)return;
  const list=(b.dataset.tpIsi==='semua'?D.mapel.map((_,m)=>m):[+b.dataset.tpIsi]).filter(m=>boleh(m)&&bank(m));
  if(!list.length)return toast('Tidak ada TP di Bank untuk kelas ini.');
  const dinilai=list.filter(adaNilai).map(m=>D.mapel[m].nama);
  if(!confirm('Ganti TP '+(list.length>1?list.length+' mapel':D.mapel[list[0]].nama)+' dengan TP Semester '+smt()+'?'+(dinilai.length?'\n\nPERHATIAN: sudah ada nilai UH pada '+dinilai.join(', ')+'. UH ke-n terhubung ke TP ke-n, jadi deskripsi rapor ikut berubah.':'')))return;
  list.forEach(isi);save();draw();toast('✓ TP diisi. Periksa lalu tekan Simpan.')});
})();

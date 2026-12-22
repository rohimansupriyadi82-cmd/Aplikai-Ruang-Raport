
/* Mode cetak untuk Panel Admin (?cetak=1): hanya tampilan, tidak mengubah data atau rumus */
if(window!==window.parent&&new URLSearchParams(location.search).get('cetak')==='1'){(()=>{
document.documentElement.classList.add('rr-cetak');
const BOLEH=['Cetak','Rekap','ATS','CP','CS','Label'],atas=[];for(let w=window;w!==w.parent;){w=w.parent;atas.push(w)}
let mau={kelas:'',tab:'Cetak'},sibuk=false,baru=true;
async function terap(){if(sibuk||!baru||!USER||!KELAS||!IDS.length||!$('#m').innerHTML)return;sibuk=true;baru=false;const m=mau;
 try{if(m.kelas&&m.kelas!==KELAS&&KLIST.includes(m.kelas)){const p=$('#pil');if(p){p.value='semua';p.dispatchEvent(new Event('change',{bubbles:true}))}await muatKelas(m.kelas)}
  if(!m.kelas||m.kelas===KELAS){document.documentElement.dataset.dok=m.tab;nav({dataset:{t:m.tab}});atas.forEach(w=>w.postMessage({rrCetakSiap:{kelas:m.kelas,tab:m.tab}},'*'))}
 }catch(e){alert('Gagal menyiapkan dokumen: '+e.message)}finally{sibuk=false}}
addEventListener('message',e=>{const c=e.data&&e.data.rrCetak;if(!c||!atas.includes(e.source)||!BOLEH.includes(c.tab))return;mau={kelas:String(c.kelas||''),tab:c.tab};baru=true});
setInterval(terap,200);
})()}

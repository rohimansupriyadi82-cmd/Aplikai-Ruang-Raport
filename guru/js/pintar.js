/* Asisten wali kelas: peringatan nilai, draf deskripsi, grafik. Muat SESUDAH aplikasi.js */
document.addEventListener('DOMContentLoaded',()=>{
const kk=m=>parseFloat(D.mapel[m].kktp)||0,bl=v=>Math.round(v+1e-9),kartu=h=>`<section class="pn" style="overflow-x:auto">${h}</section>`;
let si=0;
const ms=()=>D.mapel.map((mp,m)=>[mp,m]).filter(([mp])=>!(typeof USER!=='undefined'&&USER&&USER.peran==='Guru PAI')||/agama|\bPAI\b/i.test(mp.nama));
const pilih=()=>`<p><select id="ps">${D.siswa.map((s,i)=>`<option value="${i}" ${i==si?'selected':''}>${esc(s[0])}</option>`).join('')}</select></p>`;
V.Peringatan=()=>ms().map(([mp,m])=>{
  const r=D.siswa.map((s,i)=>{const v=akhir(m,i);if(v==null){const k=[['Tugas',nTG],['UH',nUH],['UTS',nUTS],['UAS',nSAS]].filter(x=>x[1](m,i)==null).map(x=>x[0]);return`<li>🟡 ${esc(s[0])}: belum lengkap (${k.join(', ')||'periksa bobot'})`}
    return bl(v)<kk(m)?`<li>🔴 ${esc(s[0])}: ${bl(v)} (KKTP ${kk(m)})`:''}).filter(Boolean);
  return kartu(`<details><summary><b>${r.length?'⚠️':'✅'} ${esc(mp.nama)}</b> (${r.length} siswa)</summary><ul>${r.join('')}</ul></details>`)}).join('');
function draf(i){
  const a=ms().map(([mp,m])=>({n:mp.nama,v:akhir(m,i),k:kk(m)})).filter(x=>x.v!=null).sort((x,y)=>y.v-x.v);
  if(!a.length)return'Nilai belum lengkap, draf belum bisa disusun.';
  const t=a[0],r=a[a.length-1],nm=D.siswa[i][0],sb=v=>v>=90?'sangat baik':v>=80?'baik':v>=t.k?'cukup baik':'mulai berkembang';
  let h=`Ananda ${nm} menunjukkan capaian ${sb(bl(t.v))} pada ${t.n}.`;
  if(a.length>1)h+=bl(r.v)<r.k?` Ananda masih memerlukan pendampingan pada ${r.n}.`:` Capaian pada ${r.n} masih dapat ditingkatkan.`;
  return h+' Teruslah bersemangat belajar.'}
V.Deskripsi=()=>kartu(pilih()+`<textarea id="pd" rows="6" style="width:100%">${esc(draf(si))}</textarea><p><button class="bb b2" id="psl">Salin</button> Draf ini tidak disimpan otomatis ke rapor.</p>`);
V.Grafik=()=>kartu(pilih()+ms().map(([mp,m])=>`<p><b>${esc(mp.nama)}</b></p>`+[['Tugas',nTG,'#2b95f2'],['UH',nUH,'#1fc98b'],['UTS',nUTS,'#ff8a3d'],['UAS',nSAS,'#8b4be8']].map(([l,f,w])=>{const v=f(m,si);return`<div style="display:flex;gap:8px;align-items:center;margin:2px 0"><span style="width:50px">${l}</span><div style="flex:1;background:#eef3f3"><div style="width:${v==null?0:Math.min(100,v)}%;height:12px;background:${w}"></div></div><b style="width:34px">${v==null?'-':bl(v)}</b></div>`}).join('')).join(''));
document.addEventListener('change',e=>{if(e.target.id==='ps'){si=+e.target.value;draw()}});
document.addEventListener('click',e=>{if(e.target.id==='psl'){const t=document.getElementById('pd');t.select();document.execCommand('copy');e.target.textContent='✓ Disalin'}});
document.addEventListener('change',e=>{if(e.target.id==='kls')si=0},true);
MENU.splice(1,0,['ASISTEN',['Peringatan','Peringatan Nilai','target'],['Deskripsi','Draf Deskripsi','edit'],['Grafik','Grafik Siswa','chart']]);
});

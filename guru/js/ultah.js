/* Ulang tahun dan usia siswa di Beranda. Hanya membaca data siswa; tidak mengubah nilai atau rumus. */
(()=>{
const BL=['januari','februari','maret','april','mei','juni','juli','agustus','september','oktober','november','desember'];
const lahir=t=>{const m=String(t||'').match(/(\d{1,2})\s+([a-z]+)\s+(\d{4})/i);if(!m)return null;const b=BL.indexOf(m[2].toLowerCase());return b<0?null:{y:+m[3],m:b,d:+m[1]}};
/* tanggal ulang tahun pada tahun y; lahir 29 Februari dirayakan 28 Februari bila bukan tahun kabisat */
const pada=(l,y)=>new Date(y,l.m,Math.min(l.d,new Date(y,l.m+1,0).getDate()));
const info=h=>D.siswa.map(s=>{const l=lahir(s[4]);if(!l)return{nama:s[0]};
 let n=pada(l,h.getFullYear());if(n<h)n=pada(l,h.getFullYear()+1);
 let bln=(h.getFullYear()-l.y)*12+h.getMonth()-l.m;if(h.getDate()<Math.min(l.d,new Date(h.getFullYear(),h.getMonth()+1,0).getDate()))bln--;
 return{nama:s[0],jk:String(s[2]).toUpperCase()[0],l,sisa:Math.round((n-h)/864e5),baru:n.getFullYear()-l.y,th:Math.floor(bln/12),bl:bln%12,tgl:n}});
const hariIni=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const wajah=x=>x.jk=='P'?'👧':'👦',tg=d=>d.getDate()+' '+BL[d.getMonth()].replace(/^./,c=>c.toUpperCase());
const CSS=`<style>.ut{background:linear-gradient(135deg,#ffe4ef,#fff3c4,#dff3ff);color:#3b1d4a;border-radius:24px;padding:18px;margin-bottom:16px;position:relative;overflow:hidden}
.ut h3{margin:0 0 10px}.ut-r{display:flex;gap:10px;flex-wrap:wrap}.ut-a{background:#fff;border-radius:20px;padding:12px 16px;text-align:center;min-width:150px;box-shadow:0 4px 12px #db277733}
.ut-a i{display:block;font-size:42px;font-style:normal;animation:ut 1s ease-in-out infinite alternate}@keyframes ut{to{transform:translateY(-6px) rotate(6deg)}}
.ut-b{position:absolute;right:12px;top:8px;font-size:30px;animation:ut 1.6s ease-in-out infinite alternate}.ut summary{cursor:pointer;margin-top:12px;font-weight:600}
.ut table{width:100%;background:#fff;border-radius:12px;border-collapse:collapse;margin-top:8px}.ut td,.ut th{padding:6px 8px;border-bottom:1px solid #f1d5e4;text-align:left}
@media(prefers-reduced-motion:reduce){.ut-a i,.ut-b{animation:none}}</style>`;
let buka=false,tampil='';
const kartu=()=>{const h=hariIni(),a=info(h),ada=a.filter(x=>x.l),dekat=ada.filter(x=>x.sisa<2).sort((p,q)=>p.sisa-q.sisa),nanti=ada.filter(x=>x.sisa>1).sort((p,q)=>p.sisa-q.sisa).slice(0,3),usia={};
tampil=h.toDateString();ada.forEach(x=>usia[x.th]=(usia[x.th]||0)+1);
return `${CSS}<div class="ut"><span class="ut-b">🎈</span><h3>🎂 Ulang Tahun Teman Sekelas</h3>
${dekat.length?`<div class="ut-r">${dekat.map(x=>`<div class="ut-a"><i>${wajah(x)}</i><b>${esc(x.nama)}</b><br>${x.sisa?'🎁 Besok':'🥳 Hari ini!'} · ${tg(x.tgl)}<br>genap ${x.baru} tahun 🧁</div>`).join('')}</div>`:'<p>🐣 Hari ini dan besok belum ada yang berulang tahun.</p>'}
${nanti.length?`<p>🌷 Berikutnya: ${nanti.map(x=>`${wajah(x)} ${esc(x.nama)} (${tg(x.tgl)}, ${x.sisa} hari lagi)`).join(' · ')}</p>`:''}
<p>🧸 Usia saat ini: ${Object.keys(usia).map(u=>`<b>${u} tahun</b> ${usia[u]} anak`).join(' · ')||'belum ada tanggal lahir'}</p>
<details id="utd" ${buka?'open':''}><summary>📋 Lihat usia semua anak (${a.length})</summary><table><tr><th>Nama<th>Usia<th>Ulang tahun</tr>${a.map(x=>`<tr><td>${x.l?wajah(x):'❔'} ${esc(x.nama)}<td>${x.l?x.th+' th '+x.bl+' bln':'tanggal lahir belum terisi'}<td>${x.l?tg(x.tgl):'-'}`).join('')}</table></details></div>`};
const asli=V.Beranda;V.Beranda=function(){return kartu()+asli.apply(this,arguments)};
document.addEventListener('toggle',e=>{if(e.target.id=='utd')buka=e.target.open},true);
setInterval(()=>{if(tampil&&typeof tab!=='undefined'&&tab=='Beranda'&&hariIni().toDateString()!==tampil)draw()},60000);
})();

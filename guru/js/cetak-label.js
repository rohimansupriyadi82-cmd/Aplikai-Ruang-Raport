/* ===== CETAK LABEL RAPOR: F4 215x330 mm, label 90x30 mm, 2 kolom x 10 baris (20 per lembar) ===== */
(()=>{
const TEMA={hijau:['Hijau Emas','#015550','#14a089','#f6c23e','#f4fbf9'],biru:['Biru Ceria','#0b3d91','#2d8cf6','#ffcf33','#f3f8ff'],merah:['Merah Marun','#7f1d2d','#c2334a','#f2c14e','#fff7f5'],ungu:['Ungu Prestasi','#4c1d95','#8b5cf6','#fbbf24','#f8f5ff']};
const AWALAN={tema:'hijau',atas:6,kiri:15,jx:5,jy:2,mulai:1,garis:true};
let o=Object.assign({},AWALAN),siapa='semua';
try{Object.assign(o,JSON.parse(localStorage.getItem('rr_label')||'{}'))}catch(e){}
const simpanO=()=>{try{localStorage.setItem('rr_label',JSON.stringify(o))}catch(e){}};
const grup=MENU.find(g=>g[0]=='LAPORAN');
grup.splice(grup.findIndex(x=>x[0]=='CS')+1,0,['Label','Cetak Label Rapor','print']);
const angka=(v,min,max,d)=>{const x=parseFloat(v);return isNaN(x)?d:Math.min(max,Math.max(min,x))};
/* batas agar 2 x 10 label tidak keluar dari kertas */
const ukur=()=>{const jx=angka(o.jx,0,35,5),jy=angka(o.jy,0,3,2);return{jx,jy,kiri:angka(o.kiri,0,35-jx,Math.min(15,35-jx)),atas:angka(o.atas,0,30-9*jy,Math.min(6,30-9*jy)),mulai:Math.round(angka(o.mulai,1,20,1))}};
const daftar=()=>siapa!='semua'&&D.siswa[+siapa]?[+siapa]:D.siswa.map((_,i)=>i);
function label(i){const s=D.siswa[i],S=D.sek,nama=String(s[0]||''),n=nama.length,nis=(window.RR_NIS||{})[IDS[i]]||'';
 const pt=n<=20?12:n<=26?10.5:n<=33?9:n<=42?7.5:6.5;
 return `<div class="sisi"><i></i><div class="lg"><img src="${ASET.logo2}" alt=""></div><b>RAPOR</b></div>
<div class="isi"><div class="sek">${esc(S['Nama Sekolah'])}</div><div class="nama" style="font-size:${pt}pt">${esc(nama)}</div><div class="garis"></div>
<div class="dt"><span>NISN <b>${esc(s[1]||'-')}</b></span>${nis?`<span>NIS <b>${esc(nis)}</b></span>`:''}</div>
<div class="bw"><span class="kls">Kelas ${esc(S.Kelas)}</span><span>TP ${esc(S['Tahun Pelajaran'])}</span></div></div><em>★</em>`}
function dokumen(){const u=ukur(),t=TEMA[o.tema]||TEMA.hijau,ids=daftar(),slot=Array(u.mulai-1).fill(null).concat(ids),lembar=[];
 for(let a=0;a<slot.length;a+=20)lembar.push(`<div class="hal">${slot.slice(a,a+20).map((i,k)=>i===null?'':`<div class="lb" style="left:${u.kiri+(k%2)*(90+u.jx)}mm;top:${u.atas+Math.floor(k/2)*(30+u.jy)}mm">${label(i)}</div>`).join('')}</div>`);
 return `<!doctype html><html lang="id"><meta charset="utf-8"><title>Label Rapor ${esc(D.sek.Kelas)}</title><style>${ASET.css}
@page{size:215mm 330mm;margin:0}*{box-sizing:border-box;margin:0;padding:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:NU,Arial,sans-serif;color:#12303a}.hal{width:215mm;height:329.5mm;position:relative;overflow:hidden;background:#fff;break-after:page}.hal:last-child{break-after:auto}
.lb{position:absolute;width:90mm;height:30mm;overflow:hidden;border-radius:2.5mm;background:${t[4]};${o.garis?'outline:.2mm dashed #94a3b8;outline-offset:-.1mm':''}}
.lb:after{content:"";position:absolute;right:-9mm;bottom:-11mm;width:24mm;height:24mm;border-radius:50%;border:3mm solid ${t[2]};opacity:.14}
.sisi{position:absolute;left:0;top:0;bottom:0;width:24mm;background:linear-gradient(160deg,${t[2]},${t[1]} 70%);text-align:center}
.sisi i{position:absolute;top:0;bottom:0;right:-1.6mm;width:1.6mm;background:${t[3]}}
.lg{width:18mm;height:18mm;margin:2.8mm auto 0;border-radius:50%;background:#fff;border:.7mm solid ${t[3]};display:flex;align-items:center;justify-content:center}.lg img{width:12mm;height:12mm;object-fit:contain}
.sisi b{display:block;margin-top:1.4mm;color:#fff;font:700 8pt PF,serif;letter-spacing:1.2mm;padding-left:1.2mm}
.isi{position:absolute;left:28mm;right:2.5mm;top:2.2mm;bottom:2mm;display:flex;flex-direction:column;justify-content:space-between;z-index:1}
.sek{font-size:6.8pt;font-weight:700;color:${t[1]};letter-spacing:.2mm;text-transform:uppercase;white-space:nowrap;overflow:hidden;padding-right:4mm}
.nama{font-family:PF,serif;font-weight:700;line-height:1.3;white-space:nowrap;overflow:hidden;height:6mm;display:flex;align-items:center}
.garis{height:.6mm;width:100%;background:linear-gradient(90deg,${t[3]},${t[2]} 55%,transparent)}
.dt{display:flex;gap:3mm;font-size:7.5pt}.dt b{font-weight:700}
.bw{display:flex;gap:2mm;align-items:center;font-size:7pt;font-weight:600}.kls{background:${t[1]};color:#fff;border-radius:3mm;padding:.3mm 2.5mm;font-weight:700}
em{position:absolute;right:2.2mm;top:1.4mm;font-style:normal;font-size:9pt;color:${t[3]}}
@media screen{html{background:#cbd5e1}.hal{margin:12px auto;box-shadow:0 4px 18px #0004}}
</style><body>${lembar.join('')}</body></html>`}
function lihat(){const f=$('#pv-label');if(!f)return;f.onload=()=>{const d=f.contentDocument;d.body.style.zoom=Math.min(1,(f.clientWidth-30)/813)};f.srcdoc=dokumen();
 const n=daftar().length,el=$('#lb-info');if(el)el.textContent=`${n} label · ${Math.ceil((n+ukur().mulai-1)/20)} lembar F4`}
function cetakLabel(){const f=document.createElement('iframe');f.style.cssText='position:fixed;right:0;bottom:0;width:0;height:0;border:0';
 f.onload=()=>setTimeout(async()=>{await f.contentDocument.fonts.ready;f.contentWindow.focus();f.contentWindow.print();setTimeout(()=>f.remove(),120000)},400);f.srcdoc=dokumen();document.body.appendChild(f)}
V.Label=function(){if(siapa!='semua'&&!D.siswa[+siapa])siapa='semua';const u=ukur();
 const num=(k,l,min,max,step)=>`<label>${l}<br><input type="number" data-lb="${k}" value="${u[k]}" min="${min}" max="${max}" step="${step}" style="width:100%"></label>`;
 setTimeout(()=>{lihat();$('#xp').style.display=$('#xx').style.display='none'});
 return `<div class="card"><h3>Label Rapor · F4 · 90 × 30 mm · 2 × 10</h3><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px">
<label>Desain<br><select data-lb="tema" style="width:100%">${Object.entries(TEMA).map(([k,v])=>`<option value="${k}" ${k==o.tema?'selected':''}>${v[0]}</option>`).join('')}</select></label>
<label>Siswa<br><select data-lb="siapa" style="width:100%"><option value="semua">Semua siswa</option>${D.siswa.map((s,i)=>`<option value="${i}" ${String(i)===siapa?'selected':''}>${i+1}. ${esc(s[0])}</option>`).join('')}</select></label>
${num('mulai','Mulai dari label ke-',1,20,1)}${num('atas','Margin atas (mm)',0,30,0.5)}${num('kiri','Margin kiri (mm)',0,35,0.5)}${num('jx','Jarak antar kolom (mm)',0,35,0.5)}${num('jy','Jarak antar baris (mm)',0,3,0.5)}</div>
<p style="margin:12px 0"><label><input type="checkbox" data-lb="garis" ${o.garis?'checked':''}> Garis potong</label></p>
<p><button class="p" id="lb-cetak">🏷️ Cetak / Simpan PDF</button> <button id="lb-reset">Ukuran bawaan</button> <b id="lb-info"></b></p>
<small>Di jendela cetak pilih kertas 215 × 330 mm, skala 100%, margin "Tidak ada". Coba dulu di kertas biasa, lalu cocokkan dengan kertas label.</small></div>
<iframe id="pv-label" title="Pratinjau label" style="width:100%;height:640px;border:1px solid #dbe6ea;border-radius:14px;background:#cbd5e1"></iframe>`};
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.lb;if(!k)return;if(k=='siapa')siapa=e.target.value;else{o[k]=k=='garis'?e.target.checked:e.target.value;simpanO()}
 if(k!='siapa'&&k!='tema'&&k!='garis'){const u=ukur();document.querySelectorAll('input[type=number][data-lb]').forEach(x=>x.value=u[x.dataset.lb])}lihat()});
document.addEventListener('click',e=>{if(e.target.id=='lb-cetak')cetakLabel();if(e.target.id=='lb-reset'){o=Object.assign({},AWALAN,{tema:o.tema});simpanO();draw()}});
})();

/* Kalender Pendidikan Kabupaten Bekasi: semester 1 mengikuti surat Kadisdik Kab. Bekasi 400.3.11.1/5745/Disdik/VI/2026; semester 2 masih pedoman Jawa Barat. Hanya menampilkan; tidak menyentuh nilai atau rumus.
   Sumber 2026/2027: SE Kadisdik Jabar No. 30234/PK.02.01.05/PSMA; ASAS dan ASAT dari ringkasan media.
   Tahun baru: tambahkan satu kunci lagi, format [mulai, selesai, kegiatan, jenis]. */
(()=>{
const KALDIK={'2026/2027':[
['2026-07-01','2026-07-14','Libur sebelum masuk sekolah','l'],
['2026-07-02','2026-07-03','O2SN tingkat provinsi','i'],
['2026-07-11','2026-07-12','Lomba Debat Bahasa Indonesia (LDBI) tingkat provinsi','i'],
['2026-07-13','2026-07-18','FLS3N Pendidikan Khusus nasional (perkiraan)','i'],
['2026-07-14','','Penyelarasan kurikulum SMK','i'],
['2026-07-15','','Hari pertama masuk sekolah','k'],
['2026-07-15','2026-07-21','MPLS (15–17 dan 20–21 Juli)','k'],
['2026-07-26','2026-08-01','LKS Pendidikan Menengah nasional','i'],
['2026-07-27','2026-07-29','OSN Pendidikan Menengah tingkat provinsi','i'],
['2026-08-01','2026-08-31','Imunisasi SD/MI (kelas 1, 2, 5, 6)','i'],
['2026-08-03','2026-08-08','LKS Pendidikan Khusus nasional','i'],
['2026-08-03','2026-08-31','Sulingjar (kepala sekolah dan guru)','i'],
['2026-08-08','','FLS3N SMA/SMK tingkat provinsi','i'],
['2026-08-14','','Hari Pramuka','k'],
['2026-08-17','2026-08-23','O2SN Pendidikan Dasar nasional','o'],
['2026-08-25','','Libur Maulid Nabi Muhammad SAW','n'],
['2026-08-25','2026-08-31','OSN Pendidikan Dasar nasional','o'],
['2026-08-31','2026-09-06','Lomba Debat Indonesia Pendidikan Menengah nasional','i'],
['2026-09-07','2026-09-12','FIKSI Pendidikan Menengah nasional','i'],
['2026-09-07','2026-09-12','O2SN Pendidikan Khusus nasional','i'],
['2026-09-07','2026-09-13','O2SN Pendidikan Menengah nasional','i'],
['2026-09-14','2026-09-20','OSN Pendidikan Menengah nasional','i'],
['2026-09-24','2026-09-30','OPSI Pendidikan Menengah nasional','i'],
['2026-09-28','2026-10-03','FLS3N Pendidikan Dasar nasional','o'],
['2026-10-05','2026-10-10','FLS3N Pendidikan Menengah nasional','i'],
['2026-10-20','2026-10-31','Gala Siswa Indonesia (GSI) Pendidikan Dasar nasional','o'],
['2026-10-26','2026-11-08','TKA SMA/SMK/MA gelombang 1 dan 2','i'],
['2026-11-01','2026-11-30','Imunisasi SD/MI (kelas 1, 2, 5, 6)','i'],
['2026-11-09','2026-12-11','Uji Kompetensi Keahlian SMK','i'],
['2026-11-16','2026-11-29','TKA susulan SMA/SMK/MA','i'],
['2026-11-21','','Gelar Aksi Karakter Siswa tingkat provinsi','i'],
['2026-11-25','','Hari Guru Nasional','k'],
['2026-11-30','2026-12-11','Asesmen Sumatif Akhir Semester 1','a'],
['2026-12-03','','Hari Disabilitas Internasional','i'],
['2026-12-23','','Penetapan dan pembagian rapor semester 1','r'],
['2026-12-24','','Cuti bersama Natal','n'],
['2026-12-28','2027-01-08','Libur semester 1','l'],['2027-01-11','','Hari pertama masuk semester 2','k'],
['2027-02-08','2027-02-12','Libur awal Ramadan 1448 H (perkiraan)','l'],['2027-03-08','2027-03-19','Libur Idul Fitri 1448 H (perkiraan)','l'],
['2027-06-07','2027-06-18','Asesmen Sumatif Akhir Tahun (perkiraan)','a'],['2027-06-25','','Penetapan dan pembagian rapor semester 2','r'],
['2027-06-28','2027-07-09','Libur akhir tahun ajaran','l']]};
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const tg=s=>{const[y,m,d]=s.split('-');return +d+' '+BL[m-1]+' '+y},W={k:'#1a6fc2',a:'#c9660d',r:'#6a2fc4',l:'#0b8f5a'};
const kini=()=>new Date().toLocaleDateString('sv-SE');
let pilih='';
const J={r:['📜','Pembagian rapor','#7c3aed',4],l:['🏖️','Libur sekolah','#059669',3],n:['🎉','Libur nasional','#dc2626',5],a:['✏️','Asesmen','#ea580c',2],k:['🎒','Kegiatan sekolah','#2563eb',1],o:['🏆','Lomba jenjang dasar','#db2777',0],i:['ℹ️','Info lain (tanpa warna)','#64748b',-1]};
/* libur nasional bertanggal tetap saja; libur yang tanggalnya berpindah tiap tahun tidak ditebak */
const TETAP={'08-17':'HUT RI (siswa hadir upacara)','12-25':'Hari Raya Natal','01-01':'Tahun Baru Masehi','05-01':'Hari Buruh','06-01':'Hari Lahir Pancasila'};
const CSS=`<style>.kd-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.kd-b{border-radius:16px;overflow:hidden;background:#fff;color:#0f172a;box-shadow:0 4px 14px #0002;transition:transform .2s}.kd-b:hover{transform:translateY(-4px)}
.kd-b h4{margin:0;padding:8px;text-align:center;color:#fff}.kd-t{display:grid;grid-template-columns:repeat(7,1fr);gap:3px;padding:8px;text-align:center;font-size:12px}
.kd-t button{border:0;background:#f1f5f9;border-radius:9px;height:40px;padding:0;color:#0f172a;font:inherit;line-height:1.15}.kd-t button.e{color:#fff;font-weight:700;cursor:pointer}
.kd-t button.h{outline:3px solid #facc15;animation:kd 1.2s infinite alternate}@keyframes kd{to{transform:scale(1.15)}}
.kd-c{display:inline-block;color:#fff;border-radius:99px;padding:4px 12px;margin:3px}@media(prefers-reduced-motion:reduce){.kd-t button.h{animation:none}.kd-b{transition:none}}</style>`;
const agenda=(a,d)=>{const w=new Date(d+'T00:00').getDay(),out=a.filter(([m,s,n,j])=>d>=m&&d<=(s||m)&&('loin'.includes(j)||(w%6!=0))).map(x=>[x[2],x[3]]);
if(TETAP[d.slice(5)])out.push([TETAP[d.slice(5)],'n']);return out.sort((x,y)=>J[y[1]][3]-J[x[1]][3])};
const bulan=(a,y,m,h)=>{const awal=new Date(y,m,1).getDay(),akhir=new Date(y,m+1,0).getDate(),ket=[];let sel='<span></span>'.repeat(awal);
for(let i=1;i<=akhir;i++){const d=`${y}-${String(m+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`,e=agenda(a,d),j=e[0]&&e[0][1]!='i'&&J[e[0][1]],merah=(awal+i-1)%7==0;
e.forEach(x=>{let k=ket.find(z=>z[0]==x[0]);k?k[3]=i:ket.push([x[0],x[1],i,i])});
sel+=`<button type="button" class="${j?'e':''} ${d==h?'h':''}" style="${j?'background:'+j[2]:merah?'color:#dc2626;font-weight:700':''}" data-kd="${tg(d)}: ${e.map(x=>x[0]).join(', ')||(merah?'Hari Minggu':'Tidak ada agenda')}">${i}${j?'<br>'+j[0]:''}</button>`}
return `<div class="kd-b"><h4 style="background:hsl(${m*30},65%,38%)">${BL[m]} ${y}</h4><div class="kd-t">${['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map((x,i)=>`<b style="${i?'':'color:#dc2626'}">${x}</b>`).join('')}${sel}</div>
<div style="padding:0 10px 10px;font-size:12px">${ket.map(([n,j,p,q])=>`<div>${J[j][0]} <b style="color:${J[j][2]}">${p}${q>p?'–'+q:''}</b> ${n}</div>`).join('')}</div></div>`};
V.Kaldik=()=>{const h=kini(),th=Object.keys(KALDIK),y=+h.slice(0,4)-(+h.slice(5,7)<7?1:0),jalan=y+'/'+(y+1);
const p=pilih||(KALDIK[jalan]?jalan:th[th.length-1]),a=KALDIK[p],next=a.find(x=>x[0]>h&&x[3]!='i'),y0=+p.slice(0,4);
return `${CSS}<div class="card"><h3>📅 Kalender Pendidikan Kabupaten Bekasi</h3>
<label>Tahun pelajaran <select id="kdth">${th.map(t=>`<option ${t==p?'selected':''}>${t}</option>`).join('')}</select></label>
${KALDIK[jalan]?'':`<p><b>Kalender ${jalan} belum dimasukkan.</b></p>`}
${next?`<p>⏳ <b>${Math.round((Date.parse(next[0])-Date.parse(h))/864e5)} hari lagi:</b> ${J[next[3]][0]} ${next[2]} (${tg(next[0])})</p>`:''}
<p>${Object.values(J).map(([i,n,c])=>`<span class="kd-c" style="background:${c}">${i} ${n}</span>`).join('')}</p>
<p id="kdi" aria-live="polite">👆 Ketuk tanggal untuk melihat keterangannya. Kotak bergaris kuning adalah hari ini.</p>
<div class="kd-g">${Array.from({length:12},(_,i)=>bulan(a,y0+(i>5),(i+6)%12,h)).join('')}</div>
<p><small>Semester 1: surat Disdik Kabupaten Bekasi No. 400.3.11.1/5745/Disdik/VI/2026. Semester 2: masih pedoman provinsi Jawa Barat. Libur nasional yang tanggalnya berpindah belum dicantumkan. Cocokkan dengan dokumen resmi Disdik Kabupaten Bekasi.</small></p></div>`};
document.addEventListener('click',e=>{const t=e.target.closest('[data-kd]');if(t)document.getElementById('kdi').textContent='📌 '+t.dataset.kd});
document.addEventListener('change',e=>{if(e.target.id=='kdth'){pilih=e.target.value;draw()}});
MENU[0].push(['Kaldik','Kalender Pendidikan','cal']);
})();

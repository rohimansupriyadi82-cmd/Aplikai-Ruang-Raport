/* Menu admin "Hari Efektif" & "Alokasi Jam". Muat SEBELUM rapi.js */
(()=>{
const LIBUR={"1": "2026-08-17 HUT Kemerdekaan RI\n2026-08-25 Maulid Nabi Muhammad SAW\n2026-12-24 Cuti bersama Natal\n2026-12-25 Hari Raya Natal", "2": "2027-02-05 Cuti bersama Imlek\n2027-02-06 Tahun Baru Imlek\n2027-02-08..2027-02-12 Libur awal Ramadan (perkiraan)\n2027-03-08..2027-03-19 Libur Idul Fitri (perkiraan)\n2027-03-25 Cuti bersama Wafat Yesus Kristus\n2027-03-26 Wafat Yesus Kristus\n2027-05-01 Hari Buruh\n2027-05-06 Kenaikan Yesus Kristus\n2027-05-17 Idul Adha\n2027-05-18 Cuti bersama Idul Adha\n2027-05-19 Cuti bersama Waisak\n2027-05-20 Hari Raya Waisak\n2027-06-01 Hari Lahir Pancasila"},MP=[["Pendidikan Agama dan Budi Pekerti", [3, 3, 3, 3, 3, 3]], ["Pendidikan Pancasila", [4, 4, 4, 4, 4, 4]], ["Bahasa Indonesia", [7, 8, 6, 6, 6, 6]], ["Matematika", [4, 5, 5, 5, 5, 5]], ["IPAS", [0, 0, 5, 5, 5, 5]], ["PJOK", [3, 3, 3, 3, 3, 3]], ["Seni dan Budaya", [3, 3, 3, 3, 3, 3]], ["Bahasa Inggris", [0, 0, 2, 2, 2, 2]], ["Bahasa Sunda", [2, 2, 2, 2, 2, 2]]];
NAV.splice(NAV.findIndex(n=>n[0]==='CETAK DOKUMEN'),0,['PENGATURAN GURU'],['efektif','Hari Efektif','📅'],['alok','Alokasi Jam','⏰']);
/* urutan pola = urutan mapel di MP */
const POLA=[/agama|pai/i,/pancasila|ppkn/i,/indonesia|b\.? ?indo/i,/matematika|mtk/i,/ipas/i,/pjok|olahraga/i,/seni|sbdp/i,/inggris/i,/sunda/i];
const sel=(n,i)=>document.querySelector(`[data-m="${MP[n][0]}"][data-k="${i}"]`);
const tingkat=k=>{const m=String(k).toUpperCase().replace(/KELAS|\s/g,'').match(/^(VI|IV|V|III|II|I|[1-6])/);return m?(+m[1]||['I','II','III','IV','V','VI'].indexOf(m[1])+1):0};
const hitung=isi=>POLA.map(p=>isi.filter(v=>p.test(v)).length);
let jdw=[];
/* bandingkan jadwal tiap rombel dengan angka yang sedang ada di tabel atas */
function cek(){const d=$('#alc');if(!d)return;const ada=jdw.filter(j=>j.t&&j.isi.length),tanpa=jdw.filter(j=>!ada.includes(j)&&!j.galat).map(j=>j.k),rusak=jdw.filter(j=>j.galat);
 const lain=[...new Set(ada.flatMap(j=>j.isi).filter(v=>!POLA.some(p=>p.test(v))))];
 const tanda=(a,w)=>!a&&!w?'<td class="c">-</td>':`<td class="c"><span class="tg ${a<w?'r':a>w?'w':''}">${a===w?'✅':a<w?'Kurang '+(w-a):'Lebih '+(a-w)}</span><br><small>${a} dari ${w} JP</small></td>`;
 d.innerHTML='<h3>Cek Selisih Jadwal</h3>'+(ada.length?`<div class="tw"><table><thead><tr><th>Mata Pelajaran</th>${ada.map(j=>`<th class="c">${esc(j.k)}</th>`).join('')}</tr></thead><tbody>${MP.map(([n],m)=>`<tr><td>${esc(n)}</td>${ada.map(j=>tanda(hitung(j.isi)[m],+sel(m,j.t-1).value||0)).join('')}</tr>`).join('')}</tbody></table></div>`:'<p>Belum ada jadwal yang terisi.</p>')+
  (rusak.length?`<p class="err">Gagal dibaca: ${esc(rusak.map(j=>j.k).join(', '))} (${esc(rusak[0].galat)})</p>`:'')+(tanpa.length?`<p>Belum ada jadwal: ${esc(tanpa.join(', '))}</p>`:'')+(lain.length?`<p>Isi jadwal yang tidak dihitung: ${esc(lain.join(', '))}</p>`:'')}
/* semua rombel diminta bersamaan; tiap hasil langsung ditampilkan */
const batas=p=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('server tidak menjawab dalam 45 detik')),45000))]);
const lapor=t=>{const d=$('#alc');if(d&&!jdw.length)d.textContent=t};
async function muatJadwal(){lapor('Mengambil daftar kelas…');
 const kl=(R||await batas(ringkas())).kelas.map(x=>x.kelas),h=[];let n=0;lapor('Membaca jadwal 0 dari '+kl.length+' kelas…');
 await Promise.all(kl.map(async(k,i)=>{try{const r=await batas(call('j_muat',{kelas:k}));h[i]={k,t:tingkat(k),isi:(r.baris||[]).flatMap(r=>r.slice(1,7)).map(v=>String(v||'').trim()).filter(Boolean)}}catch(x){h[i]={k,t:tingkat(k),isi:[],galat:x.message}}
  n++;if(pg!=='alok')return;jdw=h.filter(Boolean);cek();const d=$('#alc');if(d&&n<kl.length)d.insertAdjacentHTML('beforeend','<p>Membaca jadwal '+n+' dari '+kl.length+' kelas…</p>')}));
 if(!kl.length)lapor('Belum ada kelas.')}
/* hanya mengisi tabel; tersimpan setelah Admin menekan Simpan */
async function otomatis(b){b.disabled=true;try{await muatJadwal();if(pg!=='alok')return;const pakai=[],kosong=[];
 for(let t=1;t<=6;t++){const j=jdw.find(j=>j.t===t&&hitung(j.isi).some(Boolean));if(!j){kosong.push(t);continue}hitung(j.isi).forEach((v,n)=>{if(v)sel(n,t-1).value=v});pakai.push(j.k)}
 cek();$('#alh').textContent=(pakai.length?'Terisi dari jadwal: '+pakai.join(', ')+'. ':'Belum ada jadwal yang bisa dibaca. ')+(kosong.length?'Tingkat tanpa jadwal (angka tidak diubah): '+kosong.join(', ')+'. ':'')+'Mapel yang tidak ada di jadwal juga tidak diubah. Periksa dulu, lalu klik Simpan.'}
 catch(x){toast(x.message,1)}finally{b.disabled=false}}
const muat=async()=>(await call('p_muat')).atur||{};
/* baca ulang dulu, supaya menu yang satu tidak menimpa isian menu yang lain */
const simpan=async(b,isi)=>{b.disabled=true;try{await call('p_simpan',{atur:{...await muat(),...isi}});toast('Tersimpan. Guru melihatnya saat membuka menu.')}catch(x){toast(x.message,1)}b.disabled=false};
PG.efektif=async()=>{const a=await muat();if(pg!=='efektif')return;
 $('#m').innerHTML=head('Hari Efektif','Jumlah hari sekolah dan daftar libur untuk semua guru.','<button class="pr" id="hes">💾 Simpan</button>')+
 `<div class="card"><p><b>Hari sekolah</b> <select id="hehs"><option value="6">6 hari</option><option value="5">5 hari</option></select></p><p>Satu libur per baris: <code>2026-08-17 Keterangan</code> atau <code>2027-03-08..2027-03-19 Keterangan</code></p>`+
 [1,2].map(s=>`<h3>Libur semester ${s}</h3><textarea id="hel${s}" rows="10" style="width:100%">${esc(a.libur?.[s]??LIBUR[s])}</textarea>`).join('')+'</div>';
 $('#hehs').value=a.hs||6;
 $('#hes').onclick=e=>{const l={1:$('#hel1').value,2:$('#hel2').value},salah=(l[1]+'\n'+l[2]).split('\n').find(x=>x.trim()&&!/^\d{4}-\d\d-\d\d(\.\.\d{4}-\d\d-\d\d)?\s+\S/.test(x.trim()));
  if(salah)return toast('Format tanggal salah: '+salah,1);simpan(e.target,{hs:+$('#hehs').value,libur:l})}};
PG.alok=async()=>{const a=await muat();if(pg!=='alok')return;
 $('#m').innerHTML=head('Alokasi Jam','Jumlah jam pelajaran (JP) per minggu tiap kelas.','<button class="gh" id="alo">⚡ Isi Otomatis dari Jadwal</button><button class="gh" id="alw">↺ Angka Awal</button><button class="pr" id="als">💾 Simpan</button>')+
 '<p id="alh">Isi manual di tabel, atau isi otomatis dari Jadwal Pelajaran.</p>'+
 `<div class="tw"><table><thead><tr><th>Mata Pelajaran</th>${['I','II','III','IV','V','VI'].map(k=>`<th class="c">${k}</th>`).join('')}</tr></thead><tbody>${MP.map(([n,v])=>`<tr><td>${esc(n)}</td>${v.map((x,i)=>`<td class="c"><input class="n" type="number" min="0" max="20" data-m="${esc(n)}" data-k="${i}" value="${esc(a.jp?.[n]?.[i]??x)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="card" id="alc" style="margin-top:18px">Memeriksa jadwal…</div>`;
 if(jdw.length)cek();$('#m .tw').oninput=()=>{if(jdw.length)cek()};muatJadwal().catch(x=>{const d=$('#alc');if(d)d.textContent='Jadwal belum bisa dibaca: '+x.message});
 $('#alo').onclick=e=>otomatis(e.target);
 $('#alw').onclick=()=>{MP.forEach(([,v],n)=>v.forEach((x,i)=>sel(n,i).value=x));if(jdw.length)cek();$('#alh').textContent='Angka awal dikembalikan. Klik Simpan untuk memakainya.'};
 $('#als').onclick=e=>{const jp={};document.querySelectorAll('[data-m]').forEach(x=>(jp[x.dataset.m]??=[])[x.dataset.k]=+x.value||0);simpan(e.target,{jp})}};
/* ===== BUAT JADWAL (otomatis & manual). Menyimpan lewat j_simpan yang sama dengan menu Jadwal Pelajaran ===== */
const NM=['Pend. Agama','Pancasila','B. Indonesia','Matematika','IPAS','PJOK','Seni Budaya','B. Inggris','B. Sunda'],HR=['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
NAV.splice(NAV.findIndex(n=>n[0]==='CETAK DOKUMEN'),0,['buatjdw','Buat Jadwal','🪄']);
/* rapi.js memindahkan menu jadwal ke kelompok lain; susul setelah semua script termuat */
addEventListener('DOMContentLoaded',()=>{const i=NAV.findIndex(n=>n[0]==='buatjdw'),x=NAV.splice(i,1)[0],j=NAV.findIndex(n=>n[0]==='jadwal');NAV.splice(j<0?i:j,0,x);if(U&&$('#nv').children.length)nav()});
const jam=m=>String(m/60|0).padStart(2,'0')+'.'+String(m%60).padStart(2,'0');
/* JP disebar rata per hari, mapel dipasang 2 JP berurutan, PJOK di jam awal */
function susun(jp,hari,mulai,ist,kosongkan){
 const T=jp.reduce((a,x)=>a+x[1],0),sisa=Array.from({length:6},(_,d)=>d<hari?Math.floor(T/hari)+(d<T%hari?1:0):0),maks=Math.max(...sisa),isi=sisa.map(()=>[]);
 const blok=[];jp.forEach(([n,j])=>{if(n==='PJOK'){if(j)blok.push([n,j])}else{for(;j>1;j-=2)blok.push([n,2]);if(j)blok.push([n,1])}});
 blok.sort((a,b)=>(b[0]==='PJOK')-(a[0]==='PJOK')||b[1]-a[1]);
 const pasang=(n,j)=>{let d=-1;for(let i=0;i<hari;i++)if(sisa[i]>=j&&(d<0||(isi[d].includes(n)-isi[i].includes(n)||sisa[i]-sisa[d])>0))d=i;
  if(d<0){for(;j;j--)pasang(n,1);return}sisa[d]-=j;while(j--)isi[d].push(n)};
 blok.forEach(b=>pasang(...b));
 const rows=[];let t=mulai;for(let s=0;s<maks;s++){rows.push([jam(t)+'-'+jam(t+=35),...isi.map(h=>kosongkan?'':h[s]||'')]);if(ist&&s%3===2&&s<maks-1)rows.push([jam(t)+'-'+jam(t+=ist),...HR.map((_,d)=>d<hari?'Istirahat':'')])}
 return rows}
const rentang=w=>{const m=String(w||'').match(/(\d\d?)[.:](\d\d)\s*[-–]\s*(\d\d?)[.:](\d\d)/);return m?[m[1]*60+ +m[2],m[3]*60+ +m[4]]:null};
const POLAG={'Pend. Agama':POLA[0],PJOK:POLA[5],'B. Inggris':POLA[7],'B. Sunda':POLA[8]};
/* bentrok = mapel guru yang sama, hari sama, jamnya beririsan dengan kelas lain */
function bentrok(data,lain,guru){const h=[];data.forEach((r,i)=>{const a=rentang(r[0]);if(!a)return;for(let j=1;j<7;j++)for(const n of guru){if(!POLAG[n].test(r[j]||''))continue;
 const kl=lain.filter(l=>l.baris.some(x=>{const b=rentang(x[0]);return b&&a[0]<b[1]&&b[0]<a[1]&&POLAG[n].test(x[j]||'')})).map(l=>l.k);if(kl.length)h.push({i,j,n,kl})}});return h}
/* acak urutan pelajaran tiap hari dan pertukaran hari, ambil yang bentroknya paling sedikit */
function hindari(rows,lain,guru,hari){const acak=a=>a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(v=>v[1]),slot=rows.map((r,i)=>r.includes('Istirahat')?-1:i).filter(i=>i>=0);
 const blok=Array.from({length:hari},(_,d)=>{const b=[];slot.forEach(i=>{const v=rows[i][d+1];if(!v)return;const p=b[b.length-1];p&&p[0]===v?p.push(v):b.push([v])});return b});
 let baik=rows,n=bentrok(rows,lain,guru).length;for(let k=0;k<600&&n;k++){const hr=acak(blok).map(b=>acak(b).flat()),c=rows.map(r=>[...r]);slot.forEach((i,s)=>hr.forEach((h,d)=>c[i][d+1]=h[s]||''));const m=bentrok(c,lain,guru).length;if(m<n){n=m;baik=c}}return baik}
const BIASA=['Upacara Bendera','Senam Anak Indo. Hebat','Senam Anak Indo. Hebat','Senam Anak Indo. Hebat','Shalat Dhuha','Pramuka/Paskibra'];
/* baris jam: 35 menit, lalu 15 menit, lalu 8 x 35 menit */
const MAPEL=[...NM,'Kokurikuler','Koding/KA','Literasi','Istirahat','Upacara Bendera','Senam Anak Indo. Hebat','Shalat Dhuha','Pramuka/Paskibra'];
const jamShift=(rows,mulai)=>{let t=mulai;rows.forEach((r,i)=>r[0]=jam(t)+'-'+jam(t+=i===1?15:35));return rows};
const pilih=(v,i,j)=>`<select data-i="${i}" data-j="${j}" title="${esc(v)}" style="width:100%;padding:8px 4px;font-size:13px">${['',...MAPEL,...(v&&!MAPEL.includes(v)?[v]:[]),'Lainnya…'].map(o=>`<option${o===v?' selected':''}>${esc(o)}</option>`).join('')}</select>`;
PG.buatjdw=async()=>{const [a,r]=[await muat(),R||await ringkas()];if(pg!=='buatjdw')return;let data=[],ubah=false,kls='',lain=[];
 $('#m').innerHTML=head('Buat Jadwal','1 JP = 35 menit. Susun otomatis atau isi manual, lalu simpan.','<button class="pr" id="bs" disabled>💾 Simpan Jadwal</button>')+
 `<div class="card"><p>Kelas <select id="bk2">${r.kelas.map(k=>`<option>${esc(k.kelas)}</option>`).join('')}</select> Waktu <select id="bs2"><option value="06:30">Kelas Pagi</option><option value="12:30">Kelas Siang</option></select> Mulai <input id="bm" type="time" value="06:30"> <select id="bh"><option value="6">6 hari</option><option value="5">5 hari</option></select></p>
 <p><label><input type="checkbox" id="bko" checked> Sertakan Kokurikuler</label> · Maksimal <input id="bx" type="number" min="20" max="48" value="36" style="width:75px"> JP per minggu</p>
 <p>Diajar satu guru mapel untuk semua kelas: ${Object.keys(POLAG).map(n=>`<label><input type="checkbox" class="bgr" value="${n}" ${n==='Pend. Agama'||n==='PJOK'?'checked':''}> ${n}</label>`).join(' ')}</p><p><button class="pr" id="ba">⚡ Susun Otomatis</button> <button class="gh" id="bn">✍️ Kosongkan untuk Isi Manual</button> <button class="gh" id="bl">↺ Muat yang Tersimpan</button> <button class="gh" id="bj">🕒 Terapkan Jam Pagi/Siang</button></p><p>Kelas paralel <select id="bsl"></select> <button class="gh" id="bsb">📋 Salin Jadwalnya</button></p><p id="bt"></p><div id="bb"></div><datalist id="bd">${[...NM,'Kokurikuler','Upacara','Istirahat','Pramuka'].map(n=>`<option value="${n}">`).join('')}</datalist><div style="overflow-x:auto" id="bg"></div></div>`;
 $('#bh').value=a.hs||6;
 const tk=()=>tingkat($('#bk2').value),target=()=>{const t=tk(),l=MP.map(([n,v],m)=>[NM[m],+(a.jp?.[n]?.[t-1]??v[t-1])||0]);
  if($('#bko').checked)l.push(['Kokurikuler',Math.max(0,Math.min(l.slice(0,7).filter(x=>x[1]).length,(+$('#bx').value||36)-l.reduce((s,x)=>s+x[1],0)))]);return l};
 const guru=()=>[...document.querySelectorAll('.bgr:checked')].map(x=>x.value);
 const tanda=()=>{const b=bentrok(data,lain,guru());document.querySelectorAll('#bg input').forEach(x=>{const hit=b.some(c=>c.i==x.dataset.i&&c.j==x.dataset.j);x.style.background=hit?'#fecaca':'';x.title=hit?'Jam bentrok':''});
  $('#bb').innerHTML=b.length?`<div class="card err"><b>⚠️ Jam bentrok (${b.length})</b><br>${b.map(c=>esc(c.n+': '+HR[c.j-1]+' '+data[c.i][0]+' juga di kelas '+c.kl.join(', '))).join('<br>')}</div>`:'';return b.length};
 const info=()=>{if(!tk())return $('#bt').textContent='Tingkat kelas tidak dikenali dari namanya.';const l=target(),T=l.reduce((s,x)=>s+x[1],0),
  beda=l.filter(x=>x[1]).map(([n,w])=>{const c=data.flatMap(r=>r.slice(1,7)).filter(v=>v===n).length;return c===w?'':n+' '+(c<w?'kurang '+(w-c):'lebih '+(c-w))}).filter(Boolean);
  $('#bt').innerHTML=`<b>Kelas ${tk()<4?'rendah':'tinggi'} · target ${T} JP per minggu.</b> `+(data.length?beda.length?esc(beda.join(', '))+'.':'✅ Semua sesuai target.':'')+(T>(+$('#bx').value||36)?' ⚠️ Mapel wajib saja sudah melebihi batas.':'');tanda()};
 const gambar=()=>{$('#bg').innerHTML=data.length?`<table style="table-layout:fixed;min-width:1180px"><colgroup><col style="width:150px">${'<col>'.repeat(6)}</colgroup><thead><tr><th>Waktu</th>${HR.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${data.map((row,i)=>`<tr>${[0,1,2,3,4,5,6].map(j=>`<td>${j?pilih(row[j]||'',i,j):`<input data-i="${i}" data-j="0" value="${esc(row[0]||'')}" style="width:100%;padding:8px 6px;font-size:13px">`}</td>`).join('')}</tr>`).join('')}</tbody></table>`:'';$('#bs').disabled=!data.some(r=>r.slice(1).some(Boolean));info()};
 const awal=()=>{const[h,m]=($('#bm').value||'06:30').split(':');return h*60+ +m};
 const kosong10=()=>jamShift(Array.from({length:10},()=>Array(7).fill('')),awal());
 /* tulis ulang hanya kolom Waktu */
 const hitungJam=()=>{if(!data.length)return;jamShift(data,awal());ubah=true;gambar()};
 const buat=kosong=>{if(!tk())return info();const isiPel=data.some(r=>r.slice(1).some(Boolean));if(isiPel&&!confirm('Ganti isian di layar? Jadwal tersimpan baru berubah setelah Simpan.'))return;
  const hr=+$('#bh').value,lama=data[0]&&data[0].slice(1,7).some(Boolean)&&!data[0].slice(1,7).some(v=>POLA.some(x=>x.test(v||'')))?data[0]:null,baris=kosong10();
  HR.forEach((_,d)=>{if(d<hr){baris[0][d+1]=lama?lama[d+1]||'':BIASA[d];baris[1][d+1]='Literasi'}});
  if(!kosong){const p=susun(target(),hr,0,0,false),n=p.length,ist=n<=7,isi=p.map(r=>['',...r.slice(1)]);if(ist)isi.splice(3,0,['',...HR.map((_,d)=>d<hr?'Istirahat':'')]);
   while(isi.length<8)isi.push(Array(7).fill(''));const hasil=hindari(isi,lain,guru(),hr);baris.splice(2,baris.length-2,...hasil);jamShift(baris,awal());if(!ist)toast('Jam harian penuh, baris Istirahat tidak disisipkan. Pakai 6 hari atau isi manual.',1)}
  data=baris;ubah=true;gambar()};
 const buka=async()=>{const k=$('#bk2').value;data=[];$('#bg').textContent='Memuat…';$('#bs').disabled=true;try{const x=await call('j_muat',{kelas:k});if(k!==$('#bk2').value)return;const l=await Promise.all(r.kelas.map(c=>c.kelas).filter(c=>c!==k).map(async c=>({k:c,baris:(await call('j_muat',{kelas:c})).baris||[]})));if(k!==$('#bk2').value)return;lain=l;kls=x.kelas||k;const par=l.filter(c=>tingkat(c.k)&&tingkat(c.k)===tingkat(k)&&c.baris.some(r=>r.slice(1,7).some(v=>POLA.some(p=>p.test(v||'')))));
  $('#bsl').innerHTML=par.length?par.map(c=>`<option>${esc(c.k)}</option>`).join(''):'<option value="">belum ada jadwal</option>';$('#bsb').disabled=!par.length;data=x.baris||[];ubah=false;const w=data[0]&&rentang(data[0][0]);if(w){$('#bs2').value=w[0]>=660?'12:30':'06:30';$('#bm').value=$('#bs2').value}if(!data.length)data=kosong10();gambar()}catch(e){$('#bg').textContent=e.message;kls=''}};
 $('#bk2').onchange=()=>{if(ubah&&!confirm('Perubahan belum disimpan. Pindah kelas?')){$('#bk2').value=kls;return}buka()};
 $('#bsb').onclick=()=>{const c=lain.find(c=>c.k===$('#bsl').value);if(!c)return;if(data.some(r=>r.slice(1).some(Boolean))&&!confirm('Ganti isian di layar dengan jadwal kelas '+c.k+'?'))return;
  data=c.baris.map(r=>Array.from({length:7},(_,j)=>String(r[j]||'')));ubah=true;const n=bentrok(data,lain,guru()).length,a=data.findIndex(r=>r.slice(1).some(v=>POLA.some(p=>p.test(v))));
  if(n&&a>=0&&confirm(n+' jam guru mapel bentrok. Atur ulang urutannya? Mapel dan jumlah jam tetap, urutan hari/jam bisa berubah. Pilih Batal untuk menyalin persis.'))data=[...data.slice(0,a),...hindari(data.slice(a),lain,guru(),+$('#bh').value)];gambar()};
 $('#ba').onclick=()=>buat(false);$('#bn').onclick=()=>buat(true);$('#bl').onclick=()=>{if(!ubah||confirm('Buang perubahan di layar?'))buka()};$('#bko').onchange=$('#bx').oninput=info;$('#bj').onclick=hitungJam;$('#bm').onchange=hitungJam;$('#bs2').onchange=()=>{$('#bm').value=$('#bs2').value;hitungJam()};document.querySelectorAll('.bgr').forEach(x=>x.onchange=info);
 $('#bg').oninput=e=>{const d=e.target.dataset;let v=e.target.value;if(v==='Lainnya…'){v=(prompt('Tulis nama mapel/kegiatan:')||'').trim();data[d.i][d.j]=v;ubah=true;return gambar()}data[d.i][d.j]=v;ubah=true;$('#bs').disabled=false;info()};
 $('#bs').onclick=async e=>{const n=tanda();if(!confirm((n?'Masih ada '+n+' jam bentrok. ':'')+'Simpan? Jadwal lama kelas '+kls+' akan diganti.'))return;e.target.disabled=true;try{await call('j_simpan',{kelas:kls,baris:data.filter(r=>r.some(Boolean))});ubah=false;jdw=[];toast('✓ Jadwal tersimpan')}catch(x){toast(x.message,1)}e.target.disabled=false};
 if(r.kelas.length)await buka()};

})();

/* Menu "Ulang Tahun" guru & wali kelas. Sumber: kolom Tanggal Lahir di Daftar guru, cadangan 8 angka awal NIP. */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='foto')+1,0,['ultah','Ulang Tahun','🎂']);
const BLN=['jan','feb','mar','apr','mei','jun','jul','agu','sep','okt','nov','des'];
const tgl=(y,m,d)=>{const t=new Date(y,m-1,d);return y>1940&&y<new Date().getFullYear()-15&&t.getMonth()===m-1&&t.getDate()===d?t:null};
/* menerima 1984-12-18, 18/12/1984, 18-12-1984, 18 Desember 1984 */
const baca=v=>{const s=String(v||'').trim().toLowerCase();let m;
 if(m=s.match(/^(\d{4})-(\d\d?)-(\d\d?)/))return tgl(+m[1],+m[2],+m[3]);
 if(m=s.match(/^(\d\d?)[\/\-.](\d\d?)[\/\-.](\d{4})/))return tgl(+m[3],+m[2],+m[1]);
 if(m=s.match(/(\d\d?)\s+([a-z]+)\s+(\d{4})/)){const k=m[2].slice(0,3);return tgl(+m[3],BLN.indexOf(k==='may'?'mei':k==='aug'?'agu':k==='oct'?'okt':k==='dec'?'des':k)+1,+m[1])}return null};
const dariNip=n=>{const m=String(n||'').replace(/\s/g,'').match(/^(\d{4})(\d\d)(\d\d)\d{10}$/);return m?tgl(+m[1],+m[2],+m[3]):null};
const kunci=s=>String(s||'').toLowerCase().replace(/[^a-z]/g,'');
PG.ultah=async()=>{let catatan='';const [ak,g]=await Promise.all([call('a_akun'),call('a_baca',{tab:'GURU'}).catch(()=>{catatan='Daftar guru tidak bisa dibaca, jadi tanggal diambil dari NIP akun.';return{head:[],rows:[]}})]);if(pg!=='ultah')return;
 const kol=re=>(g.head||[]).findIndex(h=>re.test(String(h).trim())),iN=Math.max(kol(/^nama/i),0)||1,iP=kol(/^nip$/i),iT=kol(/^(tanggal|tgl\.?)\s*lahir/i),orang=[];
 (g.rows||[]).forEach(r=>{const nama=r.v[iN];if(nama)orang.push({nama,nip:String(iP>=0&&r.v[iP]||'').replace(/\s/g,''),lahir:iT>=0?baca(r.v[iT]):null,ket:'Guru'})});
 ak.akun.filter(a=>a.peran!=='Admin'||a.kelas).forEach(a=>{let o=orang.find(o=>(o.nip&&o.nip===String(a.nip))||kunci(o.nama)===kunci(a.nama));if(!o){o={nama:a.nama,nip:String(a.nip),lahir:null,ket:a.peran};orang.push(o)}o.nip=o.nip||String(a.nip);if(a.kelas)o.ket='Wali '+nk(a.kelas)});
 const n=new Date(),hari=new Date(n.getFullYear(),n.getMonth(),n.getDate()),ada=[],tanpa=[];
 orang.forEach(o=>{const l=o.lahir||dariNip(o.nip);if(!l)return tanpa.push(o.nama);let u=new Date(hari.getFullYear(),l.getMonth(),l.getDate());if(u<hari)u=new Date(hari.getFullYear()+1,l.getMonth(),l.getDate());ada.push({...o,l,u,sisa:Math.round((u-hari)/864e5),usia:u.getFullYear()-l.getFullYear()})});
 ada.sort((a,b)=>a.sisa-b.sisa);const f=(d,o)=>d.toLocaleDateString('id-ID',o),kini=ada.filter(o=>!o.sisa);
 $('#m').innerHTML=head('Ulang Tahun','Guru dan wali kelas, diurutkan dari yang paling dekat.')+
 (kini.length?`<div class="hero"><h2>🎉 Selamat ulang tahun!</h2><p>${kini.map(o=>esc(o.nama)+' ('+o.usia+' tahun)').join(', ')}</p></div>`:'')+(catatan?`<div class="card err">${catatan}</div>`:'')+
 `<div class="tw"><table><thead><tr><th>Nama</th><th>Tugas</th><th>Tanggal Lahir</th><th class="c">Usia nanti</th><th>Ulang tahun</th></tr></thead><tbody>${ada.map(o=>`<tr><td>${esc(o.nama)}</td><td>${esc(o.ket)}</td><td>${f(o.l,{day:'numeric',month:'long',year:'numeric'})}</td><td class="c">${o.usia}</td><td>${o.sisa?`${f(o.u,{day:'numeric',month:'long'})} <span class="tg ${o.sisa<=7?'w':''}">${o.sisa} hari lagi</span>`:'<span class="tg r">Hari ini 🎂</span>'}</td></tr>`).join('')||'<tr><td colspan="5" class="empty">Belum ada tanggal lahir.</td></tr>'}</tbody></table></div>`+
 (tanpa.length?`<p>Tanggal lahir belum ada: ${esc(tanpa.join(', '))}. Lengkapi kolom Tanggal Lahir di menu Guru.</p>`:'')};
})();

/* Unduh PDF / PNG di menu Jadwal Pelajaran, memakai desain yang sama dengan Cetak F4 */
(()=>{
const muatJs=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/'+u;s.onload=ok;s.onerror=()=>{s.remove();no(Error('Pustaka unduhan gagal dimuat. Periksa internet.'))};document.head.appendChild(s)});
/* ambil halaman cetak yang dibuat tombol Cetak F4 tanpa membuka dialog cetak */
const desain=()=>{let html='';document.body.appendChild=f=>{html=f.srcdoc;return f};try{$('#jp').onclick()}finally{delete document.body.appendChild}return html};
async function gambar(){const html=desain();if(!html)throw Error('Desain jadwal tidak terbaca.');
 if(!window.html2canvas)await muatJs('html2canvas/1.4.1/html2canvas.min.js');
 const f=document.createElement('iframe');f.style.cssText='position:fixed;left:-20000px;top:0;width:330mm;height:215mm;border:0';
 try{await new Promise(ok=>{f.onload=ok;f.srcdoc=html+'<style>body{position:relative;width:330mm;height:215mm;padding:8mm;background:#fff}.wm{position:absolute}.ist{background:#ffe9a8!important}</style>';document.body.appendChild(f)});
  const d=f.contentDocument;await d.fonts.ready;return await html2canvas(d.body,{scale:2,backgroundColor:'#fff',windowWidth:d.body.scrollWidth,windowHeight:d.body.scrollHeight})}finally{f.remove()}}
const unduh=async(b,jenis)=>{b.disabled=true;const t=b.textContent;b.textContent='Membuat…';try{const nama='Jadwal '+($('#jk').selectedOptions[0]?.text||'Kelas'),c=await gambar();
  if(jenis==='png'){const a=document.createElement('a');a.href=c.toDataURL('image/png');a.download=nama+'.png';a.click()}
  else{if(!window.jspdf)await muatJs('jspdf/2.5.1/jspdf.umd.min.js');const p=new jspdf.jsPDF({orientation:'landscape',unit:'mm',format:[330,215]});p.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,330,215);p.save(nama+'.pdf')}
 }catch(e){toast(e.message,1)}b.textContent=t;b.disabled=false};
const asli=PG.jadwal;if(asli)PG.jadwal=async function(){await asli.apply(this,arguments);const j=$('#jp');
 if(j&&!$('#upng'))for(const[jenis,label]of[['png','🖼️ Unduh PNG'],['pdf','📄 Unduh PDF']]){const b=document.createElement('button');b.type='button';b.className='gh';b.id='u'+jenis;b.textContent=label;b.onclick=()=>unduh(b,jenis);j.after(' ',b)}
 };
})();

/* nama wali kelas di tanda tangan jadwal: huruf kapital, gelar setelah koma tetap */
(()=>{const P=HTMLIFrameElement.prototype,d=Object.getOwnPropertyDescriptor(P,'srcdoc');
const kapital=h=>h.replace(/(<br>Wali Kelas<b>)([^<]*)/,(_,a,n)=>{const[x,...g]=n.split(',');return a+[x.toUpperCase(),...g].join(',')});
Object.defineProperty(P,'srcdoc',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,v);const h=d.get.call(this);if(h.includes('<title>Jadwal '))this.setAttribute('srcdoc',kapital(h))}});
})();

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
/* tandai PNG 300 DPI supaya dikenali berukuran F4 (330 x 215 mm) saat dicetak */
async function png300(c){const b=new Uint8Array(await(await new Promise(ok=>c.toBlob(ok,'image/png'))).arrayBuffer()),x=new Uint8Array(21),v=new DataView(x.buffer);
 v.setUint32(0,9);x.set([112,72,89,115],4);v.setUint32(8,11811);v.setUint32(12,11811);x[16]=1;let r=~0;for(let i=4;i<17;i++){r^=x[i];for(let k=0;k<8;k++)r=r>>>1^(0xedb88320&-(r&1))}v.setUint32(17,~r>>>0);
 return new Blob([b.subarray(0,33),x,b.subarray(33)],{type:'image/png'})}
/* digambar oleh browser sendiri (SVG), jadi jarak huruf sama dengan tampilan asli */
async function gambar(skala=2){const html=desain();if(!html)throw Error('Desain jadwal tidak terbaca.');
 const W=1247,H=813,L=Math.round(W*skala),T=Math.round(H*skala),doc=new DOMParser().parseFromString(html,'text/html'),st=doc.createElement('style');
 st.textContent='html{width:'+W+'px;height:'+H+'px;overflow:hidden}body{margin:0!important;box-sizing:border-box;width:'+W+'px!important;height:'+H+'px;padding:8mm!important;position:relative;font-family:"Segoe UI",Arial,sans-serif!important}.wm{position:absolute!important}td{overflow:hidden;overflow-wrap:anywhere;padding:.5mm 1mm!important;font-size:9.5pt}td i{font-size:11pt!important;margin-right:1mm!important}';doc.body.appendChild(st);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+L+'" height="'+T+'" viewBox="0 0 '+W+' '+H+'"><foreignObject width="'+W+'" height="'+H+'">'+new XMLSerializer().serializeToString(doc.documentElement)+'</foreignObject></svg>';
 const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('Gambar tidak bisa dibuat.'));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 const c=document.createElement('canvas');c.width=L;c.height=T;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,L,T);x.drawImage(img,0,0);return c}
const unduh=async(b,jenis)=>{b.disabled=true;const t=b.textContent;b.textContent='Membuat…';try{const nama='Jadwal '+($('#jk').selectedOptions[0]?.text||'Kelas'),c=await gambar(jenis==='png'?3898/(330*96/25.4):2);
  if(jenis==='png'){const a=document.createElement('a');a.href=URL.createObjectURL(await png300(c));a.download=nama+' F4.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
  else{if(!window.jspdf)await muatJs('jspdf/2.5.1/jspdf.umd.min.js');const p=new jspdf.jsPDF({orientation:'landscape',unit:'mm',format:[330,215]});p.addImage(c.toDataURL('image/jpeg',.95),'JPEG',0,0,330,215);p.save(nama+'.pdf')}
 }catch(e){toast(e.message,1)}b.textContent=t;b.disabled=false};
const asli=PG.jadwal;if(asli)PG.jadwal=async function(){await asli.apply(this,arguments);const j=$('#jp');
 if(j&&!$('#upng'))for(const[jenis,label]of[['png','🖼️ Unduh PNG F4'],['pdf','📄 Unduh PDF F4']]){const b=document.createElement('button');b.type='button';b.className='gh';b.id='u'+jenis;b.textContent=label;b.onclick=()=>unduh(b,jenis);j.after(' ',b)}
 };
})();

/* nama wali kelas di tanda tangan jadwal: huruf kapital, gelar setelah koma tetap */
(()=>{const P=HTMLIFrameElement.prototype,d=Object.getOwnPropertyDescriptor(P,'srcdoc');
const kapital=h=>h.replace(/(<br>Wali Kelas<b>)([^<]*)/,(_,a,n)=>{const[x,...g]=n.split(',');return a+[x.toUpperCase(),...g].join(',')});
Object.defineProperty(P,'srcdoc',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,v);const h=d.get.call(this);if(h.includes('<title>Jadwal '))this.setAttribute('srcdoc',kapital(h))}});
})();

/* Jadwal Pelajaran: mapel dipilih dari daftar, simpan otomatis, jam pagi/siang, salin kelas */
(()=>{
const MAPEL=['Pendidikan Agama Islam','Pendidikan Pancasila','Bahasa Indonesia','Matematika','Ilmu Pengetahuan Alam dan Sosial (IPAS)','PJOK','Seni Musik','Seni Rupa','Seni Teater','Seni Tari','Bahasa Sunda','Bahasa Inggris'],
 GIAT=['Istirahat','Upacara Bendera','Pembiasaan','Literasi','Kokurikuler','Senam Anak Indo. Hebat','Shalat Dhuha','Pramuka/Paskibra'];
const opsi=a=>a.map(v=>`<option>${esc(v)}</option>`).join('');
const isiSumber=()=>{const a=$('#jsl'),b=$('#jk');if(a&&b&&a.options.length!==b.options.length)a.innerHTML=b.innerHTML};
const daftar=()=>{isiSumber();document.querySelectorAll('#jt input[data-j]:not([data-j="0"])').forEach(x=>{const v=x.value,s=document.createElement('select');s.dataset.i=x.dataset.i;s.dataset.j=x.dataset.j;s.style.cssText='width:100%;min-width:150px';
 s.innerHTML=`<option value=""></option><optgroup label="Mata Pelajaran">${opsi(MAPEL)}</optgroup><optgroup label="Kegiatan">${opsi(GIAT)}</optgroup>${v&&!MAPEL.includes(v)&&!GIAT.includes(v)?`<optgroup label="Isian lama">${opsi([v])}</optgroup>`:''}`;s.value=v;x.replaceWith(s)})};
const isi=(i,j,v)=>{const e=document.querySelector(`#jt [data-i="${i}"][data-j="${j}"]`);if(!e)return;if(e.tagName==='SELECT'&&v&&![...e.options].some(o=>o.value===v))e.add(new Option(v,v));e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}))};
const baris=()=>new Set([...document.querySelectorAll('#jt [data-i]')].map(e=>e.dataset.i)).size;
let tunda;
const asli=PG.jadwal;if(!asli)return;
PG.jadwal=async function(){clearTimeout(tunda);await asli.apply(this,arguments);const t=$('#jt');
 if(t&&!$('#jsl')){new MutationObserver(daftar).observe(t,{childList:true,subtree:true});daftar();
  /* simpan sendiri 2 detik setelah perubahan terakhir */
  t.addEventListener('input',()=>{clearTimeout(tunda);tunda=setTimeout(()=>{if(pg==='jadwal'&&t.isConnected)$('#js').click()},2000)});
  $('#jk').addEventListener('change',()=>{if(tunda){clearTimeout(tunda);tunda=0}},true);
  t.parentElement.insertAdjacentHTML('beforebegin','<p><button class="gh" id="jpg">🌅 Jam Pagi</button> <button class="gh" id="jsg">🌇 Jam Siang</button> · Salin dari <select id="jsl"></select> <button class="gh" id="jsb">📋 Salin</button> <small>Perubahan tersimpan otomatis.</small></p>');
  const jamkan=m=>{const f=x=>String(x/60|0).padStart(2,'0')+'.'+String(x%60).padStart(2,'0');for(let i=0;i<baris();i++)isi(i,0,f(m)+'-'+f(m+=i===1?15:35))};
  $('#jpg').onclick=()=>jamkan(390);$('#jsg').onclick=()=>jamkan(750);
  $('#jsb').onclick=async e=>{const k=$('#jsl').value,tujuan=$('#jk').value;if(!k||k===tujuan)return toast('Pilih kelas lain sebagai sumber.',1);if(!confirm('Ganti jadwal '+nk(tujuan)+' dengan jadwal '+nk(k)+'?'))return;e.target.disabled=true;
   try{const b=(await call('j_muat',{kelas:k})).baris||[];if(!b.length)throw Error('Kelas itu belum punya jadwal.');if($('#jk')?.value!==tujuan)return;while(baris()<b.length){$('#jb').click()}daftar();
    for(let i=0;i<baris();i++)for(let j=0;j<7;j++)isi(i,j,String(b[i]?.[j]||''))}catch(x){toast(x.message,1)}e.target.disabled=false}}
 daftar()};
})();

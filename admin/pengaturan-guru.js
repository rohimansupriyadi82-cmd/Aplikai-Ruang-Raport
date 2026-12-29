/* Menu admin "Hari Efektif" & "Alokasi Jam". Muat SEBELUM rapi.js */
(()=>{
const LIBUR={"1": "2026-08-17 HUT Kemerdekaan RI\n2026-08-25 Maulid Nabi Muhammad SAW\n2026-12-24 Cuti bersama Natal\n2026-12-25 Hari Raya Natal", "2": "2027-02-05 Cuti bersama Imlek\n2027-02-06 Tahun Baru Imlek\n2027-02-08..2027-02-12 Libur awal Ramadan (perkiraan)\n2027-03-08..2027-03-19 Libur Idul Fitri (perkiraan)\n2027-03-25 Cuti bersama Wafat Yesus Kristus\n2027-03-26 Wafat Yesus Kristus\n2027-05-01 Hari Buruh\n2027-05-06 Kenaikan Yesus Kristus\n2027-05-17 Idul Adha\n2027-05-18 Cuti bersama Idul Adha\n2027-05-19 Cuti bersama Waisak\n2027-05-20 Hari Raya Waisak\n2027-06-01 Hari Lahir Pancasila"},MP=[["Pendidikan Agama dan Budi Pekerti", [3, 3, 3, 3, 3, 3]], ["Pendidikan Pancasila", [4, 4, 4, 4, 4, 4]], ["Bahasa Indonesia", [7, 8, 6, 6, 6, 6]], ["Matematika", [4, 5, 5, 5, 5, 5]], ["IPAS", [0, 0, 5, 5, 5, 5]], ["PJOK", [3, 3, 3, 3, 3, 3]], ["Seni dan Budaya", [3, 3, 3, 3, 3, 3]], ["Bahasa Inggris", [0, 0, 2, 2, 2, 2]], ["Bahasa Sunda", [2, 2, 2, 2, 2, 2]]];
NAV.splice(NAV.findIndex(n=>n[0]==='CETAK DOKUMEN'),0,['PENGATURAN GURU'],['efektif','Hari Efektif','📅'],['alok','Alokasi Jam','⏰']);
/* urutan pola = urutan mapel di MP */
const POLA=[/agama|pai/i,/pancasila|ppkn/i,/indonesia|b\.? ?indo/i,/matematika|mtk/i,/ipas/i,/pjok|olahraga/i,/seni|sbdp/i,/inggris/i,/sunda/i];
const sel=(n,i)=>document.querySelector(`[data-m="${MP[n][0]}"][data-k="${i}"]`);
const tingkat=k=>{const m=String(k).toUpperCase().replace(/KELAS|\s/g,'').match(/^(VI|IV|V|III|II|I|[1-6])/);return m?(+m[1]||['I','II','III','IV','V','VI'].indexOf(m[1])+1):0};
/* hanya mengisi tabel; tersimpan setelah Admin menekan Simpan */
async function otomatis(b){b.disabled=true;try{const kl=(await call('a_ringkas')).kelas.map(x=>x.kelas),pakai=[],kosong=[];
 for(let t=1;t<=6;t++){let ada=false;for(const k of kl.filter(k=>tingkat(k)===t)){const isi=((await call('j_muat',{kelas:k})).baris||[]).flatMap(r=>r.slice(1,7)).filter(Boolean),h=POLA.map(p=>isi.filter(v=>p.test(v)).length);
   if(pg!=='alok')return;if(h.some(Boolean)){h.forEach((j,n)=>{if(j)sel(n,t-1).value=j});pakai.push(k);ada=true;break}}
  if(!ada)kosong.push(t)}
 $('#alh').textContent=(pakai.length?'Terisi dari jadwal: '+pakai.join(', ')+'. ':'Belum ada jadwal yang bisa dibaca. ')+(kosong.length?'Tingkat tanpa jadwal (angka tidak diubah): '+kosong.join(', ')+'. ':'')+'Mapel yang tidak ada di jadwal juga tidak diubah. Periksa dulu, lalu klik Simpan.'}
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
 `<div class="tw"><table><thead><tr><th>Mata Pelajaran</th>${['I','II','III','IV','V','VI'].map(k=>`<th class="c">${k}</th>`).join('')}</tr></thead><tbody>${MP.map(([n,v])=>`<tr><td>${esc(n)}</td>${v.map((x,i)=>`<td class="c"><input class="n" type="number" min="0" max="20" data-m="${esc(n)}" data-k="${i}" value="${esc(a.jp?.[n]?.[i]??x)}"></td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 $('#alo').onclick=e=>otomatis(e.target);
 $('#alw').onclick=()=>{MP.forEach(([,v],n)=>v.forEach((x,i)=>sel(n,i).value=x));$('#alh').textContent='Angka awal dikembalikan. Klik Simpan untuk memakainya.'};
 $('#als').onclick=e=>{const jp={};document.querySelectorAll('[data-m]').forEach(x=>(jp[x.dataset.m]??=[])[x.dataset.k]=+x.value||0);simpan(e.target,{jp})}};
})();

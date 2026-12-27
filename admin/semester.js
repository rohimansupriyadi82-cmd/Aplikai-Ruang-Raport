/* Menu admin "Semester Aktif". Muat paling akhir di admin/index.html */
NAV.push(['periode','Semester Aktif','📅']);
PG.periode=async()=>{const r=await call('a_periode'),p=r.periode;
 $('#m').innerHTML=head('Semester Aktif','Berlaku untuk semua wali kelas dan guru. Nilai periode lama tetap tersimpan.')+
 `<div class="card"><h3>Sekarang: ${p?'Semester '+p.sem+' · '+esc(p.tp):'belum diatur (memakai data lama)'}</h3>
 <div class="fl"><select id="psem"><option value="1">Semester 1 (Ganjil)</option><option value="2" selected>Semester 2 (Genap)</option></select>
 <input id="ptp" value="${esc(p?p.tp:'2026/2027')}" placeholder="2026/2027"><button class="pr" id="pok">Aktifkan</button></div></div>`;
 $('#pok').onclick=async()=>{const sem=+$('#psem').value,tp=$('#ptp').value.trim();
  if(!confirm('Aktifkan Semester '+sem+' tahun '+tp+' untuk semua guru?'))return;
  try{await call('a_periode',{sem,tp});R=null;toast('✓ Semester aktif diganti');go('periode')}catch(e){toast(e.message,1)}}};

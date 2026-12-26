/* Menu Kirim File lewat WhatsApp. File tidak diunggah ke mana pun. */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='surat')+1,0,['kirim','Kirim File','📤']);
const wa=s=>{let n=String(s||'').replace(/\D/g,'');if(n[0]==='0')n='62'+n.slice(1);else if(n[0]==='8')n='62'+n;return /^628\d{7,12}$/.test(n)?n:''};
PG.kirim=async()=>{
  const orang=[],gagal=[];
  for(const [tab,jenis] of [['GURU','Guru'],['TENDIK','Tendik']])try{
    const r=await call('a_baca',{tab}),kol=re=>r.head.findIndex(h=>re.test(String(h).trim()));
    const n=kol(/^nama( lengkap| guru| pegawai)?$/i),hp=kol(/^(no\.?|nomor)?\s*(hp|wa|whatsapp|telepon|handphone)\b/i);
    if(hp<0){gagal.push('Kolom "No HP" di data '+jenis+' tidak terbaca.');continue}
    r.rows.forEach(x=>{const nama=String(x.v[n<0?1:n]??'').trim();if(nama)orang.push({nama,jenis,hp:wa(x.v[hp])})})}
  catch(e){gagal.push('Data '+jenis+': '+e.message)}
  $('#m').innerHTML=head('Kirim File','Kirim sertifikat, rapor, atau leger ke pegawai lewat WhatsApp.')+
   gagal.map(g=>`<div class="card err">⚠️ ${esc(g)}</div>`).join('')+
   `<div class="card"><p><b>1. Pilih file</b> (PDF atau gambar)<br><input type="file" id="kf" multiple accept=".pdf,.xlsx,.docx,image/*"></p><p><b>2. Tulis pesan</b><textarea id="kp" rows="4" style="width:100%">Assalamu’alaikum Bapak/Ibu {nama}, berikut kami kirimkan dokumen dari SDN Muara Bakti 01. Terima kasih.</textarea></p><p><b>3. Pilih penerima</b><br><input type="search" id="kc" placeholder="🔍 Cari nama…"></p><div style="overflow-x:auto"><table id="kt" style="width:100%"></table></div></div>`;
  const bisa=()=>{const f=[...$('#kf').files];return f.length&&navigator.canShare&&navigator.canShare({files:f})?f:null};
  const gambar=()=>{const q=$('#kc').value.toLowerCase();
    $('#kt').innerHTML='<tr><th>Nama<th>Jenis<th>No HP<th>Kirim</tr>'+orang.map((o,i)=>o.nama.toLowerCase().includes(q)?`<tr><td>${esc(o.nama)}<td>${o.jenis}<td>${o.hp||'belum ada / salah'}<td>${o.hp?`<button class="pr" data-w="${i}">Buka chat WA</button> `:''}${bisa()?`<button data-b="${i}">Bagikan file</button>`:''}`:'').join('')};
  gambar();$('#kc').oninput=gambar;$('#kf').onchange=gambar;
  $('#kt').onclick=async e=>{const d=e.target.dataset,o=orang[d.w??d.b];if(!o)return;
    const pesan=$('#kp').value.replace(/\{nama\}/g,()=>o.nama);
    if(d.w!=null){window.open(`https://wa.me/${o.hp}?text=${encodeURIComponent(pesan)}`,'_blank','noopener');
      if($('#kf').files.length)toast('Di WhatsApp, lampirkan file lewat tombol 📎.')}
    else{const f=bisa();if(f)try{await navigator.share({files:f,text:pesan})}catch(x){if(x.name!=='AbortError')toast('Tidak bisa membagikan file.',1)}}};
};
if(U&&$('#nv').children.length)nav();
})();

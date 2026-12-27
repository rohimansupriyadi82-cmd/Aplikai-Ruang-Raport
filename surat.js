/* Nomor induk, surat pindah, dan surat keterangan diterima */
(()=>{
NAV.splice(NAV.findIndex(n=>n[0]==='pd')+1,0,['induk','Nomor Induk','🔢']);
NAV.splice(NAV.findIndex(n=>n[0]==='cetak')+1,0,['surat','Surat','✉️']);
const kartu=h=>`<div class="card" style="overflow-x:auto">${h}</div>`;
PG.induk=()=>{
  $('#m').innerHTML=head('Nomor Induk Siswa','Hanya siswa yang belum punya nomor yang diisi.')+kartu('<p>Nomor awal (kosongkan = lanjutan otomatis) <input id="im" inputmode="numeric"> <button id="ic">Periksa</button></p><div id="ih"></div>');
  const jalan=async terapkan=>{try{
    const r=await call('a_induk',{mulai:$('#im').value,terapkan});
    if(terapkan){R=null;toast('✓ Nomor induk tersimpan')}
    $('#ih').innerHTML=`<p>Nomor terbesar sebelumnya: <b>${r.terakhir||'-'}</b>. ${terapkan?'Tersimpan':'Akan dibuat'}: <b>${r.daftar.length}</b></p><table><tr><th>Kelas<th>Nama<th>Nomor induk</tr>${r.daftar.map(d=>`<tr><td>${esc(d.kelas)}<td>${esc(d.nama)}<td>${esc(d.no)}`).join('')}</table>`+(!terapkan&&r.daftar.length?'<p><button class="pr" id="is">Simpan nomor induk</button></p>':'');
    if($('#is'))$('#is').onclick=()=>{if(confirm('Simpan nomor induk ke spreadsheet?'))jalan(true)}}
    catch(e){toast(e.message,1)}};
  $('#ic').onclick=()=>jalan(false)};
const BLN=d=>d?new Date(d+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'..................';
const HARI=d=>d?new Date(d+'T00:00').toLocaleDateString('id-ID',{weekday:'long'})+', '+BLN(d):'..................';
const lama=(a,b)=>a&&b?Math.round((new Date(b)-new Date(a))/864e5)+1:1;
const S0={kepsek:'ROHIMAH, S.Pd',nip:'19680604 200604 2 004',jab:'Plt. Kepala SD Negeri Muara Bakti 01',tempat:'Babelan'};
/* kunci:label[:jenis[:isi awal]] */
const G='nama:Nama pegawai|nipg:NIP|gol:Pangkat / golongan|jabg:Jabatan::Guru';
const M='nama:Nama murid|nisn:NISN|ttl:Tempat lahir|tgl_lahir:Tanggal lahir:date|jk:Jenis kelamin|ortu:Nama orang tua/wali|alamat:Alamat';
const T={
 pindah:['Surat Keterangan Pindah','400.3.5.09',M+'|induk:Nomor induk|kelas:Kelas|tujuan:Sekolah tujuan|alasan:Alasan pindah|mulai:Tanggal pindah:date'],
 terima:['Surat Keterangan Diterima','400.3.5.09',M+'|kelas:Diterima di kelas|asal:Sekolah asal|nopindah:Nomor surat pindah|mulai:Mulai tanggal:date'],
 tugas:['Surat Tugas Dinas','400.3.5.08',G+'|hal:Kegiatan|mulai:Mulai:date|akhir:Sampai:date|waktu:Waktu::08.00 WIB s.d. selesai|lokasi:Tempat'],
 sppd:['SPPD (3 halaman)','400.3.5.12',G+'|hal:Maksud perjalanan|angkut:Alat angkutan::Motor|lokasi:Tempat tujuan|mulai:Berangkat:date|akhir:Kembali:date|anggaran:Mata anggaran::Dana BOS / APBD|notugas:Nomor surat tugas'],
 aktifguru:['Surat Keterangan Aktif Mengajar','400.3.5.01',G+'|mulai:Mulai bertugas di sekolah ini:date|tp:Tahun pelajaran::2026/2027|keperluan:Keperluan'],
 aktif:['Surat Keterangan Aktif Bersekolah','400.3.12.1',M+'|induk:Nomor induk|kelas:Kelas|tp:Tahun pelajaran::2026/2027|keperluan:Keperluan'],
 pengantar:['Surat Pengantar','400.3.5.15','hal:Perihal::Pengantar Pengiriman Berkas Administrasi|lamp:Lampiran::1 (Satu) Berkas|kepada:Kepada Yth.::Kepala Dinas Pendidikan Kabupaten Bekasi|cq:Cq.::Kepala Bidang Pembinaan SD|di:Di::Cikarang Pusat|rinci:Rincian (per baris: jenis berkas ; banyaknya ; keterangan):area'],
 sk:['SK Pembagian Tugas + Lampiran + Surat Tugas Guru','400.3.10.1','tp:Tahun pelajaran::2026/2027|mulai:Terhitung mulai:date|stg:Cetak juga surat tugas tiap guru? (ya / tidak)::tidak|guru:Daftar guru, tempel dari Excel (Nama, NIP, Pangkat, Jabatan, Kelas, Pagi, Siang, Jam, Ket):area']};
/* ===== Surat BOSP ===== */
Object.assign(T,{
 sktim:['SK Tim Manajemen BOSP + Lampiran','400.3.10.6','ta:Tahun anggaran|rapat:Tanggal rapat pembentukan tim:date|juknis:Dasar juknis BOSP (periksa yang berlaku):area|tim:Susunan tim, per baris (Jabatan dalam tim ; Nama ; Jabatan induk):area'],
 skbend:['SK Pengangkatan Bendahara BOS','900','nama:Nama bendahara|nipg:NIP|ttl:Tempat lahir|tgl_lahir:Tanggal lahir:date|didik:Pendidikan|alamat:Alamat|memp:Memperhatikan:area'],
 rkas:['Rapat RKAS (Undangan, Berita Acara, Daftar Hadir)','400.3.10.8','ta:Tahun anggaran yang disusun|tglr:Tanggal rapat:date|jam:Jam::08.00 s.d. selesai|ruang:Tempat rapat::Ruang Kantor SDN Muara Bakti 01|pagu:Pagu anggaran (Rp, angka saja)|sumber:Sumber dana::Dana BOS Reguler|prioritas:Prioritas anggaran:area|komite:Nama Ketua Komite|nama:Nama Bendahara|nipg:NIP Bendahara|peserta:Peserta rapat, per baris (Nama ; Jabatan / Unsur):area']});
Object.assign(T,{cuti:['Surat Permintaan dan Pemberian Cuti','800.1.11.3','nama:Nama pegawai|nipg:NIP|jabg:Jabatan|masa:Masa kerja (kosong = dihitung dari NIP)|unit:Unit kerja::SDN Muara Bakti 01|jenis:Jenis cuti|alasan:Alasan cuti:area|mulai:Mulai tanggal:date|selesai:Sampai tanggal:date|lama:Lama cuti (kosong = dihitung otomatis, hari kalender)|n2:Sisa cuti tahunan N-2::0|n1:Sisa cuti tahunan N-1::0|n0:Sisa cuti tahunan N::12|ket:Keterangan cuti tahunan|alamat:Alamat selama cuti:area|telp:Telepon|sifat:Sifat::-|lamp:Lampiran::-|kadis:Nama Kepala Dinas Pendidikan|nipk:NIP Kepala Dinas']});
const CUTI=['Cuti Tahunan','Cuti Besar (Ibadah Haji)','Cuti Sakit','Cuti Melahirkan','Cuti Karena Alasan Penting','Cuti di Luar Tanggungan Negara'];
const masaKerja=(nip,tgl)=>{const n=String(nip||'').replace(/\D/g,''),th=+n.slice(8,12),bl=+n.slice(12,14);
 if(n.length!==18||th<1960||bl<1||bl>12)return '';const t=tgl?new Date(tgl+'T00:00'):new Date(),m=(t.getFullYear()-th)*12+t.getMonth()+1-bl;return m<0?'':`${Math.floor(m/12)} Th ${m%12} Bln`};
const lamaCuti=(a,b)=>{if(!a||!b||b<a)return '';const x=new Date(a+'T00:00'),y=new Date(b+'T00:00');y.setDate(y.getDate()+1);
 const bln=(y.getFullYear()-x.getFullYear())*12+y.getMonth()-x.getMonth();return x.getDate()===y.getDate()&&bln>0?bln+' Bln':Math.round((y-x)/864e5)+' Hari'};
function suratCuti(d,s){
 const v=k=>d[k]||'..................',pilih=Math.max(0,CUTI.indexOf(d.jenis)),c=i=>i===pilih?'✓':'';
 const tabel=(lebar,isi)=>`<table class="f"><colgroup>${lebar.map(w=>`<col style="width:${w}%">`).join('')}</colgroup>${isi}</table>`;
 const bab=(t,n)=>`<tr><td colspan="${n}"><b>${t}</b>`;
 const putusan=(judul,pejabat,nama,nip)=>'<div style="height:3mm"></div>'+tabel([21,21,22,36],bab(judul,4)+'<tr><td>DISETUJUI<td>PERUBAHAN<td>DITANGGUHKAN<td>TIDAK DISETUJUI<tr><td class="k"><td><td><td>'
  +`<tr><td colspan="3" style="border:0"><td>${pejabat}<div style="height:12mm"></div><b><u>${nama}</u></b><br>NIP : ${nip}`);
 const jab=/plt/i.test(s.jab)?'Plt. KEPALA':'KEPALA';
 return `<section class="cuti">${kop}<div style="text-align:right">Bekasi, ${BLN(d.tgl)}</div>`
 +`<table class="p"><tr><td style="width:60%">${tb([['Nomor',v('no')],['Sifat',d.sifat||'-'],['Lampiran',d.lamp||'-'],['Perihal',`Permohonan Cuti<br><b><i>${(d.jenis||CUTI[0]).replace(/^Cuti /,'')}</i></b>`]],'20mm')}<td>Kepada<br>Yth. Kepala Dinas<br>Pendidikan Kabupaten Bekasi<br>di -<br>&emsp;&emsp;Tempat</table>`
 +'<p class="c"><b>SURAT PERMINTAAN DAN PEMBERIAN CUTI</b></p>'
 +tabel([16,34,17,33],bab('I. DATA PEGAWAI',4)+`<tr><td>Nama<td><b>${v('nama')}</b><td>NIP<td>${d.nipg||'-'}<tr><td>Jabatan<td>${v('jabg')}<td>Masa Kerja<td>${d.masa||masaKerja(d.nipg,d.tgl)||'-'}<tr><td>Unit Kerja<td>${v('unit')}<td><td>`)
 +tabel([33,7,45,15],bab('II. JENIS CUTI YANG DIAMBIL',4)+[0,2,4].map(i=>`<tr><td>${i+1}. ${CUTI[i]}<td class="c">${c(i)}<td>${i+2}. ${CUTI[i+1]}<td class="c">${c(i+1)}`).join(''))
 +tabel([100],bab('III. ALASAN CUTI',1)+`<tr><td>${v('alasan')}`)
 +tabel([16,15,17,23,6,23],bab('IV. LAMANYA CUTI',6)+`<tr><td>Selama<td class="c">${d.lama||lamaCuti(d.mulai,d.selesai)||'-'}<td>Mulai Tanggal<td class="c">${BLN(d.mulai)}<td class="c">s.d<td class="c">${BLN(d.selesai)}`)
 +tabel([14,14,18,44,10],bab('V. CATATAN CUTI',5)+`<tr><td colspan="3">1. CUTI TAHUNAN<td>2. CUTI BESAR<td class="c">${c(1)}<tr><td>Tahun<td>Sisa<td>Ket.<td>3. CUTI SAKIT<td class="c">${c(2)}<tr><td>N-2<td>${d.n2||'0'}<td rowspan="3">${d.ket||''}<td>4. CUTI MELAHIRKAN<td class="c">${c(3)}<tr><td>N-1<td>${d.n1||'0'}<td>5. CUTI KARENA ALASAN PENTING<td class="c">${c(4)}<tr><td>N<td>${d.n0||'0'}<td>6. CUTI DI LUAR TANGGUNGAN NEGARA<td class="c">${c(5)}`)
 +tabel([60,8,32],bab('VI. ALAMAT SELAMA MENJALANKAN CUTI',3)+`<tr><td rowspan="2">${v('alamat')}<td>TELP<td>${v('telp')}<tr><td colspan="2">HORMAT SAYA<div style="height:12mm"></div><b><u>${v('nama')}</u></b><br>NIP : ${d.nipg||'-'}`)
 +putusan('VII. PERTIMBANGAN ATASAN LANGSUNG',jab+'<br>SDN MUARA BAKTI 01',s.kepsek,s.nip)
 +putusan('VIII. KEPUTUSAN PEJABAT YANG BERWENANG MEMBERIKAN CUTI','KEPALA DINAS PENDIDIKAN<br>KABUPATEN BEKASI',v('kadis'),v('nipk'))+'</section>'}
/* SKUMPTK: isi formulir ada di skumptk.js; surat ini tidak memakai nomor */
if(window.SKUM)T.skumptk=['Surat Keterangan Tunjangan Keluarga (SKUMPTK)','-',SKUM.F];
let FOTO=null;
const DEF={
 skumptk:window.SKUM?SKUM.DEF:{},
 cuti:{kadis:'IMAM FATUROCHMAN, ST, M.Si',nipk:'197605292002121003'},
 sktim:{juknis:'Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 8 Tahun 2026 tentang Petunjuk Teknis Pengelolaan Dana Bantuan Operasional Satuan Pendidikan'},
 skbend:{memp:'Surat Keputusan Bupati Bekasi Nomor : 821.2/Kep.1304-BKD/2015 tentang Pengangkatan Kepala Sekolah Dasar Negeri Muara Bakti 01 Babelan-Bekasi'},
 rkas:{}};
const SATU=['','Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Delapan','Sembilan','Sepuluh','Sebelas'];
const huruf=n=>n<12?SATU[n]:n<20?SATU[n-10]+' Belas':n<100?SATU[Math.floor(n/10)]+' Puluh '+SATU[n%10]:n<200?'Seratus '+huruf(n-100):n<1000?SATU[Math.floor(n/100)]+' Ratus '+huruf(n%100):n<2000?'Seribu '+huruf(n-1000):huruf(Math.floor(n/1000))+' Ribu '+huruf(n%1000);
const baris=t=>(t||'').split('\n').filter(x=>x.trim()).map(x=>x.split(';').map(y=>y.trim()));
const rupiah=v=>{const n=String(v||'').replace(/\D/g,'');return n?'Rp '+Number(n).toLocaleString('id-ID'):'Rp ..................'};
/* nama tanpa gelar, untuk mengenali orang yang sama */
const inti=n=>String(n||'').replace(/,.*$/,'').replace(/(\s+[A-Za-z]{1,3}\.[A-Za-z.]*)+$/,'').toLowerCase().replace(/[^a-z]/g,'');
/* kepala sekolah hanya ditulis satu kali (baris pertama yang memuat namanya) */
const tanpaDobel=(a,i,kepsek)=>{let ada=false;return a.filter(r=>{if(inti(r[i])!==inti(kepsek))return true;if(ada)return false;return ada=true})};
function suratBosp(j,d,s){
 const v=k=>d[k]||'..................',no=v('no'),hlm=a=>a.map(x=>`<section class="bsp">${x}</section>`).join('');
 const U='SDN Muara Bakti 01',W=U+' Kecamatan Babelan Kabupaten Bekasi';
 const bag=(k,isi)=>`<table class="p j"><tr><td style="width:34mm">${k}<td style="width:4mm">${k?':':''}<td>${isi}</table>`;
 const ol=(a,t='1')=>`<ol type="${t}">${a.map(x=>'<li>'+x).join('')}</ol>`;
 const putus='<p class="c"><b>MEMUTUSKAN</b></p>';
 if(j==='sktim'){const ta=v('ta'),BOSP='Bantuan Operasional Satuan Pendidikan (BOSP)';
  const sk=kop+`<p class="c"><b>SURAT KEPUTUSAN<br>KEPALA ${U.toUpperCase()}</b><br>Nomor : ${no}<br><br><b>PENETAPAN TIM MANAJEMEN<br>${BOSP.toUpperCase()}<br>TAHUN ANGGARAN ${ta}<br><br>KEPALA ${U.toUpperCase()}</b></p>`
   +bag('Menimbang',ol([`Bahwa dalam rangka menindaklanjuti ketentuan Petunjuk Teknis Pengelolaan ${BOSP} Tahun Anggaran ${ta}, perlu dibentuk Tim Manajemen ${BOSP} di ${W};`,`Bahwa Tim Manajemen ${BOSP} sebagaimana dimaksud pada huruf a perlu ditetapkan dengan Surat Keputusan Kepala ${W}.`],'a'))
   +bag('Mengingat',ol(['Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional;','Peraturan Pemerintah Nomor 17 Tahun 2010 tentang Pengelolaan dan Penyelenggaraan Pendidikan sebagaimana telah diubah dengan Peraturan Pemerintah Nomor 66 Tahun 2010;',v('juknis')+'.']))
   +bag('Memperhatikan',`Hasil Rapat Dewan Pendidik dan Tenaga Kependidikan serta Komite ${W} pada tanggal ${BLN(d.rapat)} tentang Pembentukan Tim Manajemen ${BOSP} Tahun Anggaran ${ta}.`)
   +putus+bag('PERTAMA',`Membentuk Tim Manajemen ${BOSP} Tahun Anggaran ${ta} ${W} dengan susunan personalia sebagaimana tercantum dalam Lampiran Surat Keputusan ini.`)
   +bag('KEDUA',`Tim Manajemen ${BOSP} sebagaimana dimaksud pada Diktum PERTAMA mempunyai tugas dan tanggung jawab sebagai berikut:`+ol([`Merencanakan, melaksanakan, dan mengevaluasi penggunaan dana BOSP secara efektif, efisien, akuntabel, dan transparan sesuai dengan Petunjuk Teknis BOSP Tahun ${ta}.`,'Menyusun Rencana Kegiatan dan Anggaran Sekolah (RKAS) dengan melibatkan berbagai unsur di sekolah dan Komite Sekolah, serta memprioritaskan penggunaan dana untuk peningkatan mutu pembelajaran.',`Melakukan pencatatan dan pembukuan seluruh penerimaan dan pengeluaran dana BOSP sesuai standar akuntansi yang berlaku dan Petunjuk Teknis BOSP Tahun ${ta}.`,'Membuat dan menyampaikan laporan pertanggungjawaban penggunaan dana BOSP secara berkala dan tepat waktu melalui sistem aplikasi yang ditentukan oleh Kementerian.','Melakukan sosialisasi pengelolaan BOSP kepada seluruh warga sekolah dan Komite Sekolah untuk menjamin transparansi.','Memastikan tidak adanya pungutan dari peserta didik atau orang tua/wali yang terkait dengan pengelolaan BOSP.','Melakukan inventarisasi belanja modal/aset sekolah:<ul><li>Membuat daftar inventaris barang sekolah, termasuk jenis, jumlah, kondisi, dan nilai barang.<li>Mengawasi keamanan barang inventaris, termasuk pengaturan akses dan pengawasan terhadap kehilangan atau pencurian.<li>Membuat laporan inventaris barang secara berkala.<li>Memperbarui data inventaris, termasuk penambahan atau pengurangan barang.<li>Mengatur pengadaan barang, termasuk pembelian, pengiriman, dan penerimaan.<li>Mengatur penghapusan barang yang rusak, hilang, atau tidak dapat digunakan lagi.</ul>']))
   +bag('KETIGA',`Segala biaya yang timbul sebagai akibat ditetapkannya Surat Keputusan ini tidak dibebankan pada dana ${BOSP}.`)
   +bag('KEEMPAT','Surat Keputusan ini berlaku sejak tanggal ditetapkan, dengan ketentuan apabila di kemudian hari terdapat kekeliruan akan diperbaiki sebagaimana mestinya.')
   +ditetapkan(s,d.tgl)+'<p><b>SALINAN</b> Keputusan ini disampaikan kepada Yth :<br>1. Tim Manajemen BOS Kabupaten Bekasi<br>2. Arsip</p>';
  const lamp=`<div style="margin-left:40%">${tb([['Lampiran',`Keputusan Kepala ${U}`],['Nomor',no],['Tanggal',BLN(d.tgl)]],'20mm')}</div><p class="c"><b>SUSUNAN TIM MANAJEMEN BOSP<br>${U.toUpperCase()} TAHUN ANGGARAN ${ta}</b></p>`
   +grid(['No.','Jabatan dalam Tim','Nama','Jabatan Induk'],tanpaDobel(baris(d.tim),1,s.kepsek).map((r,i)=>[i+1,r[0]||'',r[1]||'',r[2]||'']))+ttd(s,d.tgl);
  return hlm([sk,lamp])}
 if(j==='skbend')return hlm([kop+`<p class="c"><b><u>SURAT KEPUTUSAN KEPALA SEKOLAH</u></b><br>Nomor : ${no}<br><br><b>TENTANG<br>PENGANGKATAN BENDAHARA SEKOLAH<br>${U.toUpperCase()}</b></p>`
   +bag('Menimbang','Bahwa dalam rangka memperlancar pelaksanaan proses belajar mengajar dan tertibnya penggunaan keuangan Sekolah Dasar Negeri Muara Bakti 01.')
   +bag('Mengingat','Undang-Undang Republik Indonesia Nomor 15 Tahun 2004 tentang Pemeriksaan Pengelolaan dan Tanggung Jawab Keuangan Negara.')
   +bag('Memperhatikan',v('memp'))+putus+bag('Menetapkan','')
   +bag('PERTAMA',`Mengangkat sebagai Bendahara BOS ${U}`+tb([['Nama',`<b>${v('nama')}</b>`],['NIP',d.nipg||'-'],['Tempat, tanggal lahir',v('ttl')+', '+BLN(d.tgl_lahir)],['Pendidikan',v('didik')],['Alamat',v('alamat')]],'42mm'))
   +bag('KEDUA','Surat Keputusan ini berlaku sejak ditetapkan dan akan ditinjau kembali apabila terdapat kekeliruan dalam penetapannya.')+ditetapkan(s,d.tgl)]);
 const ta=v('ta'),t=d.tglr?new Date(d.tglr+'T00:00'):null,hr=t?t.toLocaleDateString('id-ID',{weekday:'long'}):'........',bln=t?t.toLocaleDateString('id-ID',{month:'long'}):'........';
 const kepala=`RAPAT PENYUSUNAN RKAS<br>TAHUN ANGGARAN ${ta}<br>${U.toUpperCase()} KECAMATAN BABELAN`;
 const und=kop+`<table class="p"><tr><td style="width:62%">${tb([['Nomor',no],['Lampiran','-'],['Perihal',`Undangan Rapat Penyusunan RKAS Tahun Anggaran ${ta}`]],'22mm')}<td style="text-align:right">${s.tempat}, ${BLN(d.tgl)}</table><p>Kepada Yth.<br>1. Ketua Komite Sekolah<br>2. Bapak/Ibu Guru dan Staf Sekolah<br>di Tempat</p><p><b>Assalamu'alaikum Warahmatullahi Wabarakatuh,</b></p><p>Dengan hormat,</p><p>Sehubungan dengan berakhirnya tahun anggaran berjalan dan dalam rangka menyusun perencanaan program sekolah yang transparan, akuntabel, serta berorientasi pada peningkatan mutu pendidikan, kami mengundang Bapak/Ibu untuk hadir dalam rapat <b>Penyusunan Rencana Kegiatan dan Anggaran Sekolah (RKAS) Tahun Anggaran ${ta}</b> yang akan dilaksanakan pada:</p>`
  +tb([['Hari',hr],['Tanggal',BLN(d.tglr)],['Jam',v('jam')],['Tempat',v('ruang')],['Agenda','1. Evaluasi program kerja tahun sebelumnya.<br>2. Analisis kebutuhan berdasarkan Rapor Pendidikan.<br>3. Penyusunan rencana anggaran tahun '+ta+'.<br>4. Pembahasan usulan dari tiap unsur.']])
  +`<p>Mengingat pentingnya agenda tersebut, kami sangat mengharapkan kehadiran Bapak/Ibu tepat pada waktunya. Demikian undangan ini kami sampaikan, atas perhatian dan kerja samanya kami ucapkan terima kasih.</p><p><b>Wassalamu'alaikum Warahmatullahi Wabarakatuh.</b></p><div class="ttd">${s.jab},<br><br><br><br><b><u>${s.kepsek}</u></b><br>NIP ${s.nip}</div>`;
 const orang=(a,b,n,nip)=>`<td style="width:50%;text-align:center">${a}<br>${b}<br><br><br><br><b><u>${n}</u></b><br>${nip?'NIP '+nip:'&nbsp;'}`;
 const ba=`<p class="c"><b>BERITA ACARA ${kepala}</b></p><p>Pada hari ini, ${hr} tanggal <b>${t?huruf(t.getDate()).trim():'........'}</b> bulan <b>${bln}</b> tahun <b>${t?huruf(t.getFullYear()).replace(/\s+/g,' ').trim():'........'}</b>, bertempat di <b>${v('ruang')}</b>, telah dilaksanakan Rapat Penyusunan Rencana Kegiatan dan Anggaran Sekolah (RKAS) untuk Tahun Anggaran ${ta}. Rapat dihadiri oleh Kepala Sekolah, Komite Sekolah, Bendahara, serta Dewan Guru.</p><p><b>I. Agenda Rapat</b></p>`
  +ol(['Evaluasi pelaksanaan program kerja dan anggaran tahun sebelumnya.','Sinkronisasi program kerja sekolah dengan rapor pendidikan/analisis kebutuhan.','Pembahasan detail komponen pembiayaan (honorarium, operasional, sarana prasarana, dan lain-lain).','Penetapan Draf RKAS Tahun Anggaran '+ta+'.'])
  +'<p><b>II. Hasil Keputusan Rapat</b></p><p>Berdasarkan hasil musyawarah dan mufakat, seluruh peserta rapat menyepakati:</p>'
  +ol([`<b>Prioritas Anggaran:</b> Alokasi anggaran diprioritaskan untuk ${v('prioritas')}.`,`<b>Besaran Anggaran:</b> Total pagu anggaran yang direncanakan sebesar <b>${rupiah(d.pagu)}</b> yang bersumber dari ${v('sumber')}.`,'<b>Penyesuaian:</b> Apabila terdapat perubahan regulasi atau jumlah pagu definitif dari pemerintah, akan dilakukan revisi RKAS melalui rapat perubahan.','<b>Transparansi:</b> Dokumen RKAS yang telah disepakati akan diinput ke dalam aplikasi ARKAS dan dipublikasikan pada papan informasi sekolah.'])
  +`<p><b>III. Penutup</b></p><p>Demikian Berita Acara ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya dan menjadi dasar dalam pelaksanaan pengelolaan keuangan sekolah.</p><table class="p" style="break-inside:avoid"><tr><td><td style="text-align:center">${s.tempat}, ${BLN(d.tglr)}<tr>${orang('Mengetahui,','Ketua Komite '+U,v('komite'))}${orang('&nbsp;','Bendahara '+U,v('nama'),d.nipg||'-')}<tr><td colspan="2" style="text-align:center;padding-top:12px">Mengetahui/Menyetujui,<br>${s.jab}<br><br><br><br><b><u>${s.kepsek}</u></b><br>NIP ${s.nip}</table>`;
 const hadir=kop+`<p class="c"><b>DAFTAR HADIR ${kepala}</b></p><p>Hari/Tanggal : ${hr}, ${BLN(d.tglr)}</p>`+grid(['No','Nama Lengkap','Jabatan / Unsur','Tanda Tangan'],tanpaDobel(baris(d.peserta),0,s.kepsek).map((r,i)=>[i+1,r[0]||'',r[1]||'',`<div style="height:8mm;width:45mm;padding-left:${i%2?22:0}mm">${i+1}.</div>`]));
 const usul=`<p class="c"><b>RENCANA ANGGARAN DAN KEGIATAN DARI MASING-MASING UNSUR<br>TAHUN ANGGARAN ${ta}<br>${U.toUpperCase()} KECAMATAN BABELAN</b></p>${tb([['Nama',''],['Unsur',''],['Tanggal','']])}`+grid(['No','Uraian yang Dianggarkan','Jumlah','Keterangan'],Array.from({length:22},()=>['<div style="height:7mm"></div>','','','']));
 return hlm([und,ba,hadir,usul])}
const kop='<img src="kop.png" style="width:100%;display:block;margin-bottom:10px">';
const tb=(a,w='35mm')=>`<table class="p">${a.map(([k,v])=>`<tr><td style="width:${w}">${k}<td style="width:4mm">:<td>${v}`).join('')}</table>`;
const grid=(h,r)=>`<table class="g"><tr>${h.map(x=>`<th>${x}`).join('')}${r.map(a=>'<tr>'+a.map(x=>`<td>${x}`).join('')).join('')}</table>`;
const judul=(j,no)=>`<p class="c"><b><u>${j}</u></b><br>Nomor : ${no}</p>`;
const ttd=(s,t,awal)=>`<div class="ttd">${awal||`${s.tempat}, ${BLN(t)}<br>`}${s.jab},<br><br><br><br><b><u>${s.kepsek}</u></b><br>NIP ${s.nip}</div>`;
const ditetapkan=(s,t)=>ttd(s,t,`Ditetapkan di : ${s.tempat}<br>Pada tanggal : ${BLN(t)}<br>`);
function isiSurat(j,d,s){const h=isiAsli(j,d,s);return window.PROFIL?window.PROFIL.terap(h):h}
function isiAsli(j,d,s){
 if(j==='skumptk')return SKUM.isi(d,s,(FOTO||{})[d.nipg]);
 if(j==='cuti')return suratCuti(d,s);
 if(j==='sktim'||j==='skbend'||j==='rkas')return suratBosp(j,d,s);
 const v=k=>d[k]||'..................',no=v('no'),hlm=a=>a.map(x=>`<section>${x}</section>`).join('');
 const diri=()=>tb([['Nama',`<b>${v('nama')}</b>`],['NIP',d.nipg||'-'],['Pangkat / Gol',d.gol||'-'],['Jabatan',v('jabg')]]);
 const kepala=tb([['Nama',`<b>${s.kepsek}</b>`],['NIP',s.nip],['Jabatan',s.jab]]);
 const hari=()=>HARI(d.mulai)+(d.akhir&&d.akhir!==d.mulai?` s.d. ${HARI(d.akhir)} (${lama(d.mulai,d.akhir)} hari)`:'');
 if(j==='pindah'||j==='terima'){
  const b=[['Nama murid',`<b>${v('nama')}</b>`],['NISN',v('nisn')],['Tempat, tanggal lahir',v('ttl')+', '+BLN(d.tgl_lahir)],['Jenis kelamin',v('jk')],['Nama orang tua/wali',v('ortu')],['Alamat',v('alamat')]];
  if(j==='pindah')b.splice(2,0,['Nomor induk',v('induk')],['Kelas',v('kelas')]);
  return hlm([kop+judul('SURAT KETERANGAN '+(j==='pindah'?'PINDAH SEKOLAH':'DITERIMA DI SEKOLAH'),no)+`<p>Yang bertanda tangan di bawah ini, Kepala SD Negeri Muara Bakti 01, menerangkan bahwa:</p>${tb(b,'50mm')}<p>${j==='pindah'?`Berdasarkan permohonan orang tua/wali, murid tersebut pindah ke <b>${v('tujuan')}</b> terhitung mulai ${BLN(d.mulai)} dengan alasan ${v('alasan')}.`:`Murid tersebut, pindahan dari <b>${v('asal')}</b> (surat pindah nomor ${v('nopindah')}), diterima di kelas ${v('kelas')} terhitung mulai ${BLN(d.mulai)}.`}</p><p>Demikian surat keterangan ini dibuat untuk dipergunakan sebagaimana mestinya.</p>`+ttd(s,d.tgl)])}
 const tugasDinas=n=>kop+judul('SURAT TUGAS',n)+`<p>Yang bertanda tangan di bawah ini:</p>${kepala}<p>Dengan ini memberikan tugas kepada:</p>${diri()}<p>Untuk melaksanakan tugas dinas luar dengan rincian:</p>${tb([['Kegiatan',v('hal')],['Hari / Tanggal',hari()],['Waktu',d.waktu||'08.00 WIB s.d. selesai'],['Tempat',v('lokasi')]])}<p>Demikian surat tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab, dan setelah selesai agar melaporkan hasilnya kepada Kepala Sekolah.</p>`+ttd(s,d.tgl);
 if(j==='tugas')return hlm([tugasDinas(no)]);
 if(j==='sppd'){
  const f=[['1.','Pejabat yang memberi perintah',`${s.kepsek} (${s.jab})`],['2.','Nama / NIP pegawai yang diperintahkan',`<b>${v('nama')}</b><br>NIP ${d.nipg||'-'}`],['3.','a. Pangkat dan golongan<br>b. Jabatan / Instansi<br>c. Tingkat biaya perjalanan',`${d.gol||'-'}<br>${v('jabg')} / SDN Muara Bakti 01<br>Dalam Daerah`],['4.','Maksud perjalanan dinas',v('hal')],['5.','Alat angkutan',v('angkut')],['6.','a. Tempat berangkat<br>b. Tempat tujuan','SDN Muara Bakti 01<br>'+v('lokasi')],['7.','a. Lamanya perjalanan<br>b. Tanggal berangkat<br>c. Tanggal harus kembali',`${lama(d.mulai,d.akhir)} hari<br>${BLN(d.mulai)}<br>${BLN(d.akhir)}`],['8.','Pengikut : Nama','Tanggal lahir / Keterangan<br>-'],['9.','a. Instansi<br>b. Mata anggaran','SDN Muara Bakti 01<br>'+v('anggaran')],['10.','Keterangan lain-lain','-']];
  const berangkat=(a,b)=>`Berangkat dari : ${a}<br>Ke : ${b}<br>Pada tanggal : `,kos='<br><br><br><br>.........................<br>NIP',cap=`<br>${s.jab}<br><br><br><br><b>${s.kepsek}</b><br>NIP ${s.nip}`;
  const vis=[['I.',berangkat('SDN Muara Bakti 01',v('lokasi'))+BLN(d.mulai)+cap],[`II. Tiba di : ${v('lokasi')}<br>Pada tanggal : ${BLN(d.mulai)}${kos}`,berangkat(v('lokasi'),'SDN Muara Bakti 01')+BLN(d.akhir)+kos],...['III','IV','V'].map(n=>[`${n}. Tiba di :<br>Pada tanggal :${kos}`,berangkat('','')+kos]),[`VI. Tiba di : SDN Muara Bakti 01<br>Pada tanggal : ${BLN(d.akhir)}${cap}`,'Telah diperiksa bahwa perjalanan tersebut dilakukan atas perintah dan semata-mata untuk kepentingan jabatan.'+cap]];
  return hlm([kop+`${tb([['Lembar ke','1'],['Kode No.',(d.no||'').split('/')[0]],['Nomor',no]],'25mm')}<p class="c"><b><u>SURAT PERINTAH PERJALANAN DINAS</u></b></p><table class="g">${f.map(r=>`<tr><td style="width:9mm">${r[0]}<td style="width:45%">${r[1]}<td>${r[2]}`).join('')}</table>`+ttd(s,d.tgl,`Dikeluarkan di : ${s.tempat}<br>Tanggal : ${BLN(d.tgl)}<br>`),`<table class="g k">${vis.map(r=>`<tr><td style="width:50%">${r[0]}<td>${r[1]}`).join('')}<tr><td colspan="2">VII. Catatan lain-lain :<tr><td colspan="2"><b>VIII. PERHATIAN :</b> Pejabat yang menerbitkan SPPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara bertanggung jawab berdasarkan peraturan keuangan negara apabila negara dirugikan akibat kesalahan, kelalaian, dan kealpaannya.</table>`,tugasDinas(d.notugas||'..................')])}
 if(j==='aktif'||j==='aktifguru'){const g=j==='aktifguru';
  const b=g?[['Nama',`<b>${v('nama')}</b>`],['NIP',d.nipg||'-'],['Pangkat / Golongan',d.gol||'-'],['Jabatan',v('jabg')],['Unit kerja','SD Negeri Muara Bakti 01']]:[['Nama',`<b>${v('nama')}</b>`],['NIS / NISN',`${d.induk||'-'} / ${d.nisn||'-'}`],['Tempat, tanggal lahir',v('ttl')+', '+BLN(d.tgl_lahir)],['Jenis kelamin',v('jk')],['Kelas',v('kelas')],['Nama orang tua/wali',v('ortu')],['Alamat',v('alamat')]];
  return hlm([kop+'<div class="kt">'+judul('SURAT KETERANGAN',no)+`<p>Yang bertanda tangan di bawah ini:</p>${tb([['Nama',`<b>${s.kepsek}</b>`],['NIP',s.nip],['Jabatan',s.jab]],'50mm')}<p>dengan ini menerangkan bahwa:</p>${tb(b,'50mm')}<p>${g?`adalah benar aktif melaksanakan tugas sebagai ${v('jabg')} pada SD Negeri Muara Bakti 01, Kecamatan Babelan, Kabupaten Bekasi, terhitung mulai tanggal ${BLN(d.mulai)} sampai dengan surat keterangan ini diterbitkan, pada Tahun Pelajaran ${v('tp')}.`:`adalah benar peserta didik yang terdaftar dan aktif mengikuti kegiatan pembelajaran di SD Negeri Muara Bakti 01, Kecamatan Babelan, Kabupaten Bekasi, pada Kelas ${v('kelas')} Tahun Pelajaran ${v('tp')}.`}</p><p>Surat keterangan ini dibuat untuk keperluan ${v('keperluan')}.</p><p>Demikian surat keterangan ini dibuat dengan sebenarnya untuk dipergunakan sebagaimana mestinya.</p>`+ttd(s,d.tgl)+'</div>'])}
 if(j==='pengantar')return hlm([kop+`<table class="p"><tr><td style="width:55%">${tb([['Nomor',no],['Lampiran',v('lamp')],['Perihal',`<b>${v('hal')}</b>`]],'22mm')}<td>${s.tempat}, ${BLN(d.tgl)}<br><br>Kepada Yth.<br><b>${v('kepada')}</b><br>Cq. ${v('cq')}<br>di -<br>&emsp;&emsp;${v('di')}</table>`+judul('SURAT PENGANTAR',no)+`<p>Dengan hormat, bersama ini kami kirimkan berkas administrasi dari SD Negeri Muara Bakti 01 untuk dapat diterima dan diproses sebagaimana mestinya, dengan rincian:</p>${grid(['No.','Jenis Surat / Berkas','Banyaknya','Keterangan'],(d.rinci||'').split('\n').filter(Boolean).map((x,i)=>{const a=x.split(';');return[i+1,a[0],a[1]||'',a[2]||'']}))}<p>Demikian surat pengantar ini kami sampaikan. Atas perhatian dan kerja sama Bapak/Ibu, kami ucapkan terima kasih.</p><table class="p" style="margin-top:20px"><tr><td style="width:55%">Diterima tanggal : .................<br>Yang Menerima,<br><br><br><br>( ................................ )<br>NIP ............................<td>${s.jab},<br><br><br><br><br><b><u>${s.kepsek}</u></b><br>NIP ${s.nip}</table>`]);
 const g=(d.guru||'').split('\n').filter(x=>x.trim()).map(x=>x.split('\t')),tp=v('tp');
 const blok=(k,a)=>`<table class="p j"><tr><td style="width:32mm"><b>${k}</b><td style="width:4mm">:<td><ol ${k==='MENIMBANG'?'type="a"':''}>${a.map(x=>'<li>'+x).join('')}</ol></table>`;
 const PM='Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi Nomor ',JJ=' pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah.';
 const sk='<div class="h1">'+kop+`<p class="c"><b>SURAT KEPUTUSAN<br>KEPALA SEKOLAH DASAR NEGERI MUARA BAKTI 01</b><br>Nomor : ${no}<br><b>TENTANG<br>PEMBAGIAN TUGAS DALAM KEGIATAN PROSES BELAJAR MENGAJAR<br>TAHUN PELAJARAN ${tp}</b></p>`+blok('MENIMBANG',['Bahwa dalam rangka memperlancar pelaksanaan proses belajar mengajar serta meningkatkan efektivitas pelayanan pendidikan di SD Negeri Muara Bakti 01 Kecamatan Babelan, dipandang perlu menetapkan pembagian tugas Guru dan Tenaga Kependidikan;','Bahwa Pegawai/Guru dan Tenaga Kependidikan yang nama-namanya tercantum dalam lampiran Surat Keputusan ini dipandang cakap, mampu, dan memenuhi syarat untuk diberikan tugas dan tanggung jawab tersebut;',`Bahwa berdasarkan pertimbangan pada huruf a dan b, perlu menetapkan Surat Keputusan Kepala SD Negeri Muara Bakti 01 tentang Pembagian Tugas Guru dan Tenaga Kependidikan Tahun Pelajaran ${tp}.`])+blok('MENGINGAT',['Undang-Undang Nomor 20 Tahun 2003 tentang Sistem Pendidikan Nasional.','Undang-Undang Nomor 14 Tahun 2005 tentang Guru dan Dosen.','Peraturan Pemerintah Nomor 57 Tahun 2021 tentang Standar Nasional Pendidikan sebagaimana telah diubah dengan Peraturan Pemerintah Nomor 4 Tahun 2022.','Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 11 Tahun 2025 tentang Pemenuhan Beban Kerja Guru.','Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 7 Tahun 2025 tentang Penugasan Guru sebagai Kepala Sekolah.',PM+'16 Tahun 2022 tentang Standar Proses'+JJ,PM+'21 Tahun 2022 tentang Standar Penilaian Pendidikan'+JJ,PM+'47 Tahun 2023 tentang Standar Pengelolaan'+JJ,PM+'12 Tahun 2024 tentang Kurikulum'+JJ])+'</div><div class="h2"><p class="c"><b>MEMUTUSKAN</b></p><p><b>MENETAPKAN :</b></p>'+tb([['PERTAMA',`Menetapkan pembagian tugas Guru dalam kegiatan proses belajar mengajar, tugas bimbingan, dan/atau tugas tambahan, serta pembagian tugas Tenaga Kependidikan di SDN Muara Bakti 01 Tahun Pelajaran ${tp} sebagaimana tercantum dalam Lampiran keputusan ini.`],['KEDUA','Masing-masing Guru dan Tenaga Kependidikan wajib melaksanakan tugasnya dengan penuh tanggung jawab serta melaporkannya secara tertulis dan berkala kepada Kepala Sekolah.'],['KETIGA','Guru dan Tenaga Kependidikan wajib mengikuti evaluasi dan Penilaian Kinerja secara periodik, serta khusus bagi ASN wajib mengajukan penetapan angka kredit tahunan kepada pejabat yang berwenang sesuai peraturan yang berlaku.'],['KEEMPAT','Segala biaya yang timbul akibat keputusan ini dibebankan pada RAPBS, dana BOS, dan/atau sumber anggaran lain yang sah.'],['KELIMA','Keputusan ini mulai berlaku sejak tanggal ditetapkan, dengan ketentuan apabila di kemudian hari terdapat kekeliruan akan diperbaiki sebagaimana mestinya.']])+ditetapkan(s,d.tgl)+'Tembusan disampaikan kepada :<br>1. Yth. Kepala Dinas Pendidikan Kabupaten Bekasi</div>';
 const lamp=kop+'<div class="lp">'+`<p class="c"><b>PEMBAGIAN TUGAS GURU<br>DALAM PROSES BELAJAR MENGAJAR<br>TAHUN PELAJARAN ${tp}</b></p>`+grid(['No','Nama / NIP','Pangkat / Gol','Jabatan','Kelas','Pagi','Siang','Jam','Ket'],g.map((r,i)=>[i+1,`${r[0]}<br>${r[1]||''}`,...[2,3,4,5,6,7,8].map(n=>r[n]||'')])).replace('class="g"','class="g k"')+ditetapkan(s,d.tgl)+'</div>';
 const st=!/^ya/i.test(d.stg||'')?[]:g.filter(r=>/guru/i.test(r[3]||'')).map(r=>kop+judul('SURAT TUGAS',no)+tb([['Menimbang',`Bahwa untuk kelancaran proses belajar mengajar dan pemenuhan beban kerja guru pada Tahun Pelajaran ${tp}, dipandang perlu menerbitkan Surat Tugas.`],['Dasar',`Surat Keputusan Kepala SD Negeri Muara Bakti 01 Nomor ${no}.`]])+'<p class="c"><b>KEPALA SD NEGERI MUARA BAKTI 01 MEMBERI TUGAS</b></p>'+tb([['Nama',`<b>${r[0]}</b>`],['NIP',(r[1]||'-').replace(/^NIP\s*:?\s*/i,'')],['Pangkat/Gol. Ruang',r[2]||'-'],['Jabatan Guru',`${r[3]} ${r[4]||''}`]],'45mm')+`<p>Terhitung mulai tanggal ${BLN(d.mulai)} untuk mengajar dan melaksanakan tugas sebagai ${r[3]} ${r[4]||''} dengan beban ${r[7]||'24'} jam pelajaran per minggu, serta merencanakan, menilai, dan mengevaluasi hasil pembelajaran dengan penuh tanggung jawab.</p><p>Demikian Surat Tugas ini dibuat untuk dilaksanakan sebaik-baiknya.</p>`+ditetapkan(s,d.tgl));
 return hlm([sk,lamp,...st])}
const CSS=`.kertas{font:12pt/1.4 'Times New Roman',serif;color:#000}.kertas section{break-after:page}.kertas section:last-child{break-after:auto}.kertas table{width:100%;border-collapse:collapse}.kertas td{vertical-align:top;padding:1px 3px;border:0}.kertas .g td,.kertas .g th{border:1px solid #000;padding:3px 5px}.kertas .k{font-size:10pt}.kertas tr{break-inside:avoid}.kertas th{position:static;background:none;color:#000;font-size:inherit;text-align:center}.kertas .c{text-align:center}.kertas p{text-align:justify;margin:9px 0}.kertas p.c{text-align:center}.kertas ol{margin:0;padding-left:20px;text-align:justify}.kertas .h1,.kertas .h2{font-size:11.5pt}.kertas .h1{line-height:1.38}.kertas .h1 p{margin:6px 0}.kertas .h1 table{margin-bottom:6px}.kertas .j tr{break-inside:auto}.kertas .lp{font-size:10.5pt;line-height:1.25}.kertas .lp .k{font-size:9pt}.kertas .lp .g td,.kertas .lp .g th{padding:2px 4px}.kertas .kt{font:12pt/1.5 Arial,sans-serif}.kertas .h2{break-before:page;line-height:1.5}.kertas .h2 td{padding-bottom:10px}.kertas .h2 .ttd{margin-top:36px;margin-bottom:36px}.kertas .ttd{margin:20px 0 0 58%;break-inside:avoid}.kertas .cuti{font:10pt/1.12 'Times New Roman',serif}.kertas .cuti p{margin:4px 0}.kertas .cuti>img{height:29mm;object-fit:contain}.kertas .cuti table{width:99.8%}.kertas .cuti .f{table-layout:fixed}.kertas .cuti .f td{border:1px solid #000;padding:0 4px}.kertas .cuti .f .k{height:5mm}.kertas .cuti .f+.f{margin-top:-1px}.kertas .bsp{font:11.5pt/1.35 Cambria,'Times New Roman',serif}.kertas .bsp p{margin:7px 0}.kertas .bsp ul{margin:0;padding-left:18px}.kertas .bsp .j td{padding-bottom:4px}`;
PG.surat=async()=>{
 const ambil=k=>{try{return JSON.parse(localStorage.getItem(k))||{}}catch(_){return{}}},simpan=(k,o)=>{try{localStorage.setItem(k,JSON.stringify(o))}catch(_){}};
 const fld=([k,l,t,a],p)=>`<label style="display:block;${t==='area'?'grid-column:1/-1':''}">${l}${t==='area'?`<textarea data-${p}="${k}" rows="5" style="width:100%"></textarea>`:`<input data-${p}="${k}" type="${t||'text'}" value="${a||''}" style="width:100%">`}</label>`;
 const kotak=h=>`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px">${h}</div>`;
 $('#m').innerHTML=head('Surat','Pilih jenis surat, isi, lalu cetak di kertas F4.')+`<style>${CSS}${window.SKUM?SKUM.CSS:''}</style>`+kartu(`<p><select id="sj">${Object.entries(T).map(([k,x])=>`<option value="${k}">${x[0]}</option>`).join('')}</select> <select id="ss"></select></p><h4>Nomor dan tanggal</h4>${kotak(fld(['no','Nomor surat'],'d')+fld(['tgl','Tanggal surat','date'],'d'))}<p>Format <input id="np" style="width:320px"> Mulai urut <input id="nm" inputmode="numeric" style="width:80px"> <button id="nb">Ambil nomor otomatis</button></p><h4>Isi surat</h4><div id="sf"></div><details><summary>Kepala sekolah</summary>${kotak([['kepsek','Nama'],['nip','NIP'],['jab','Jabatan'],['tempat','Tempat']].map(a=>fld(a,'s')).join(''))}</details><p><button id="sb">Buat pratinjau</button> <button class="pr" id="sc">Cetak F4</button></p>`)+'<div class="card" style="overflow-x:auto"><div id="sp" class="kertas" contenteditable="true" style="background:#fff;width:215mm;padding:12mm 18mm;box-sizing:border-box"></div></div>';
 const baca=p=>Object.fromEntries([...document.querySelectorAll(`[data-${p}]`)].map(i=>[i.dataset[p],i.value]));
 const s0={...S0,...ambil('sekolahSurat2'),...(window.PROFIL?window.PROFIL.surat():{})};document.querySelectorAll('[data-s]').forEach(i=>i.value=s0[i.dataset.s]);
 const isi=o=>document.querySelectorAll('[data-d]').forEach(i=>{if(i.dataset.d in o)i.value=o[i.dataset.d]||''});
 const buat=()=>{const s=baca('s'),d=baca('d');simpan('sekolahSurat2',s);const jj=$('#sj').value;if(DEF[jj]){const {no,tgl,...sisa}=d;if(jj==='skumptk'){const {no,tgl,instansi,alamatins,induk,bayar,...pribadi}=d;simpan('bosp_skumptk',{instansi,alamatins,induk,bayar});if(d.nipg||d.nama)simpan('skum_'+(d.nipg||d.nama),pribadi)}else simpan('bosp_'+jj,jj==='cuti'?{kadis:d.kadis,nipk:d.nipk}:sisa)}if(d.guru)simpan('guruSurat',{t:d.guru});$('#sp').innerHTML=isiSurat($('#sj').value,d,s)};
 let murid=[],peg=[];
 const ambilPeg=async tab=>{const r=await call('a_baca',{tab}),kol=re=>r.head.findIndex(h=>re.test(String(h).trim())),
  n=kol(/^nama( lengkap| guru| pegawai)?$/i),ip=kol(/^nip\b/i),gl=kol(/pangkat|gol/i),jb=kol(/jabatan|jenis ptk|tugas/i),c=(v,i)=>i<0?'':String(v[i]??'').trim();
  const tl=kol(/^tempat lahir/i),tg=kol(/^tanggal lahir/i),dd=kol(/pendidikan/i),al=kol(/^alamat/i);
  const ex=Object.entries({jk:/^(jk|l\/p|jenis kelamin)/i,agama:/^agama/i,pangkat:/^pangkat/i,sk:/^(no\.?|nomor) ?sk/i,tmt:/^tmt/i,kepeg:/^(status kepegawaian|jenis (ptk|kepegawaian))/i}).map(([k,re])=>[k,kol(re)]);
  const hp=kol(/^(no\.? ?)?(hp|telp|telepon)/i);
  return r.rows.map(x=>({...Object.fromEntries(ex.map(([k,i])=>[k,c(x.v,i)])),telp:c(x.v,hp),ttl:c(x.v,tl),tgl_lahir:c(x.v,tg).slice(0,10),didik:c(x.v,dd),alamat:c(x.v,al),nama:c(x.v,n<0?1:n),nipg:c(x.v,ip),gol:c(x.v,gl),jabg:c(x.v,jb)||(tab==='GURU'?'Guru':'Tenaga Kependidikan')})).filter(p=>p.nama)};
 const form=()=>{const j=$('#sj').value,guru=ambil('guruSurat').t||'';
  $('#sf').innerHTML=kotak(T[j][2].split('|').map(x=>fld(x.split(':'),'d')).join(''));$('#sp').innerHTML='';
  $('#np').value=ambil('pola3_'+j).p||j==='cuti'&&'800.1.11.3/{urut}/SD.37/{romawi}/{tahun}'||`${T[j][1]}/{urut}/${window.PROFIL?window.PROFIL.kode():'SDN-MB01'}/{romawi}/{tahun}`;
  isi({no:'',guru});
  if(DEF[j])isi({...DEF[j],...ambil('bosp_'+j)});
  const jc=$('[data-d="jenis"]');if(j==='cuti'&&jc)jc.outerHTML=`<select data-d="jenis" style="width:100%">${CUTI.map(x=>`<option>${x}</option>`).join('')}</select>`;
  const g=guru.split('\n').filter(x=>x.trim()).map(x=>x.split('\t'));
  const list=j==='pindah'||j==='terima'||j==='aktif'?murid.map(v=>[`${v[42]} - ${v[1]}`,{nama:v[1],induk:v[2],nisn:v[4],jk:v[3]==='L'?'Laki-laki':v[3]==='P'?'Perempuan':v[3],ttl:v[5],tgl_lahir:/^\d{4}-\d\d-\d\d/.test(v[6])?String(v[6]).slice(0,10):'',kelas:v[42],ortu:v[24]||v[30],alamat:v[9]}]):j==='tugas'||j==='sppd'||j==='aktifguru'||j==='skbend'||j==='rkas'||j==='cuti'||j==='skumptk'?peg.length?peg.map(p=>[p.nama,p]):g.map(r=>[r[0],{nama:r[0],nipg:(r[1]||'').replace(/^NIP\s*:?\s*/i,''),gol:r[2],jabg:r[3]}]):[];
  $('#ss').hidden=!list.length;$('#ss').innerHTML='<option value="">Isi manual</option>'+list.map((x,i)=>`<option value="${i}">${esc(x[0])}</option>`).join('');
  $('#ss').onchange=e=>{const x=list[e.target.value];if(!x)return;if(j!=='skumptk')return isi(x[1]);
   /* kosongkan dulu supaya data pegawai sebelumnya tidak terbawa, lalu pakai isian tersimpan */
   const p=x[1],kosong=Object.fromEntries(SKUM.F.split('|').map(f=>[f.split(':')[0],''])),ttl=String(p.ttl||'').split(',')[0],ada=Object.fromEntries(Object.entries({nama:p.nama,nipg:p.nipg,lahir:ttl,tgl_lahir:p.tgl_lahir,gol:[p.pangkat,p.gol].filter(Boolean).join(' ')||p.gol,jk:p.jk==='L'?'Laki-laki':p.jk==='P'?'Perempuan':p.jk,agama:p.agama&&p.agama+' / Indonesia',jalan:p.alamat,sk:p.sk,tmt:p.tmt,jenis:p.kepeg}).filter(y=>y[1]));
   isi({...kosong,...SKUM.DEF,...ambil('bosp_skumptk'),...ada,...ambil('skum_'+(p.nipg||p.nama))})};
  if(j==='skumptk'&&!FOTO)call('fotoSemua',{}).then(r=>{FOTO=r.foto||{};segar()}).catch(()=>{});
  if(j==='sk'&&peg.length){$('#sf').insertAdjacentHTML('beforeend','<p><button id="ag">Isi dari data Guru &amp; Tendik</button></p>');
   $('#ag').onclick=()=>{const t=$('[data-d="guru"]');if(t.value&&!confirm('Ganti daftar yang sudah ada?'))return;t.value=peg.map(p=>[p.nama,p.nipg,p.gol,p.jabg,'','','','',''].join('\t')).join('\n')}}};
 /* isi daftar tim / peserta dari data Guru & Tendik */
 const formAwal=()=>{form();const j=$('#sj').value,k=j==='sktim'?'tim':j==='rkas'?'peserta':'';
  if(!k||!peg.length)return;$('#sf').insertAdjacentHTML('beforeend','<p><button id="ab">Isi dari data Guru &amp; Tendik</button></p>');
  $('#ab').onclick=()=>{const t=$(`[data-d="${k}"]`),ks=baca('s').kepsek;if(t.value&&!confirm('Ganti daftar yang sudah ada?'))return;
   const lain=peg.filter(p=>inti(p.nama)!==inti(ks));
   t.value=(j==='sktim'?[`Penanggung Jawab ; ${ks} ; ${baca('s').jab}`,...lain.map(p=>`Anggota ; ${p.nama} ; ${p.jabg}`)]:[`${ks} ; Kepala Sekolah`,...lain.map(p=>`${p.nama} ; ${p.jabg}`)]).join('\n')}};
 $('#sj').onchange=formAwal;form();
 const aman=()=>{document.querySelectorAll('[data-d]').forEach(i=>{if(i.type!=='date')i.value=i.value.replace(/[<>]/g,'')})};
 $('#sb').onclick=()=>{aman();buat();diedit=false};
 /* pratinjau ikut berubah setiap isian diganti */
 const segar=()=>{if($('#sp').innerHTML&&!diedit){aman();buat()}};
 $('#sj').closest('.card').addEventListener('change',e=>{if(e.target.matches('[data-d],[data-s]')){if(diedit&&confirm('Perbarui pratinjau? Ketikan Anda langsung di pratinjau akan hilang.'))diedit=false;segar()}else if(e.target.id==='ss')segar()});
 const kunciSurat=(j,d)=>j==='pindah'||j==='terima'?d.nama:j==='aktif'||j==='aktifguru'?[d.nama,d.tgl,d.keperluan].filter(Boolean).join(' | '):j==='sk'?'SK '+d.tp:j==='cuti'?d.nama+' | '+d.mulai:j==='sktim'?'Tim BOSP '+d.ta:j==='rkas'?'Rapat RKAS '+d.ta+' | '+d.tglr:j==='skbend'?d.nama+' | '+d.tgl:[d.nama||d.kepada,d.mulai||d.tgl,d.hal].filter(Boolean).join(' | ');
 const ambilNomor=async()=>{try{aman();const j=$('#sj').value,d=baca('d');
  if(j==='skumptk')return toast('Formulir ini tidak memakai nomor surat.');
  const kunci=kunciSurat(j,d);
  if(!(j==='sk'?d.tp:j==='sktim'||j==='rkas'?d.ta:j==='pengantar'?d.hal:d.nama))return toast('Isi nama/perihal dulu.',1);
  const r=await call('a_nomor',{jenis:j,nama:kunci,pola:$('#np').value,mulai:$('#nm').value});
  simpan('pola3_'+j,{p:$('#np').value});isi({no:r.nomor});buat();toast(r.lama?'Surat ini sudah punya nomor.':'✓ Nomor dicatat');return true}catch(e){toast(e.message,1)}};
 $('#nb').onclick=ambilNomor;
 let diedit=false;$('#sp').oninput=()=>{diedit=true};
 $('#sc').onclick=async()=>{aman();
  /* Setiap surat yang dicetak dipastikan masuk Arsip Surat */
  if($('#sj').value==='skumptk'){const x=baca('d');if(!x.nama)return toast('Pilih pegawai dulu.',1);isi({no:'Tanpa nomor - SKUMPTK '+(x.nipg||x.nama)+' - '+x.tgl});if(!diedit||!$('#sp').innerHTML)buat()}
  else if(!baca('d').no){if(diedit&&!confirm('Nomor surat masih kosong. Mengambil nomor akan membuat ulang pratinjau, sehingga ketikan Anda di pratinjau hilang. Lanjutkan?'))return;if(!await ambilNomor())return;diedit=false}
  else if(!diedit||!$('#sp').innerHTML)buat();
  const j=$('#sj').value,d=baca('d');
  /* cegah tanggal yang tidak masuk akal sebelum dicetak */
  const salah=[];
  if(DEF[j]&&!d.tgl)salah.push('Tanggal surat masih kosong.');
  if(j!=='skumptk'&&d.tgl&&!d.no.includes(d.tgl.slice(0,4)))salah.push('Tahun pada nomor surat berbeda dengan tahun tanggal surat.');
  if(j==='rkas'&&d.tgl&&d.tglr&&d.tgl>d.tglr)salah.push('Tanggal undangan sesudah tanggal rapat.');
  if(j==='sktim'&&d.tgl&&d.rapat&&d.tgl<d.rapat)salah.push('Tanggal SK sebelum tanggal rapat pembentukan tim.');
  if(j==='cuti'&&(!d.mulai||!d.selesai||d.selesai<d.mulai))salah.push('Tanggal mulai/selesai cuti belum benar.');
  if(salah.length&&!confirm(salah.join('\n')+'\nTetap cetak?'))return;
  try{await call('a_keluar',{surat:{nomor:d.no,tgl:d.tgl||new Date().toLocaleDateString('sv-SE'),jenis:T[j][0],nama:kunciSurat(j,d)}})}
  catch(e){if(!confirm('Surat belum tercatat di arsip: '+e.message+'\nTetap cetak?'))return}const f=document.createElement('iframe');f.style.cssText='position:fixed;left:-9999px;width:179mm;height:306mm;border:0';f.onload=()=>{f.contentDocument.querySelectorAll('section').forEach(sec=>{if(sec.classList.contains('land'))return;const bagian=sec.querySelector('.h1')?[sec.querySelector('.h2')]:[];const h1=sec.querySelector('.h1');(h1?[h1,...bagian]:[sec]).forEach(el=>{const maks=265*96/25.4,h=el.getBoundingClientRect().height;if(h>maks)el.style.zoom=maks/h})});f.contentWindow.print();setTimeout(()=>f.remove(),60000)};f.srcdoc=`<meta charset="utf-8"><style>@page{size:215mm 330mm;margin:12mm 18mm}body{margin:0}${CSS}${window.SKUM?SKUM.CSS:''}</style><div class="kertas">${$('#sp').innerHTML}</div>`;document.body.appendChild(f)};
 try{murid=(await call('a_baca',{tab:'PD'})).rows.map(r=>r.v);form()}catch(x){toast(x.message,1)}
 for(const tab of ['GURU','TENDIK'])try{peg.push(...await ambilPeg(tab))}catch(x){toast('Data '+tab+' tidak terbaca: '+x.message,1)}
 formAwal()};
})();

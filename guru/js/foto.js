/* ===== FOTO WALI KELAS di pojok kanan atas. Disimpan di spreadsheet (tab "Foto") ===== */
(()=>{
const av=document.querySelector('.uc .av');if(!av)return;
const BAWAAN=av.getAttribute('src'),go=av.closest('.go')||av,uc=av.closest('.uc');
const file=document.createElement('input');file.type='file';file.accept='image/*';file.hidden=true;
const tbl=document.createElement('button');tbl.type='button';tbl.className='ft-tbl';tbl.textContent='📷';tbl.title='Ganti foto wali kelas';tbl.setAttribute('aria-label',tbl.title);tbl.hidden=true;
const hapus=document.createElement('button');hapus.type='button';hapus.className='ft-hps';hapus.textContent='✕';hapus.title='Hapus foto';hapus.setAttribute('aria-label',hapus.title);hapus.hidden=true;
uc.style.position='relative';uc.append(tbl,hapus,file);
let kunci='',boleh=false;
/* tombol menempel di tepi foto */
const letak=()=>{const x=av.offsetLeft,y=av.offsetTop,w=av.offsetWidth;tbl.style.left=x+w-22+'px';tbl.style.top=y+w-24+'px';hapus.style.left=x+w-18+'px';hapus.style.top=y-2+'px'};
addEventListener('resize',letak);
const pasang=f=>{av.src=f||BAWAAN;hapus.hidden=!f||!boleh;letak()};
async function ambil(){const k=KELAS;boleh=false;tbl.hidden=true;pasang('');
 const pai=USER.peran==='Guru PAI';
 try{const r=await apiCall(pai?{act:'fotoSaya',token:TOKEN}:{act:'fotoAmbil',token:TOKEN,kelas:k});if(pai)r.boleh=true;if(k!==KELAS||r.err)return;boleh=!!r.boleh;tbl.hidden=!boleh;pasang(r.foto);setTimeout(letak,300)}catch(e){kunci=''}}
setInterval(()=>{if(!USER||!KELAS||!TOKEN)return;const k=USER.nip+'|'+KELAS;if(k!==kunci){kunci=k;ambil()}},500);
/* potong persegi (sedikit ke atas agar wajah pas) dan perkecil supaya muat di satu sel */
const kecilkan=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('File bukan gambar yang bisa dibaca. Gunakan JPG atau PNG.'))};
 i.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(i.width,i.height),c=document.createElement('canvas');let n=320,q=.85,d;
  do{c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(i,(i.width-s)/2,(i.height-s)*.3,s,s,0,0,n,n);d=c.toDataURL('image/jpeg',q);if(q>.6)q-=.1;else n-=40}while(d.length>45000&&n>=120);ok(d)};i.src=u});
async function kirim(foto){const k=KELAS;try{const r=await apiCall({act:'fotoSimpan',token:TOKEN,kelas:k,foto});
  if(r.err){alert(r.err==='act'?'Server belum diperbarui. Pasang Code.gs yang baru lalu deploy versi baru.':(r.msg||r.err));return}
  if(k===KELAS)pasang(foto);pemilik='';toast(foto?'✓ Foto tersimpan':'Foto dihapus')}catch(e){alert('Foto belum tersimpan, periksa koneksi. '+e.message)}}
let untukSaya=false;
tbl.onclick=()=>{untukSaya=!!USER&&USER.peran==='Guru PAI';file.click()};
file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;try{const d=await kecilkan(f);await(untukSaya?kirimSaya(d):kirim(d))}catch(e){alert(e.message)}};
hapus.onclick=()=>{const pai=USER.peran==='Guru PAI';if(confirm(pai?'Hapus foto Anda?':'Hapus foto wali kelas ini?'))(pai?kirimSaya:kirim)('')};
/* Foto Saya: untuk semua pengguna (Admin, Guru PAI, Wali Kelas) */
const bar=document.querySelector('#bar .ac');
const saya=document.createElement('button');saya.type='button';saya.className='bb b4';saya.id='fotoku';
const gbr=document.createElement('img');gbr.alt='';gbr.hidden=true;const teks=document.createElement('span');teks.textContent='📷 Foto Saya';saya.append(gbr,teks);
if(bar)bar.insertBefore(saya,document.getElementById('pn'));
const pasangSaya=f=>{gbr.hidden=!f;if(f)gbr.src=f;teks.textContent=f?'Foto Saya':'📷 Foto Saya'};
saya.onclick=()=>{untukSaya=true;file.click()};
async function kirimSaya(foto){try{const r=await apiCall({act:'fotoPegawaiSimpan',token:TOKEN,nip:USER.nip,foto});
  if(r.err){alert(r.err==='act'?'Server belum diperbarui. Pasang Code.gs yang baru lalu deploy versi baru.':(r.msg||r.err));return}
  pasangSaya(foto);kunci='';toast(foto?'✓ Foto Anda tersimpan':'Foto dihapus')}catch(e){alert('Foto belum tersimpan, periksa koneksi. '+e.message)}}
let pemilik='';
/* Guru PAI: pojok kanan atas menampilkan nama dan fotonya sendiri */
{const asli=draw;draw=function(){const h=asli.apply(this,arguments);if(USER&&USER.peran==='Guru PAI'){go.style.display='';setTimeout(letak)}return h}}
setInterval(async()=>{if(!USER||!TOKEN||pemilik===USER.nip)return;pemilik=USER.nip;try{const r=await apiCall({act:'fotoSaya',token:TOKEN});if(!r.err)pasangSaya(r.foto)}catch(e){pemilik=''}},600);
})();

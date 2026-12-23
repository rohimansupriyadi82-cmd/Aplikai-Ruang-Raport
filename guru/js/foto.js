/* ===== FOTO WALI KELAS di pojok kanan atas. Disimpan di spreadsheet (tab "Foto") ===== */
(()=>{
const av=document.querySelector('.uc .av');if(!av)return;
const BAWAAN=av.getAttribute('src'),go=av.closest('.go')||av,uc=av.closest('.uc');
const file=document.createElement('input');file.type='file';file.accept='image/*';file.hidden=true;
uc.append(file);
let kunci='',boleh=false,ada=false;

const pasang=f=>{ada=!!f;av.src=f||BAWAAN;av.style.cursor=boleh?'pointer':'';av.title=boleh?'Klik untuk ganti foto'+(ada?' (klik kanan / tahan untuk hapus)':''):''};
async function ambil(){const k=KELAS;boleh=false;pasang('');
 const pai=USER.peran==='Guru PAI';
 try{const r=await apiCall(pai?{act:'fotoSaya',token:TOKEN}:{act:'fotoAmbil',token:TOKEN,kelas:k});if(pai)r.boleh=true;if(k!==KELAS||r.err)return;boleh=!!r.boleh;pasang(r.foto)}catch(e){kunci=''}}
setInterval(()=>{if(!USER||!KELAS||!TOKEN)return;const k=USER.nip+'|'+KELAS;if(k!==kunci){kunci=k;ambil()}},500);
/* potong persegi (sedikit ke atas agar wajah pas) dan perkecil supaya muat di satu sel */
const kecilkan=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('File bukan gambar yang bisa dibaca. Gunakan JPG atau PNG.'))};
 i.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(i.width,i.height),c=document.createElement('canvas');let n=320,q=.85,d;
  do{c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(i,(i.width-s)/2,(i.height-s)*.3,s,s,0,0,n,n);d=c.toDataURL('image/jpeg',q);if(q>.6)q-=.1;else n-=40}while(d.length>45000&&n>=120);ok(d)};i.src=u});
async function kirim(foto){const k=KELAS;try{const r=await apiCall({act:'fotoSimpan',token:TOKEN,kelas:k,foto});
  if(r.err){alert(r.err==='act'?'Server belum diperbarui. Pasang Code.gs yang baru lalu deploy versi baru.':(r.msg||r.err));return}
  if(k===KELAS)pasang(foto);pemilik='';toast(foto?'✓ Foto tersimpan':'Foto dihapus')}catch(e){alert('Foto belum tersimpan, periksa koneksi. '+e.message)}}
let untukSaya=false;
av.addEventListener('click',e=>{if(!boleh)return;e.preventDefault();e.stopPropagation();untukSaya=USER.peran==='Guru PAI';file.click()});
file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;try{const d=await kecilkan(f);await(untukSaya?kirimSaya(d):kirim(d))}catch(e){alert(e.message)}};
av.addEventListener('contextmenu',e=>{if(!boleh||!ada)return;e.preventDefault();const pai=USER.peran==='Guru PAI';if(confirm(pai?'Hapus foto Anda?':'Hapus foto wali kelas ini?'))(pai?kirimSaya:kirim)('')});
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
{const asli=draw;draw=function(){const h=asli.apply(this,arguments);if(USER&&USER.peran==='Guru PAI'){go.style.display=''}return h}}
setInterval(async()=>{if(!USER||!TOKEN||pemilik===USER.nip)return;pemilik=USER.nip;try{const r=await apiCall({act:'fotoSaya',token:TOKEN});if(!r.err)pasangSaya(r.foto)}catch(e){pemilik=''}},600);
})();

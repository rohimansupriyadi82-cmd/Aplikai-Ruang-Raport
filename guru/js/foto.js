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
 try{const r=await apiCall({act:'fotoAmbil',token:TOKEN,kelas:k});if(k!==KELAS||r.err)return;boleh=!!r.boleh;tbl.hidden=!boleh;pasang(r.foto);setTimeout(letak,300)}catch(e){kunci=''}}
setInterval(()=>{if(!USER||!KELAS||!TOKEN)return;const k=USER.nip+'|'+KELAS;if(k!==kunci){kunci=k;ambil()}},500);
/* potong persegi (sedikit ke atas agar wajah pas) dan perkecil supaya muat di satu sel */
const kecilkan=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image();i.onerror=()=>{URL.revokeObjectURL(u);no(new Error('File bukan gambar yang bisa dibaca. Gunakan JPG atau PNG.'))};
 i.onload=()=>{URL.revokeObjectURL(u);const s=Math.min(i.width,i.height),c=document.createElement('canvas');let n=320,q=.85,d;
  do{c.width=c.height=n;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,n,n);x.drawImage(i,(i.width-s)/2,(i.height-s)*.3,s,s,0,0,n,n);d=c.toDataURL('image/jpeg',q);if(q>.6)q-=.1;else n-=40}while(d.length>45000&&n>=120);ok(d)};i.src=u});
async function kirim(foto){const k=KELAS;try{const r=await apiCall({act:'fotoSimpan',token:TOKEN,kelas:k,foto});
  if(r.err){alert(r.err==='act'?'Server belum diperbarui. Pasang Code.gs yang baru lalu deploy versi baru.':(r.msg||r.err));return}
  if(k===KELAS)pasang(foto);toast(foto?'✓ Foto tersimpan':'Foto dihapus')}catch(e){alert('Foto belum tersimpan, periksa koneksi. '+e.message)}}
tbl.onclick=()=>file.click();
file.onchange=async()=>{const f=file.files[0];file.value='';if(!f)return;try{await kirim(await kecilkan(f))}catch(e){alert(e.message)}};
hapus.onclick=()=>{if(confirm('Hapus foto wali kelas ini?'))kirim('')};
})();

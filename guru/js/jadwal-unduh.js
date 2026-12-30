/* Unduh PNG F4 di menu Jadwal Pelajaran (wali kelas). Mengikuti tema yang sedang dipilih. */
(()=>{
/* nama wali kelas di tanda tangan: huruf kapital, gelar setelah koma tetap */
const P=HTMLIFrameElement.prototype,d=Object.getOwnPropertyDescriptor(P,'srcdoc');
Object.defineProperty(P,'srcdoc',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,v);const h=d.get.call(this);
 if(h.includes('<title>Jadwal '))this.setAttribute('srcdoc',h.replace(/(<br>Wali Kelas<b>)([^<]*)/,(_,a,n)=>{const[x,...g]=n.split(',');return a+[x.toUpperCase(),...g].join(',')}))}});
/* F4 mendatar 330 x 215 mm pada 300 DPI = 3898 x 2539 piksel */
async function png(html){const W=1247,H=813,doc=new DOMParser().parseFromString(html,'text/html'),st=doc.createElement('style');
 st.textContent='html{width:'+W+'px;height:'+H+'px;overflow:hidden}body{margin:0!important;box-sizing:border-box;width:'+W+'px!important;height:'+H+'px;padding:8mm!important;position:relative}.wm{position:absolute!important}';doc.body.appendChild(st);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="3898" height="2539" viewBox="0 0 '+W+' '+H+'"><foreignObject width="'+W+'" height="'+H+'">'+new XMLSerializer().serializeToString(doc.documentElement)+'</foreignObject></svg>';
 const img=new Image();await new Promise((ok,no)=>{img.onload=ok;img.onerror=()=>no(Error('Gambar tidak bisa dibuat.'));img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)});
 const c=document.createElement('canvas');c.width=3898;c.height=2539;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0);
 return new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(Error('Gambar tidak bisa dibuat.')),'image/png'))}
const pasang=()=>{const el=document.getElementById('jdw'),cetak=el&&el.querySelector('button.bb');if(!cetak||el.querySelector('#jpng'))return;
 const b=document.createElement('button');b.id='jpng';b.type='button';b.className=cetak.className;b.textContent='🖼️ Unduh PNG F4';
 b.onclick=async()=>{const h=el.querySelector('iframe').srcdoc,t=/<title>(.*?)<\/title>/.exec(h);b.disabled=true;b.textContent='Membuat…';
  try{const a=document.createElement('a');a.href=URL.createObjectURL(await png(h));a.download=(t?t[1]:'Jadwal')+' F4.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch(e){alert(e.message)}
  b.disabled=false;b.textContent='🖼️ Unduh PNG F4'};cetak.after(' ',b)};
new MutationObserver(pasang).observe(document.body,{childList:true,subtree:true});pasang();
})();

/* Seragam Senin-Jumat per kelas. Muat PALING AWAL, sebelum skrip jadwal (admin dan guru).
   Disimpan sebagai baris khusus "SERAGAM" bersama jadwal, jadi server tidak perlu diubah. */
(()=>{
const PIL=['PUTIH-MERAH','OLAHRAGA','ADAT','BATIK SEKOLAH','MUSLIM','PRAMUKA'],HARI=['Senin','Selasa','Rabu','Kamis','Jumat'];
const data={},asli=window.fetch.bind(window);
const nk=k=>String(k||'').toUpperCase().replace(/KELAS|\s/g,'');
const e=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const panel=()=>document.getElementById('srg');
const isian=()=>[...panel().querySelectorAll('select')].map(s=>s.value);
function gambar(kelas){
  const t=document.getElementById('jt');if(!t)return;
  let p=panel();if(!p){p=document.createElement('div');p.id='srg';t.parentElement.after(p)}
  p.dataset.k=nk(kelas);const v=data[nk(kelas)]||[];
  p.innerHTML='<h3>👕 Seragam Senin - Jumat</h3><div style="display:flex;flex-wrap:wrap;gap:8px">'+HARI.map((h,i)=>`<label style="flex:1;min-width:140px">${h}<br><select style="width:100%"><option value=""></option>${[...new Set([...PIL,v[i]].filter(Boolean))].map(o=>`<option ${o===v[i]?'selected':''}>${e(o)}</option>`).join('')}</select></label>`).join('')+'</div>';
  p.onchange=()=>{data[p.dataset.k]=isian();document.getElementById('js')?.click()}}
window.fetch=async(a,o)=>{
  let q;try{q=JSON.parse(o.body)}catch(_){}
  if(q&&q.act==='j_simpan'){
    const p=panel(),v=p&&p.dataset.k===nk(q.kelas)?isian():data[nk(q.kelas)];
    q.baris=(q.baris||[]).filter(r=>r[0]!=='SERAGAM');
    if(v&&v.some(Boolean))q.baris.push(['SERAGAM',...v,'']);
    return asli(a,{...o,body:JSON.stringify(q)})}
  const r=await asli(a,o);
  if(!q||q.act!=='j_muat')return r;
  let d;try{d=await r.clone().json()}catch(_){return r}
  if(!d.ok||!Array.isArray(d.baris))return r;
  const s=d.baris.find(x=>x[0]==='SERAGAM'),k=d.kelas||q.kelas;
  data[nk(k)]=s?s.slice(1,6):[];
  d.baris=d.baris.filter(x=>x[0]!=='SERAGAM');
  const jk=document.getElementById('jk');
  if(jk&&nk(jk.value)===nk(q.kelas))gambar(q.kelas);
  return new Response(JSON.stringify(d),{headers:{'Content-Type':'application/json'}})};
/* tambahkan baris seragam ke semua hasil cetak, PDF, PNG dan pratinjau */
function sisip(h){
  const m=/<title>Jadwal (.*?)<\/title>/.exec(h);if(!m||h.includes('class="sg"'))return h;
  const p=panel(),k=nk(m[1].replace(/&amp;/g,'&')),v=p&&p.dataset.k===k?isian():data[k];
  if(!v||!v.some(Boolean))return h;
  const n=(h.match(/<tr style="height:/g)||[]).length||1,t=Math.max(4,Math.min(14,Math.floor((96-1.6*(n+1))/n*10)/10));
  return h.replace(/<tr style="height:[\d.]+mm">/g,()=>`<tr style="height:${t}mm">`)
    .replace('</table>',()=>`<tr class="sg" style="height:10mm"><th class="w">👕 Seragam</th>${HARI.map((_,i)=>`<td style="background:#fff;color:#22304a;font-weight:800">${e(v[i]||'-')}</td>`).join('')}<td style="background:#fff;color:#22304a">-</td></tr></table>`)
    .replace('</style>',()=>'footer b{margin-top:8mm!important}'+(n>8?'td{font-size:7.5pt!important;line-height:1!important;padding:0 .5mm!important}td i{font-size:9pt!important}header{padding-top:1mm!important;padding-bottom:1mm!important}h1{font-size:19pt!important}':'')+'</style>')}
const P=HTMLIFrameElement.prototype,d=Object.getOwnPropertyDescriptor(P,'srcdoc');
Object.defineProperty(P,'srcdoc',{configurable:true,enumerable:true,get:d.get,set(v){d.set.call(this,sisip(String(v)))}});
})();

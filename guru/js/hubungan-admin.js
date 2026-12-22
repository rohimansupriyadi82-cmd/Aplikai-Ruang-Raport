
if(window!==window.parent){const atas=[];for(let w=window;w!==w.parent;){w=w.parent;atas.push(w)}
addEventListener('message',e=>{const t=e.data&&e.data.rrToken;if(!t||!atas.includes(e.source)||t===TOKEN)return;try{sessionStorage.setItem('rr_tok',t)}catch(x){return}location.reload()});
atas.forEach(w=>w.postMessage('rr-siap','*'))}

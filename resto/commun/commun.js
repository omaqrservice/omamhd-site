const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F=n=>Math.round(+n||0).toString().replace(/\B(?=(\d{3})+$)/g,' ')+' F';
const il=t=>{const m=Math.floor((Date.now()/1000-t)/60);return m<1?'à l’instant':m<60?'il y a '+m+' min':'il y a '+Math.floor(m/60)+' h'};
const uuid=()=>{const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return h.slice(0,8)+'-'+h.slice(8,12)+'-'+h.slice(12,16)+'-'+h.slice(16,20)+'-'+h.slice(20)};
const mem={lire(k,d){try{const v=localStorage.getItem('oma-'+k);return v?JSON.parse(v):d}catch(e){return d}},garder(k,v){try{v==null?localStorage.removeItem('oma-'+k):localStorage.setItem('oma-'+k,JSON.stringify(v))}catch(e){}}};
async function api(f,p={}){
 const a=new AbortController(),t=setTimeout(()=>a.abort(),20000);let r,j;
 try{r=await fetch(OMA.api+'/rest/v1/rpc/'+f,{method:'POST',signal:a.signal,headers:{'Content-Type':'application/json',apikey:OMA.cle},body:JSON.stringify(p)});j=await r.json()}
 catch(e){const x=new Error('Pas de connexion. Vérifiez internet et réessayez.');x.reseau=true;throw x}finally{clearTimeout(t)}
 if(!r.ok){const connu=/^P0/.test(j&&j.code||'');const x=new Error(connu?j.message:'Le service ne répond pas. Réessayez.');x.code=j&&j.code;x.reseau=r.status>=500;throw x}
 return j}
let tt;function dire(m){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=m;t.hidden=false;clearTimeout(tt);tt=setTimeout(()=>t.hidden=true,4200)}
function couleur(c){if(!/^#[0-9a-f]{6}$/.test(c))return;const v=[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255).map(x=>x<=.03928?x/12.92:((x+.055)/1.055)**2.4);const l=.2126*v[0]+.7152*v[1]+.0722*v[2];document.documentElement.style.setProperty('--c',c);document.documentElement.style.setProperty('--ci',l>.18?'#121411':'#ffffff')}
const img=p=>/^data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+$/.test(p||'')?p:'';

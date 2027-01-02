// Garde les écrans de l'application ; les commandes viennent toujours d'internet.
const N='oma-resto-10',L=['./','manifest.webmanifest','icone-192.png','../commun/style.css','../commun/commun.js','../commun/config.js','../commun/qrcode.js','../commun/manrope.woff2','pdf.js','app.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(N).then(c=>c.addAll(L)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('oma-resto-')&&x!==N).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||Response.error()))});

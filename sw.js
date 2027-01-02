const C='gelo-v10',F=['./','manifest.webmanifest','icone-192.png','topo.jpg','agua.jpg','cubo.webp','qrcode.js','rubik.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Rede primeiro, para receber atualizacoes; sem internet, usa a copia guardada
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
const q=e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request,{cache:'no-cache'});
e.respondWith(q.then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

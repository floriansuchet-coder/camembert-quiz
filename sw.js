// Garde le jeu sur l'appareil pour l'ouvrir sans Internet. Augmenter le numéro à chaque version.
const C='camembert-34',F=['./','index.html','manifest.webmanifest','three.min.js','mqtt.min.js','qrcode.js','figtree-500.woff2','figtree-700.woff2','figtree-800.woff2','unbounded-600.woff2','unbounded-800.woff2','icon-192.png','icon-512.png','icon-mask.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('camembert-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')return e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',y)))}return x}).catch(()=>caches.match('./')));
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});

const C='onthi-27415cac42',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-mask-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('onthi-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>r.ok?r:Promise.reject()).catch(()=>caches.match('./')));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

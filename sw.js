// guarda o app no aparelho para abrir sem internet
const C='vistoria-1',F=['./index.html','./manifest.webmanifest','./icone-180.png','./icone-192.png','./icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('vistoria-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
  e.respondWith(caches.open(C).then(c=>c.match(e.request.mode=='navigate'?'./index.html':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});

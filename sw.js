const C='sleep-v2',F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// newest copy when online, saved copy when offline
self.addEventListener('fetch',e=>{ if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
  e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{const x=r.clone(); if(r.ok)caches.open(C).then(c=>c.put(e.request,x)); return r;}).catch(()=>caches.match(e.request))); });

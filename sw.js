const C='inn-v2';
const A=['./','index.html','app.css?v=2','js/core.js?v=2','js/data.js?v=2','js/cust.js?v=2','js/admin.js?v=2','js/boot.js?v=2','manifest.json','img/logo.png','img/icon.png','img/ph/fire.jpg','img/ph/kabsa.jpg','img/ph/cuts.jpg','img/ph/grill_fire.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});

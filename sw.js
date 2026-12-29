/* Hält die Seite bereit, falls das WLAN ausfällt. Mit Internet wird immer zuerst die neueste Fassung geladen. */
const C='planer-1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return a})
    .catch(()=>caches.match(r,{ignoreSearch:true}).then(a=>a||Response.error())));
});

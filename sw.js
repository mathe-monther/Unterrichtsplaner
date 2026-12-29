/* Hält die Seite bereit, falls das WLAN ausfällt. Mit Internet wird immer zuerst die neueste Fassung geladen. */
const C='planer-2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* Ablegen und ältere Fassungen derselben Datei wegwerfen */
async function merke(r,k){const c=await caches.open(C),u=new URL(r.url);await c.put(r,k);
  for(const q of await c.keys()){const v=new URL(q.url);if(v.pathname===u.pathname&&v.href!==u.href)await c.delete(q)}}
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(a=>{if(a.ok){const k=a.clone();e.waitUntil(merke(r,k))}return a})
    .catch(()=>caches.match(r).then(a=>a||caches.match(r,{ignoreSearch:true})).then(a=>a||Response.error())));
});

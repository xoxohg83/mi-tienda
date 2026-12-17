// Abre la app al instante y sin internet; baja la version nueva por detras.
const C='tiendita-1',F=['./','manifest.json','icono.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(new URL('./',location).pathname))return;
  const k=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(k),net=fetch(e.request).then(r=>{if(r.ok)c.put(k,r.clone());return r});
    if(old){e.waitUntil(net.catch(()=>{}));return old}
    return net}))});

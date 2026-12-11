const CACHE='bolt-log-shell-v3';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./bolt-charge/','./bolt-charge/index.html','./preview/','./preview/index.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('bolt-log-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{
  const u=new URL(e.request.url);
  const preview=u.pathname.includes('/bolt-logger/preview/');
  if(preview&&e.request.mode==='navigate'){
   try{const response=await fetch(e.request);if(response.ok){const cache=await caches.open(CACHE);await cache.put('./preview/',response.clone())}return response}catch{return await caches.match('./preview/')||await caches.match('./preview/index.html')||Response.error()}
  }
  try{return await fetch(e.request)}catch{return await caches.match(e.request)||(e.request.mode==='navigate'?await caches.match('./index.html'):Response.error())}
 })());
});
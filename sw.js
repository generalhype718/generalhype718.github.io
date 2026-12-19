/* Cache only public Toolkit hub assets. Never delete sibling apps' caches. */
const PREFIX='cfi-toolkit-hub-';
const CACHE=PREFIX+'v15';
const scope=new URL(self.registration.scope);
const files=new Set(['','index.html','resource-data.js','resource-search.js','keyword-search-v1.js','offline-guide.html','icon-192.png','manifest.webmanifest','toolkit-home.css','maneuvers/','maneuvers/index.html','presentations/','presentations/index.html','presentations/task-index.js','presentations/quick-cards.js','presentations/presentations.js','presentations/default-study-profile.json','acs/','acs/index.html','acs/FOI-ACS-Annotated-A-to-F.pdf','acs/pages/acs-1.webp','acs/pages/acs-2.webp','acs/pages/acs-3.webp','acs/pages/acs-4.webp','acs/pages/acs-5.webp','acs/pages/acs-6.webp'].map(path=>new URL(path,scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...files])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const key=new URL(event.request.url);
  if(key.origin!==scope.origin)return;
  key.search='';key.hash='';
  if(!files.has(key.href))return;
  event.respondWith(fetch(event.request).then(response=>{
    if(response.ok&&response.type==='basic'){
      const copy=response.clone();
      return caches.open(CACHE).then(cache=>cache.put(key.href,copy)).catch(()=>{}).then(()=>response);
    }
    return response;
  }).catch(async()=>{
    const cache=await caches.open(CACHE);
    return await cache.match(key.href)||new Response('This reference has not been saved to this device. Open your local PDF packet.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }));
});

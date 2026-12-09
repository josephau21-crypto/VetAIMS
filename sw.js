const VERSION='0.3.31';
const PREFIX='vetaims-static:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const FILES=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  try {
    const responses=await Promise.all(FILES.map(url=>fetch(new Request(url,{cache:'reload'}))));
    if(responses.some(r=>!r.ok))throw Error('Incomplete release');
    const marker='name="vetaims-release" content="'+VERSION+'"';
    if(!(await responses[0].clone().text()).includes(marker)||!(await responses[1].clone().text()).includes(marker)||!(await responses[3].clone().text()).includes("const VERSION='"+VERSION+"'"))throw Error('Mixed release versions');
    await Promise.all(FILES.map((url,i)=>cache.put(url,responses[i])));
  }catch(e){await caches.delete(CACHE);throw e;}
  // Never skip waiting automatically.
})()));
self.addEventListener('message',event=>{
  if(event.data?.type!=='INSTALL_VERIFIED_UPDATE'||event.data.version!==VERSION)return;
  event.waitUntil((async()=>{
    const port=event.ports[0];if(!port)return;
    const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});
    const others=clients.filter(c=>c.url.startsWith(self.registration.scope)&&c.id!==event.source?.id);
    if(others.length){port.postMessage({ok:false,error:'Close all other VetAIMS windows first.'});return;}
    port.postMessage({ok:true});await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url),scope=new URL(self.registration.scope);
  if(url.origin!==scope.origin)return;
  const entry=event.request.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL('./index.html',scope).pathname);
  // Version and recovery routes are intentionally never cached.
  if(!entry&&!FILES.includes(url.href))return;
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return await cache.match(entry?new URL('./index.html',scope).href:url.href)||fetch(event.request);})());
});

const PREFIX = 'vetaims-static:' + self.registration.scope + ':';
const CACHE = PREFIX + '0.3.17';
const FILES = ['./', './index.html', './manifest.webmanifest', './pwa.js', './icon-192.png', './icon-512.png'].map(p => new URL(p,self.registration.scope).href);
self.addEventListener('install', event => event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(FILES.map(url=>new Request(url,{cache:'reload'})));
  // Wait for existing app windows to close before replacing an active version.
})()));
self.addEventListener('activate', event => event.waitUntil((async()=>{
  for(const name of await caches.keys()) if(name.startsWith(PREFIX)&&name!==CACHE) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event=>{
  if(event.request.method!=='GET') return;
  const url=new URL(event.request.url);
  if(url.origin!==self.location.origin) return;
  const scope=new URL(self.registration.scope);
  const isEntry=event.request.mode==='navigate' && (url.pathname===scope.pathname || url.pathname===new URL('./index.html',scope).pathname);
  if(!isEntry&&!FILES.includes(url.href)) return;
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const hit=await cache.match(isEntry?new URL('./index.html',scope).href:url.href);
    return hit || fetch(event.request);
  })());
});

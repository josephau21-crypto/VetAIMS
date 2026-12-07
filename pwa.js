(() => {
  const el=document.getElementById('pwaStatus');
  if(!el) return;
  function show(text,warn=false){el.textContent=text;el.dataset.state=warn?'warn':'ok';}
  let ready=false;
  function status(){
    if(ready) show('Application cached for offline use · '+(navigator.onLine?'Online':'Offline')+' · Records remain on this device. Verify offline launch before use.');
    else show('Offline cache not yet confirmed · Keep connected until ready.',true);
  }
  if(!window.isSecureContext||!('serviceWorker' in navigator)){
    show('Offline installation unavailable: open the deployed HTTPS address in Safari, not a Files preview.',true);return;
  }
  status();window.addEventListener('online',status);window.addEventListener('offline',status);
  navigator.serviceWorker.register('./sw.js').then(async registration=>{
    if(registration.waiting) show('Application update waiting. Export backups and close all app windows after the case.',true);
    registration.addEventListener('updatefound',()=>{
      const w=registration.installing;
      if(w) w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller) show('Application update downloaded. Close all app windows after the case to apply it.',true);});
    });
    await navigator.serviceWorker.ready;
    const cache=await caches.open('vetaims-static:'+registration.scope+':0.3.7');
    const needed=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png'];
    ready=!!navigator.serviceWorker.controller&&(await Promise.all(needed.map(p=>cache.match(new URL(p,registration.scope).href)))).every(Boolean);
    status();
    if(!ready) navigator.serviceWorker.addEventListener('controllerchange',async()=>{
      ready=(await Promise.all(needed.map(p=>cache.match(new URL(p,registration.scope).href)))).every(Boolean);status();
    });
  }).catch(e=>show('Offline setup failed: '+e.message+'. Do not rely on offline launch.',true));
})();

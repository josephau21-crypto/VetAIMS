(() => {
  const el=document.getElementById('pwaStatus');
  if(!el) return;
  function show(text,warn=false){el.textContent=text;el.dataset.state=warn?'warn':'ok';}
  let ready=false, updateWaiting=false;
  function status(){
    if(updateWaiting){show('Update downloaded. Finish the case, export backups, then close all VetAIMS windows before reopening.',true);return;}
    if(ready) show('Application cached for offline use · '+(navigator.onLine?'Online':'Offline')+' · Records remain on this device. Verify offline launch before use.');
    else show('Offline cache not yet confirmed · Keep connected until ready.',true);
  }
  if(!window.isSecureContext||!('serviceWorker' in navigator)){
    show('Offline installation unavailable: open the deployed HTTPS address in Safari, not a Files preview.',true);return;
  }
  status();window.addEventListener('online',status);window.addEventListener('offline',status);
  navigator.serviceWorker.register('./sw.js').then(async registration=>{
    if(registration.waiting){updateWaiting=true;status();}
    registration.addEventListener('updatefound',()=>{
      const w=registration.installing;
      if(w) w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller){updateWaiting=true;status();}});
    });
    document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&navigator.onLine)registration.update().catch(()=>{});});
    await navigator.serviceWorker.ready;
    const cache=await caches.open('vetaims-static:'+registration.scope+':0.3.17');
    const needed=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png'];
    ready=!!navigator.serviceWorker.controller&&(await Promise.all(needed.map(p=>cache.match(new URL(p,registration.scope).href)))).every(Boolean);
    status();
    if(!ready) navigator.serviceWorker.addEventListener('controllerchange',async()=>{
      ready=(await Promise.all(needed.map(p=>cache.match(new URL(p,registration.scope).href)))).every(Boolean);status();
    });
  }).catch(e=>show('Offline setup failed: '+e.message+'. Do not rely on offline launch.',true));
})();

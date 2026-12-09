(()=>{
  const VERSION='0.3.33';
  const status=document.getElementById('pwaStatus'),msg=document.getElementById('updateStatus'),check=document.getElementById('checkUpdate'),install=document.getElementById('installUpdate');
  if(!status||!msg||!check||!install)return;
  const recovery=location.pathname.endsWith('/update.html');
  const scope=new URL('./',location.href);
  let reg,latest=null,busy=false,approved=false;
  const show=t=>{msg.textContent=t;};
  const say=t=>{status.textContent=t;};
  const setBusy=v=>{busy=v;check.disabled=v;install.disabled=v;};
  const versionOK=v=>typeof v==='string'&&/^\d+\.\d+\.\d+$/.test(v);
  const newer=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]>y[i];}return false;};
  if(!window.isSecureContext||!navigator.serviceWorker){say('Updates require the deployed HTTPS application in a supported browser.');check.disabled=true;return;}
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(approved)location.replace(scope.href);else show('Application cache changed. Finish your work and reopen VetAIMS when safe.');});
  function waiting(){if(reg?.waiting&&latest&&versionOK(latest)&&(recovery||newer(latest,VERSION))){install.hidden=false;show('Version '+latest+' downloaded. Finish clinical work, verify your full backup and close all other VetAIMS windows before installing.');}}
  async function inspect(){if(busy)return;setBusy(true);install.hidden=true;latest=null;try{
    if(!navigator.onLine)throw Error('Device offline');
    const url=new URL('version.json',scope);url.searchParams.set('check',Date.now());
    const response=await fetch(url,{cache:'no-store'});if(!response.ok)throw Error('Version check failed');
    const info=await response.json();if(!versionOK(info.version))throw Error('Invalid release metadata');latest=info.version;
    reg=await navigator.serviceWorker.register(new URL('sw.js',scope),{scope:scope.href,updateViaCache:'none'});
    reg.addEventListener('updatefound',()=>{reg.installing?.addEventListener('statechange',waiting);});
    await reg.update();
    if(reg.installing){const worker=reg.installing;await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Update download not yet finished; check again.')),25000);const done=()=>{if(['installed','activated','redundant'].includes(worker.state)){clearTimeout(timer);worker.removeEventListener('statechange',done);resolve();}};worker.addEventListener('statechange',done);done();});}
    if(reg.waiting){waiting();if(install.hidden)show('A worker is waiting; check again after the new release is available.');}
    else if(recovery){install.hidden=false;show('Server version '+latest+'. No waiting update detected. After backup and closing other windows, reopen the application to check its version.');}
    else if(newer(latest,VERSION))show('Version '+latest+' is available but not yet downloaded. Check again.');
    else show('Installed '+VERSION+' · Server '+latest+' · No newer release detected.');
  }catch(e){show('Unable to confirm update: '+e.message+'. Existing records and cache retained.');}finally{setBusy(false);}}
  check.addEventListener('click',inspect);
  install.addEventListener('click',async()=>{if(busy||!latest)return;if(!confirm('Confirm no patient is being monitored, all clinical work is finished, and a full JSON archive backup has been exported and checked. Close every other VetAIMS window. Continue?'))return;
    if(!recovery){const reason=window.vetAimsUpdateGuard?.()||'';if(reason){show(reason);return;}}
    setBusy(true);try{
      if(!reg?.waiting){if(recovery){location.replace(scope.href);return;}throw Error('Update not ready');}
      const channel=new MessageChannel();const result=await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('No response from update worker. Close other windows and check again.')),10000);channel.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data);};reg.waiting.postMessage({type:'INSTALL_VERIFIED_UPDATE',version:latest},[channel.port2]);});
      if(!result.ok)throw Error(result.error||'Update refused');approved=true;show('Installing approved update. Reopen VetAIMS if it does not restart automatically.');
      // The controller may have changed before the message was delivered.
      if(!reg.waiting&&reg.active?.state==='activated')location.replace(scope.href);
    }catch(e){show(e.message);}finally{setBusy(false);}});
  navigator.serviceWorker.register(new URL('sw.js',scope),{scope:scope.href,updateViaCache:'none'}).then(async r=>{reg=r;await navigator.serviceWorker.ready;const cache=await caches.open('vetaims-static:'+scope.href+':'+VERSION);const needed=['./','./index.html','./manifest.webmanifest','./pwa.js','./icon-192.png','./icon-512.png'];const ready=!!navigator.serviceWorker.controller&&(await Promise.all(needed.map(p=>cache.match(new URL(p,scope).href)))).every(Boolean);say(ready?'Offline application cache available · verify offline launch before use.':'Offline cache not yet verified.');}).catch(e=>say('Offline setup failed: '+e.message));
  inspect();
})();

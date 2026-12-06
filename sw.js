const CACHE='explor-action-v5-4-12-20261205';
const CORE=['./','./index.html','./style.css?v=5.4.12','./app.js?v=5.4.12','./data.js?v=5.4.12','./js/gps-navigation.js?v=5.4.12','./js/offline-map.js?v=5.4.12','./js/deeplink.js?v=5.4.12','./js/a11y-runtime.js?v=5.4.12','./manifest.webmanifest?v=5.4.12','./icon-192.png','./icon-512.png','./assets/guide-guard.webp','./assets/guide-think.webp','./assets/guide-welcome.webp','./privacy.html','./terrain.html'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE.map(path=>new Request(new URL(path,self.registration.scope),{cache:"reload"})))))});
self.addEventListener('activate',event=>{event.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('explor-action-')).map(k=>caches.delete(k))))]))});
const keys=new Map(CORE.map(path=>[new URL(path,self.registration.scope).href,path]));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url),scope=new URL(self.registration.scope);
  if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
  let key=keys.get(url.href);
  if(event.request.mode==='navigate'){
    const path=url.pathname.slice(scope.pathname.length);
    key=path===''||path==='index.html'?'./index.html':path==='privacy.html'?'./privacy.html':path==='terrain.html'?'./terrain.html':null;
  }
  if(!key)return;
  event.respondWith(caches.open(CACHE).then(async cache=>await cache.match(key)||fetch(event.request)));
});

'use strict';
const CACHE='eaglekids-shell-v11.1',SHELL='./index.html?v=11.1';
const FILES=[SHELL,'./style.css?v=11','./app.js?v=9','./enhancements.js?v=11','./operations.js?v=4','./install.js?v=11.1','./manifest.webmanifest?v=11.1','./icon-192.png','./icon-512.png','./eaglekids-tab-v6.svg','./eaglekids-tab-v6.ico','./eaglekids-tab-v6-32.png','./eaglekids-tab-v6-16.png','./favicon-32.png','./favicon.ico','./favicon.svg','./editorial.webp','./look-body.webp','./look-hood.webp','./look-pants.webp','./look-tee.webp'];
const SCOPE=new URL(self.registration.scope),absolute=f=>new URL(f,SCOPE).href,ASSETS=new Set(FILES.map(absolute));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(absolute(f),{cache:'reload',credentials:'same-origin'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('eaglekids-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==SCOPE.origin)return;
 if(r.mode==='navigate'&&(u.pathname===SCOPE.pathname||u.pathname===new URL('./index.html',SCOPE).pathname)){
  e.respondWith(fetch(r,{cache:'reload'}).catch(()=>caches.open(CACHE).then(c=>c.match(absolute(SHELL))).then(c=>c||new Response('EagleKids: откройте приложение при наличии интернета.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}}))));return;
 }
 if(!ASSETS.has(u.href))return;
 e.respondWith(caches.open(CACHE).then(async c=>await c.match(r)||fetch(r,{cache:'reload'})));
});

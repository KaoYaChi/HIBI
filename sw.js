// Bump RELEASE every time the application shell changes.
const RELEASE='1.0-rc4-r2';
const ROOT=new URL(self.registration.scope);
const PREFIX='hibi-shell:'+ROOT.pathname+':';
const CACHE=PREFIX+RELEASE;
const urls=['index.html','rc3.js','manifest.webmanifest','icon.png','icon512.png'].map(p=>new URL(p,ROOT).href);
const INDEX=urls[0];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
})()));
// Do not skip waiting: an open editor must not be interrupted by a new release.
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||u.origin!==ROOT.origin||!u.pathname.startsWith(ROOT.pathname))return;
 const navigation=req.mode==='navigate'&&(u.pathname===ROOT.pathname||u.pathname===new URL(INDEX).pathname);
 if(!navigation&&!urls.includes(u.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(navigation?INDEX:req))||fetch(req);})());
});

const V='te-v4',F=['./','index.html','data.bin','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 e.respondWith(fetch(r.url,{cache:'no-cache'}).then(async s=>{if(s.ok)await(await caches.open(V)).put(r,s.clone());return s})
 .catch(async()=>(await(await caches.open(V)).match(r,{ignoreSearch:true}))||Response.error()))});

// Офлайн: оболочка приложения и озвучка кэшируются; код обновляется из сети, если она есть.
const C='cl-v2';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
 const audio=r.url.includes('/audio/');
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  if(audio&&hit)return hit;
  try{const n=await fetch(r,{cache:'no-store'});if(n.ok)c.put(r,n.clone());return n;}catch(err){if(hit)return hit;throw err;}}));});

const name='cloud-listening-01-v1';
const page=new URL('cloud-listening.html',self.location).href;
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.searchParams.has('download'))return;
 url.search='';url.hash='';
 if(url.href!==page)return;
 event.respondWith((async()=>{
   const cached=await caches.match(page,{cacheName:name}).catch(()=>null);
   return cached||fetch(event.request);
 })());
});

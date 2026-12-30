const root=self.registration.scope
const key='quietgrain-encrypted-v1'
const assets=['','manifest.webmanifest','icon-192.png','icon-512.png','maskable-512.png'].map(s=>new URL(s,root).href)
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(assets)
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!assets.includes(req.url))return
 event.respondWith((async()=>{
   const cache=await caches.open(key)
   try{
     const res=await fetch(req,{cache:'no-cache'})
     if(res.ok&&!res.redirected)await cache.put(req.url,res.clone()).catch(()=>{})
     return res
   }catch(err){return await cache.match(req.url)||Response.error()}
 })())
})

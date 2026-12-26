
const prefix='canto-e-fe:'+self.registration.scope+':'
const cacheName=prefix+'849bb763cb610d'
const files=["./colinas.webp","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./licenses.txt","./livro.svg","./manifest.webmanifest","./partitura.png","./assets/index-3bKPofbF.css","./assets/index-EHaziXpw.js"]
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  await cache.addAll(files.map(path=>new Request(path,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  const names=await caches.keys()
  await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==cacheName).map(n=>caches.delete(n)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)) return
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    return await cache.match(req.mode==='navigate'?'./index.html':req,{ignoreSearch:true})||fetch(req)
  })())
})

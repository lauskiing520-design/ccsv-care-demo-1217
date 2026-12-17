'use strict';
// Cache only fixed application files. No runtime writes, image data or OCR results.
const prefix='ccsv-1217-hkid-', version=prefix+'v11'
const files=['./','app.js','ocr.js','ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-lstm.wasm.js','ocr/chi_tra.bin','ocr/eng.bin']
const href=p=>new URL(p,self.registration.scope).href
const known=new Set(files.map(href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await cache.addAll(files.map(p=>new Request(href(p),{cache:'reload',credentials:'omit',redirect:'error'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const n of await caches.keys())if(n.startsWith(prefix)&&n!==version)await caches.delete(n)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 if(url.origin!==location.origin)return
 let key=url.href
 if(e.request.mode==='navigate'&&[href('./'),href('index.html')].includes(url.origin+url.pathname))key=href('./')
 if(!known.has(key))return
 e.respondWith((async()=>{const cache=await caches.open(version);return await cache.match(key)||fetch(key,{credentials:'omit'})})())
})
self.addEventListener('message',e=>{
 if(e.data!=='check' || !e.ports[0])return
 e.waitUntil((async()=>{
 const cache=await caches.open(version)
 const saved=new Set((await cache.keys()).map(r=>r.url))
 e.ports[0].postMessage(files.every(p=>saved.has(href(p))))
 })())
})

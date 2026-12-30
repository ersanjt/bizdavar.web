"use strict";
// Served as sw.js on bizdavar.com: removes the offline copy saved before the games moved to play.bizdavar.com.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith("spy-bizdavar:"))await caches.delete(key);
 await self.registration.unregister();
})()));

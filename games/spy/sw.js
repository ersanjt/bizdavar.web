"use strict";
const scope=new URL(self.registration.scope);
const prefix="spy-bizdavar:"+scope.pathname+":",cacheName=prefix+"v6";
const htmlPaths=["","fa.html","tr.html","ru.html"];
const core=["style.css?v=6","words.js?v=6","game.js?v=6","pwa.js?v=6","icon-180.png","icon-192.png","icon-512.png","manifest-en.json","manifest-fa.json","manifest-tr.json","manifest-ru.json"];
const url=(path)=>new URL(path,scope).href;
function htmlKey(path){if(path===""||path==="index.html"||path==="index")return "";const m=path.match(/^(fa|tr|ru)(?:\.html)?\/?$/);return m?m[1]+".html":null}
self.addEventListener("install",e=>{e.waitUntil((async()=>{const cache=await caches.open(cacheName);await cache.addAll([...htmlPaths,...core].map(p=>new Request(url(p),{cache:"reload"})));await self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;const path=u.pathname.slice(scope.pathname.length),page=htmlKey(path);
 if(e.request.mode==="navigate"&&page!==null){e.respondWith((async()=>{const cache=await caches.open(cacheName);try{const response=await fetch(e.request);if(response.ok&&(response.headers.get("content-type")||"").includes("text/html")){await cache.put(url(page),response.clone());return response}if(response.status<500)return response}catch{}return await cache.match(url(page))||Response.error()})());return}
 const asset=path+u.search;if(core.includes(asset)){e.respondWith((async()=>{const cache=await caches.open(cacheName);return await cache.match(url(asset))||fetch(e.request)})())}
});

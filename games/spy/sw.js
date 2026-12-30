"use strict";
const scope=new URL(self.registration.scope);
const prefix="spy-bizdavar:"+scope.pathname+":",cacheName=prefix+"v26";
const htmlPaths=["","fa","tr","ru"];
const core=["characters.css?v=26","characters.js?v=26","characters/avatars-v26.webp","characters/reactions.webp","style.css?v=21","words.js?v=21","metrics.js?v=21","experience.js?v=21","account.js?v=25","game.js?v=25","pwa.js?v=25","social.css?v=25","social.js?v=25","universe.css?v=22","universe-v22.webp","online.js?v=25","poster-en-v21.webp","poster-fa-v21.webp","poster-tr-v21.webp","poster-ru-v21.webp","locale.js?v=21","icon-180-v18.png","icon-192-v18.png","icon-512-v18.png","manifest-en.json?v=21","manifest-fa.json?v=21","manifest-tr.json?v=21","manifest-ru.json?v=21","fonts/Vazirmatn-Regular.woff2","fonts/Vazirmatn-Bold.woff2","fonts/Estedad-ExtraBold.woff2","fonts/Inter-Regular.woff2","fonts/Inter-Bold.woff2","fonts/Manrope.ttf"];
const url=(path)=>new URL(path,scope).href;
function cleanHeaders(response){const h=new Headers(response.headers);for(const k of ["content-encoding","content-length","transfer-encoding"])h.delete(k);return h}
function htmlKey(path){if(path===""||path==="index.html"||path==="index")return "";const m=path.match(/^(fa|tr|ru)(?:\.html)?\/?$/);return m?m[1]:null}
self.addEventListener("install",e=>{e.waitUntil((async()=>{const cache=await caches.open(cacheName);for(const path of [...htmlPaths,...core]){const response=await fetch(new Request(url(path),{cache:"reload"}));if(!response.ok)throw new Error("Precache failed");await cache.put(url(path),new Response(await response.blob(),{status:response.status,statusText:response.statusText,headers:cleanHeaders(response)}));};await self.skipWaiting()})())});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==cacheName)await caches.delete(key);await self.clients.claim()})())});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;const u=new URL(e.request.url);if(u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;const path=u.pathname.slice(scope.pathname.length),page=htmlKey(path);
 if(e.request.mode==="navigate"&&page!==null){e.respondWith((async()=>{const cache=await caches.open(cacheName);try{const response=await fetch(e.request);if(response.ok&&(response.headers.get("content-type")||"").includes("text/html")){const clone=response.clone();await cache.put(url(page),new Response(await clone.blob(),{status:clone.status,statusText:clone.statusText,headers:cleanHeaders(clone)}));return response}if(response.status<500)return response}catch{}return await cache.match(url(page))||Response.error()})());return}
 const asset=path+u.search;if(core.includes(asset)){e.respondWith((async()=>{const cache=await caches.open(cacheName);return await cache.match(url(asset))||fetch(e.request)})())}
});


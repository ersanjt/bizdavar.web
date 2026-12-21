(()=>{"use strict";
const allowed=["en","fa","tr","ru"],key="bizdavar:play-language",lang=document.documentElement.lang;
const path=location.pathname,spy=/^\/games\/spy\/?$/.test(path),hub=/^\/games\/play\/?$/.test(path);
const match=path.match(/^\/games\/play\/(mafia|mime|quiz|truth)\/?$/);
const root=spy?"/games/spy/":hub?"/games/play/":match?"/games/play/"+match[1]+"/":null;
const read=()=>{try{return localStorage.getItem(key)}catch{return null}},write=l=>{try{localStorage.setItem(key,l)}catch{}};
const explicit=new URLSearchParams(location.search).get("lang");
document.addEventListener("click",e=>{const a=e.target.closest?.("a[hreflang]");if(a&&allowed.includes(a.hreflang))write(a.hreflang)},true);
if(!root){if(allowed.includes(lang))write(lang);return}
if(allowed.includes(explicit)){write(explicit);if(explicit==="en")return}
if(/bot|crawl|spider|slurp|preview|facebookexternalhit/i.test(navigator.userAgent))return;
const preferred=allowed.includes(explicit)?explicit:read();
function apply(l){if(!allowed.includes(l))l="en";write(l);if(l==="en")return;const target=root+l+(spy?"":"/");const q=new URLSearchParams(location.search);q.delete("lang");location.replace(target+(q.size?"?"+q.toString():"")+location.hash)}
if(allowed.includes(preferred)){apply(preferred);return}
const fallback=()=>{const l=(navigator.languages||[navigator.language]).map(x=>String(x).slice(0,2)).find(x=>allowed.includes(x));apply(l||"en")};
const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),850);
fetch("/games/spy/locale.php",{cache:"no-store",signal:controller.signal}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(r=>apply(r.language)).catch(fallback).finally(()=>clearTimeout(timer));
})();

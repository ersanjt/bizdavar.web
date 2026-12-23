(()=>{"use strict";
const base=new URL(".",document.currentScript.src),language=document.documentElement.lang;
window.razTrack=(event,extra={})=>{try{if(navigator.globalPrivacyControl||navigator.doNotTrack==="1"||!navigator.onLine)return;const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");fetch(new URL("metrics.php",base),{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({id,event,language,...extra}),keepalive:true,credentials:"omit"}).catch(()=>{})}catch{}};
window.razTrack("view");
})();
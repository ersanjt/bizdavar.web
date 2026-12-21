(()=>{"use strict";
const base=new URL(".",document.currentScript.src),S=JSON.parse(document.getElementById("strings").textContent);
const button=document.getElementById("install"),dialog=document.getElementById("install-dialog"),status=document.getElementById("offline-status");
let deferred=null,ready=false;
const installed=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function update(){button.hidden=installed();status.hidden=!(ready||!navigator.onLine||installed());status.textContent=!navigator.onLine?S.offline:ready?S.offlineReady:S.installed}
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;update()});
window.addEventListener("appinstalled",()=>{deferred=null;update()});
window.addEventListener("online",update);window.addEventListener("offline",update);
button.addEventListener("click",async()=>{if(deferred){const p=deferred;deferred=null;try{await p.prompt();await p.userChoice;update();return}catch{}}if(dialog.showModal)dialog.showModal();else alert(S.installHelp)});
document.getElementById("install-close").onclick=()=>dialog.close();
if("serviceWorker" in navigator){navigator.serviceWorker.register(new URL("sw.js?v=22",base),{scope:base.pathname,updateViaCache:"none"}).then(()=>navigator.serviceWorker.ready).then(async reg=>{if(reg.active){ready=true;update()}}).catch(()=>{})}
update();
})();


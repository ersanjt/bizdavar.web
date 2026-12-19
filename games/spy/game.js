(()=>{"use strict";
const S=JSON.parse(document.getElementById("strings").textContent),lang=document.documentElement.lang;
const el=id=>document.getElementById(id), stage=el("stage"),next=el("next"),secondary=el("secondary"),progress=el("progress"),info=el("info"),form=el("settings"),playersInput=el("players"),spiesInput=el("spies"),minutesInput=el("minutes");
const home=stage.innerHTML;const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}},valid=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
let cfg=read("spy-six:settings",{players:6,spies:2,minutes:5});if(!valid(cfg.players,3,30)||!valid(cfg.spies,1,cfg.players-1)||!valid(cfg.minutes,1,30))cfg={players:6,spies:2,minutes:5};
let used=read("spy-six:used-words-v3",[]);used=Array.isArray(used)?[...new Set(used.filter(n=>valid(n,0,WORDS.length-1)))]:[];
let prev=read("spy-six:prev-config",null),state="home",p=0,spies=[],word=null,deadline=0,timer=null;
const rand=n=>{if(n<1)throw Error("No options");const a=new Uint32Array(1),limit=Math.floor(4294967296/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n};
const draw=(arr,n)=>{let a=arr.slice(),out=[];while(out.length<n)out.push(a.splice(rand(a.length),1)[0]);return out};
function chooseSpies(){const all=Array.from({length:cfg.players},(_,i)=>i);const old=prev&&prev.players===cfg.players&&Array.isArray(prev.spies)?prev.spies.filter(i=>valid(i,0,cfg.players-1)):[];const fresh=all.filter(i=>!old.includes(i));const take=Math.min(cfg.spies,fresh.length);let pair=draw(fresh,take);if(pair.length<cfg.spies)pair=pair.concat(draw(all.filter(i=>!pair.includes(i)),cfg.spies-pair.length));prev={players:cfg.players,spies:pair};save("spy-six:prev-config",prev);return pair.sort((a,b)=>a-b)}
function chooseWord(){let last=used.at(-1);if(used.length===WORDS.length)used=[];const pool=WORDS.map((_,i)=>i).filter(i=>!used.includes(i)&&i!==last);let i=pool[rand(pool.length)];used.push(i);save("spy-six:used-words-v3",used);return WORDS[i]}
const num=n=>n.toLocaleString(lang==="fa"?"fa-IR":lang), mark=(c,spy=false)=>'<div aria-hidden="true" class="mark'+(spy?' spy':'')+'">'+c+'</div>', h=t=>'<h1>'+t+'</h1>', para=t=>'<p>'+t+'</p>';
function translations(){return '<div class="word" dir="auto">'+word[lang]+'</div><div class="translations">'+["en","fa","tr","ru"].map(k=>'<div lang="'+k+'" dir="'+(k==='fa'?'rtl':'ltr')+'"><small>'+({en:"English",fa:"فارسی",tr:"Türkçe",ru:"Русский"}[k])+'</small><strong>'+word[k]+'</strong></div>').join("")+'</div>'}
function controls(){const f=el("settings"),pi=el("players"),si=el("spies"),mi=el("minutes");pi.value=cfg.players;si.value=cfg.spies;mi.value=cfg.minutes;si.max=cfg.players-1;pi.oninput=()=>{let n=Number(pi.value);if(valid(n,3,30)){si.max=n-1;if(Number(si.value)>=n)si.value=n-1}};f.onsubmit=e=>{e.preventDefault();const a=Number(pi.value),b=Number(si.value),c=Number(mi.value);if(!valid(a,3,30)||!valid(b,1,a-1)||!valid(c,1,30)){f.reportValidity();return}cfg={players:a,spies:b,minutes:c};save("spy-six:settings",cfg);start()}}
function render(){progress.innerHTML=state==="home"?"":Array.from({length:cfg.players},(_,i)=>'<span class="'+(i<p||["ready","play","end"].includes(state)?"done":"")+'"></span>').join("");info.hidden=!["home","end"].includes(state);next.hidden=state==="home";secondary.hidden=state==="home";secondary.textContent=state==="end"?S.settings:S.restart;
if(state==="home"){stage.innerHTML=home;controls();return}
if(state==="pass"){stage.innerHTML=mark("●")+ '<div class="tag">'+num(p+1)+' / '+num(cfg.players)+'</div>'+h(S.passTitle.replace("{n}",num(p+1)))+para(S.passText);next.textContent=S.reveal}
if(state==="role"){stage.innerHTML=spies.includes(p)?mark("◉",true)+h(S.spyRole)+para(S.spyText):mark("◆")+'<div class="tag">'+S.secret+'</div>'+translations()+para(S.civilText);next.textContent=S.hide}
if(state==="ready"){stage.innerHTML=mark("◷")+h(S.ready)+para(S.readyText);next.textContent=S.timer}
if(state==="play"){stage.innerHTML='<div class="tag">'+S.time+'</div><div class="timer" id="clock"></div>'+h(S.discussion)+para(S.readyText);next.textContent=S.end;tick()}
if(state==="end"){stage.innerHTML=mark("◉",true)+h(S.result.replace("{n}",spies.map(i=>num(i+1)).join(", ")))+'<div class="tag">'+S.secret+'</div>'+translations();next.textContent=S.again}
}
function start(){clearInterval(timer);p=0;spies=chooseSpies();word=chooseWord();state="pass";render();el("game").scrollIntoView?.({block:"start"})}
function tick(){let n=Math.max(0,Math.ceil((deadline-Date.now())/1000));const clock=el("clock");if(clock)clock.textContent=String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");if(n===0)clearInterval(timer)}
next.onclick=()=>{switch(state){case"pass":state="role";break;case"role":p++;state=p<cfg.players?"pass":"ready";break;case"ready":state="play";deadline=Date.now()+cfg.minutes*60000;render();timer=setInterval(tick,250);return;case"play":clearInterval(timer);state="end";break;case"end":start();return}render()};
secondary.onclick=()=>{if(state==="end"||confirm(S.confirm)){clearInterval(timer);state="home";p=0;spies=[];word=null;render()}};
el("share").onclick=async()=>{const url=location.href.split("#")[0];try{if(navigator.share){await navigator.share({title:S.title,url});return}await navigator.clipboard.writeText(url);el("share").textContent=S.copied;setTimeout(()=>el("share").textContent=S.share,2000)}catch{}};
controls();
})();

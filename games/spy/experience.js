(()=>{"use strict";
const S=JSON.parse(document.getElementById("strings").textContent),lang=document.documentElement.lang;
const safe=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sigils={"sealed":"<path d=\"M18 12 32 4l14 8v40l-14 8-14-8Z M23 17l9-5 9 5v30l-9 5-9-5Z\"/><path d=\"m32 24 7 8-7 8-7-8Z\"/><path d=\"M32 29v6\"/>","spy":"<path d=\"m32 3 24 14-5 29-19 15-19-15-5-29Z\"/><path d=\"M15 27q17-17 34 0-17 15-34 0Z\"/><path d=\"m32 20 7 7-7 7-7-7Z M21 43l11 8 11-8\"/>","civilian":"<path d=\"m32 3 22 13v32L32 61 10 48V16Z M32 13l14 8v8l-14 9-14-9v-8Z M18 38l14 8 14-8m-14 0v13\"/><path d=\"m27 25 4 4 7-9\"/>","clock":"<path d=\"M32 4 51 15v34L32 60 13 49V15Z M23 16h18m-18 32h18M23 16v7l9 9 9-9v-7M23 48v-6l9-10 9 10v6\"/>","win":"<path d=\"m32 4 7 13 15 2-10 12 3 16-15-7-15 7 3-16-10-12 15-2Z M25 46l-4 13 11-6 11 6-4-13M26 27l5 5 9-10\"/>","neutral":"<path d=\"M32 5 54 18v28L32 59 10 46V18Z M20 32h24M32 20v24\"/>"};
window.razSigil=kind=>'<svg class="raz-sigil" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(sigils[kind]||sigils.sealed)+'</svg>';
const num=n=>Number(n).toLocaleString(lang==="fa"?"fa-IR":lang);
window.razRoomSummary=({roomName,players,capacity,spies,minutes,round,difficulty,category,phase,omitName})=>{
 const card=(label,value)=>'<div class="hud-cell"><small>'+safe(label)+'</small><strong dir="auto">'+safe(value)+'</strong></div>';
 return '<div class="room-hud">'+(!omitName?'<div class="hud-title"><span>'+safe(S.roomName)+'</span><strong dir="auto">'+safe(roomName||S.defaultLocal)+'</strong></div>':'')+'<div class="hud-status"><span class="phase-dot"></span>'+safe(S["phase_"+phase]||"")+' · '+safe(S.round)+' '+num(round)+'</div><div class="hud-grid">'+card(S.playerCount,num(players)+(capacity?"/"+num(capacity):""))+card(S.spies,num(spies))+card(S.minutes,num(minutes))+card(S.difficulty,S[difficulty])+card(S.category,S[category])+'</div></div>';
};
let promptIndex=Math.floor(Math.random()*S.prompts.length);
window.razPrompt=container=>{const wrap=document.createElement("div");wrap.className="prompt-card";const label=document.createElement("small");label.textContent=S.questionHint;const p=document.createElement("p");p.textContent=S.prompts[promptIndex];const b=document.createElement("button");b.type="button";b.className="prompt-next";b.textContent=S.nextPrompt;b.onclick=()=>{promptIndex=(promptIndex+1)%S.prompts.length;p.textContent=S.prompts[promptIndex];window.razAudio?.cue("tap")};wrap.append(label,p,b);container.append(wrap)};
const reduce=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
window.razCelebrate=card=>{if(!card||reduce()||card.querySelector(".confetti"))return;const wrap=document.createElement("div");wrap.className="confetti";wrap.setAttribute("aria-hidden","true");for(let i=0;i<16;i++)wrap.append(document.createElement("i"));card.append(wrap);setTimeout(()=>wrap.remove(),2000)};
// RĀZ original score — composed note-for-note for the game.
// All tones synthesized locally; no recordings, samples or network requests.
const key="raz:audio-v1",read=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return{}}};
const settings=read();let effects=settings.effects!==false,track=["midnight","bazaar","pulse"].includes(settings.track)?settings.track:"off";
const controls=document.getElementById("audio-controls");
const fx=document.createElement("button");fx.type="button";fx.className="audio-toggle";
const musicLabel=document.createElement("label");musicLabel.textContent=S.music;const selector=document.createElement("select");selector.setAttribute("aria-label",S.music);
for(const k of ["off","midnight","bazaar","pulse"]){const option=document.createElement("option");option.value=k;option.textContent=S["music_"+k];selector.append(option)}selector.value=track;musicLabel.append(selector);const play=document.createElement("button");play.type="button";play.className="audio-toggle music-play";controls.append(fx,musicLabel,play);
let ctx=null,bus=null,effect=null,timer=null,step=0,nextAt=0,unlocking=null,unlocked=false;
function save(){try{localStorage.setItem(key,JSON.stringify({effects,track}))}catch{}}
const audioText={en:["Play music","Pause music","Tap to resume"],fa:["پخش موسیقی","توقف موسیقی","برای ادامه لمس کنید"],tr:["Müziği çal","Müziği durdur","Devam etmek için dokun"],ru:["Включить музыку","Остановить музыку","Нажмите для продолжения"]}[lang];
function update(){fx.textContent=effects?S.soundOn:S.soundOff;fx.setAttribute("aria-pressed",String(effects));selector.value=track;play.textContent=track==="off"?audioText[0]:ctx?.state==="running"&&timer?audioText[1]:audioText[2];play.setAttribute("aria-pressed",String(track!=="off"&&!!timer));}
function ensure(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;try{ctx=new AC();effect=ctx.createGain();effect.gain.value=.18;effect.connect(ctx.destination)}catch{ctx=null;return false}}return true}
async function unlock(){if(!effects&&track==="off")return false;if(!ensure())return false;if(ctx.state==="running"){unlocked=true;return true}if(!unlocking){try{if(ctx.createBuffer&&ctx.createBufferSource){const source=ctx.createBufferSource();source.buffer=ctx.createBuffer(1,1,22050);source.connect(ctx.destination);source.start(0)}}catch{}unlocking=ctx.resume().then(()=>{unlocked=ctx.state==="running";return unlocked}).catch(()=>false).finally(()=>unlocking=null)}return unlocking}
function note(midi,at,len,gain,out,wave="sine",attack=.02,decay=.62){if(!ctx||!out||!Number.isFinite(at))return;const osc=ctx.createOscillator(),env=ctx.createGain();osc.type=wave;osc.frequency.value=440*2**((midi-69)/12);env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime(Math.max(.001,gain),at+Math.min(attack,len*.2));env.gain.exponentialRampToValueAtTime(Math.max(.0002,gain*decay),at+len*.38);env.gain.exponentialRampToValueAtTime(.0001,at+len);osc.connect(env);env.connect(out);osc.start(at);osc.stop(at+len+.025);osc.onended=()=>{osc.disconnect?.();env.disconnect?.()}}
function pluck(n,t,l,v,out){note(n,t,l,v,out,"triangle",.008,.21);note(n+12,t,l*.48,v*.17,out,"sine",.006,.19)}
function drum(n,t,v,out){note(n,t,.11,v,out,"sine",.006,.16);note(n+19,t,.052,v*.25,out,"triangle",.004,.1)}
// Eight bars each, with three independent voices and a contrasting second phrase.
// Beat grid: eighths in Midnight and Pulse; compound triplets in Bazaar.
const scores={
 midnight:{tick:60/76/2,bar:8,lead:[[62,0,69,65,0,64,65,0],[63,0,67,66,0,62,0,0],[60,0,67,65,0,63,62,0],[61,0,65,64,0,61,0,0],[74,0,72,69,0,65,69,0],[70,0,67,65,0,63,65,0],[69,0,67,64,0,65,61,0],[62,0,57,0,0,62,0,0]],bass:[38,39,36,37,38,43,45,38],chords:[[50,57,65],[51,58,67],[48,55,63],[49,56,64],[50,57,65],[55,62,70],[57,64,67],[50,57,62]],drums:[0,6],kind:"shadow"},
 bazaar:{tick:60/106/3,bar:12,lead:[[62,63,66,67,0,66,69,0,67,66,63,0],[62,0,66,69,70,69,67,0,66,63,62,0],[67,69,70,74,0,72,70,0,69,67,66,0],[63,0,66,67,69,0,67,66,63,0,62,0],[74,72,70,69,0,67,69,70,72,0,69,0],[67,0,66,63,66,0,69,67,66,63,62,0],[70,0,69,67,66,63,67,0,66,63,61,0],[62,0,0,69,66,63,62,0,0,62,0,0]],bass:[38,38,43,39,46,43,45,38],chords:[[50,57,66],[50,57,63],[55,62,70],[51,58,66],[58,65,69],[55,62,67],[57,64,67],[50,57,62]],drums:[0,3,7,9,11],kind:"caravan"},
 pulse:{tick:60/112/2,bar:8,lead:[[64,0,71,76,0,71,74,0],[62,69,0,74,0,69,67,0],[60,0,67,72,0,76,72,0],[59,66,0,71,0,74,71,0],[76,79,0,76,74,0,71,0],[74,0,78,74,72,0,69,0],[72,0,76,79,0,76,67,0],[71,0,74,0,66,0,64,0]],bass:[40,38,36,35,40,38,36,35],chords:[[52,59,67],[50,57,66],[48,55,64],[47,54,62],[52,59,67],[50,57,66],[48,55,64],[47,54,62]],drums:[0,2,4,6,7],kind:"signal"}
};
function stopMusic(){clearInterval(timer);timer=null;if(ctx&&bus){const old=bus;bus=null;old.gain.cancelScheduledValues(ctx.currentTime);old.gain.setTargetAtTime(.0001,ctx.currentTime,.045);setTimeout(()=>old.disconnect?.(),420)}update()}
function playStep(p,i,t,out){const b=Math.floor(i/p.bar)%p.lead.length,k=i%p.bar,n=p.lead[b][k],v=p.kind==="shadow"?.085:.097;
 if(n){if(p.kind==="caravan")pluck(n,t,p.tick*2.1,v,out);else if(p.kind==="signal"){note(n,t,p.tick*.85,v,out,"triangle",.012,.48);note(n+12,t,p.tick*.7,v*.14,out,"sine") }else{note(n,t,p.tick*2.3,v,out,"sine",.065,.65);note(n+12,t,p.tick*1.6,v*.12,out,"triangle",.045,.4)}}
 if(k===0||k===Math.floor(p.bar/2))note(p.bass[b]+(k===0?0:7),t,p.tick*(p.bar/2-.2),.1,out,p.kind==="signal"?"triangle":"sine",.035,.45);
 if(k===0)p.chords[b].forEach((m,j)=>note(m,t+j*.045,p.tick*(p.bar-.45),.031,out,"sine",.16,.72));
 if(p.drums.includes(k))drum(k===0?31:k%2?48:43,t,k===0?.11:.055,out);
 if(p.kind==="caravan"&&k%3===2)pluck(p.chords[b][k%p.chords[b].length]+12,t,p.tick*.9,.035,out);
}
function scheduler(){if(!ctx||ctx.state!=="running"||document.hidden||track==="off"||!bus){stopMusic();return}const p=scores[track];if(nextAt<ctx.currentTime)nextAt=ctx.currentTime+.05;while(nextAt<ctx.currentTime+.17){playStep(p,step%(p.bar*p.lead.length),nextAt,bus);step++;nextAt+=p.tick}}
function startMusic(){if(timer||!unlocked||!ctx||ctx.state!=="running"||track==="off"||document.hidden)return;bus=ctx.createGain();bus.gain.value=.0001;bus.connect(ctx.destination);bus.gain.setTargetAtTime(.42,ctx.currentTime,.08);step=0;nextAt=ctx.currentTime+.04;scheduler();timer=setInterval(scheduler,70);update()}
function gesture(){if(!effects&&track==="off")return;unlock().then(ok=>{if(ok)startMusic()})}
for(const e of ["pointerdown","touchend","click","keydown"])document.addEventListener(e,gesture,{passive:true});
fx.onclick=()=>{effects=!effects;save();update();if(effects)unlock().then(ok=>{if(ok)cue("tap")})};
selector.onchange=()=>{track=selector.value;stopMusic();save();update();if(track!=="off")unlock().then(ok=>{if(ok)startMusic()})};
play.onclick=()=>{if(track!=="off"&&timer&&ctx?.state==="running"){track="off";stopMusic();save();update();return}if(track==="off")track="midnight";save();update();unlock().then(ok=>{if(ok)startMusic();update()})};
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopMusic();else if(unlocked&&ctx?.state==="running")startMusic();else update()});
// A single recurring RĀZ four-note signature, transformed for each event.
const cues={start:[62,63,69],vote:[69,63],tap:[74],win:[62,66,69,74,81],lose:[69,66,63,50],neutral:[62,63,62]};
function cue(kind){if(!effects||!ctx||ctx.state!=="running"||document.hidden)return;const seq=cues[kind]||cues.tap;const at=ctx.currentTime+.025;seq.forEach((n,i)=>note(n,at+i*(kind==="lose"?.16:.105),kind==="win"?.46:kind==="lose"?.28:.18,.34,effect,kind==="lose"?"triangle":"sine",.012,.48))}
window.razAudio={cue,result:kind=>cue(kind)};update();
})();
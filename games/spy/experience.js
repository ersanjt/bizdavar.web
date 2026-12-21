(()=>{"use strict";
const S=JSON.parse(document.getElementById("strings").textContent),lang=document.documentElement.lang;
const safe=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const num=n=>Number(n).toLocaleString(lang==="fa"?"fa-IR":lang);
window.razRoomSummary=({roomName,players,capacity,spies,minutes,round,difficulty,category,phase,omitName})=>{
 const card=(label,value)=>'<div class="hud-cell"><small>'+safe(label)+'</small><strong dir="auto">'+safe(value)+'</strong></div>';
 return '<div class="room-hud">'+(!omitName?'<div class="hud-title"><span>'+safe(S.roomName)+'</span><strong dir="auto">'+safe(roomName||S.defaultLocal)+'</strong></div>':'')+'<div class="hud-status"><span class="phase-dot"></span>'+safe(S["phase_"+phase]||"")+' · '+safe(S.round)+' '+num(round)+'</div><div class="hud-grid">'+card(S.playerCount,num(players)+(capacity?"/"+num(capacity):""))+card(S.spies,num(spies))+card(S.minutes,num(minutes))+card(S.difficulty,S[difficulty])+card(S.category,S[category])+'</div></div>';
};
let promptIndex=Math.floor(Math.random()*S.prompts.length);
window.razPrompt=container=>{const wrap=document.createElement("div");wrap.className="prompt-card";const label=document.createElement("small");label.textContent=S.questionHint;const p=document.createElement("p");p.textContent=S.prompts[promptIndex];const b=document.createElement("button");b.type="button";b.className="prompt-next";b.textContent=S.nextPrompt;b.onclick=()=>{promptIndex=(promptIndex+1)%S.prompts.length;p.textContent=S.prompts[promptIndex];window.razAudio?.cue("tap")};wrap.append(label,p,b);container.append(wrap)};
const reduce=()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
window.razCelebrate=card=>{if(!card||reduce()||card.querySelector(".confetti"))return;const wrap=document.createElement("div");wrap.className="confetti";wrap.setAttribute("aria-hidden","true");for(let i=0;i<16;i++)wrap.append(document.createElement("i"));card.append(wrap);setTimeout(()=>wrap.remove(),2000)};
const key="raz:audio-v1",read=()=>{try{return JSON.parse(localStorage.getItem(key))||{}}catch{return{}}};
const settings=read();let effects=settings.effects!==false,track=["midnight","bazaar","pulse"].includes(settings.track)?settings.track:"off";
const controls=document.getElementById("audio-controls");
const fx=document.createElement("button");fx.type="button";fx.className="audio-toggle";
const musicLabel=document.createElement("label");musicLabel.textContent=S.music;const selector=document.createElement("select");selector.setAttribute("aria-label",S.music);
for(const k of ["off","midnight","bazaar","pulse"]){const option=document.createElement("option");option.value=k;option.textContent=S["music_"+k];selector.append(option)}selector.value=track;musicLabel.append(selector);controls.append(fx,musicLabel);
let ctx=null,music=null,effect=null,timer=null,step=0,nextAt=0,unlocking=null,unlocked=false;
function save(){try{localStorage.setItem(key,JSON.stringify({effects,track}))}catch{}}
function update(){fx.textContent=effects?S.soundOn:S.soundOff;fx.setAttribute("aria-pressed",String(effects));selector.value=track}
function ensure(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;try{ctx=new AC();music=ctx.createGain();effect=ctx.createGain();music.gain.value=.13;effect.gain.value=.23;music.connect(ctx.destination);effect.connect(ctx.destination)}catch{return false}}return true}
async function unlock(){if(!effects&&track==="off")return false;if(!ensure())return false;if(ctx.state==="running"){unlocked=true;return true}if(!unlocking)unlocking=ctx.resume().then(()=>{unlocked=ctx.state==="running";return unlocked}).catch(()=>false).finally(()=>unlocking=null);return unlocking}
function note(midi,at,len,gain,bus,wave="sine"){if(!ctx||!bus||!Number.isFinite(at))return;const osc=ctx.createOscillator(),env=ctx.createGain();osc.type=wave;osc.frequency.value=440*2**((midi-69)/12);env.gain.setValueAtTime(.0001,at);env.gain.exponentialRampToValueAtTime(Math.max(.001,gain),at+.02);env.gain.exponentialRampToValueAtTime(.0001,at+len);osc.connect(env);env.connect(bus);osc.start(at);osc.stop(at+len+.03)}
const patterns={
 midnight:{beat:.43,notes:[57,64,67,64,60,67,69,67,55,62,65,62,57,64,67,64],bass:[45,48,43,45],wave:"sine"},
 bazaar:{beat:.32,notes:[62,63,66,67,69,67,66,63,62,66,67,70,69,67,63,62],bass:[50,50,55,50],wave:"triangle"},
 pulse:{beat:.26,notes:[60,67,72,67,62,69,74,69,64,71,76,71,67,74,79,74],bass:[48,50,52,55],wave:"triangle"}
};
function stopMusic(){clearInterval(timer);timer=null;if(ctx&&music){music.gain.cancelScheduledValues(ctx.currentTime);music.gain.setTargetAtTime(.0001,ctx.currentTime,.04)}}
function scheduler(){if(!ctx||ctx.state!=="running"||document.hidden||track==="off"){stopMusic();return}const p=patterns[track];if(nextAt<ctx.currentTime)nextAt=ctx.currentTime+.05;while(nextAt<ctx.currentTime+.16){const i=step%p.notes.length;note(p.notes[i],nextAt,p.beat*.8,.21,music,p.wave);if(i%4===0)note(p.bass[Math.floor(i/4)],nextAt,p.beat*3.4,.17,music,"sine");step++;nextAt+=p.beat;}}
function startMusic(){if(timer||!unlocked||!ctx||track==="off"||document.hidden)return;music.gain.cancelScheduledValues(ctx.currentTime);music.gain.setTargetAtTime(.13,ctx.currentTime,.06);step=0;nextAt=ctx.currentTime+.04;scheduler();timer=setInterval(scheduler,80)}
function gesture(){if(!effects&&track==="off")return;unlock().then(ok=>{if(ok)startMusic()})}
document.addEventListener("pointerdown",gesture,{passive:true});document.addEventListener("keydown",gesture,{passive:true});
fx.onclick=()=>{effects=!effects;save();update();if(effects)unlock().then(ok=>{if(ok)cue("tap")})};
selector.onchange=()=>{track=selector.value;stopMusic();save();if(track!=="off")unlock().then(ok=>{if(ok)startMusic()})};
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopMusic();else if(unlocked)startMusic()});
const cues={start:[60,67,72],vote:[65,62],tap:[72],win:[60,64,67,72,76],lose:[67,63,60,55],neutral:[60,65,60]};
function cue(kind){if(!effects||!ctx||ctx.state!=="running"||document.hidden)return;const seq=cues[kind]||cues.tap;const at=ctx.currentTime+.025;seq.forEach((n,i)=>note(n,at+i*.115,kind==="win"?.35:.19,.32,effect,kind==="lose"?"triangle":"sine"))}
window.razAudio={cue,result:kind=>cue(kind)};update();
})();
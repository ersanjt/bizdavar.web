/* Original procedural music: four arrangements, layered voicing, and independent cues. */
(()=>{"use strict";
const arrangements={
 mafia:{beat:.39,root:[45,43,41,40],lead:[57,0,60,59,57,0,52,0,55,0,58,57,55,0,52,0],chord:[0,3,7],wave:'triangle'},
 mime:{beat:.27,root:[48,53,55,50],lead:[60,64,67,0,69,67,64,0,62,65,69,0,71,69,65,0],chord:[0,4,7],wave:'triangle'},
 quiz:{beat:.31,root:[45,48,43,50],lead:[69,64,67,0,72,71,67,0,62,65,69,0,74,72,69,0],chord:[0,3,7],wave:'sine'},
 truth:{beat:.34,root:[48,50,53,55],lead:[67,64,65,0,69,67,64,0,65,69,72,0,71,69,67,0],chord:[0,4,7],wave:'triangle'}
};
function create(mode){let ctx,bus,timer,step=0,next=0,enabled=false,pending;const s=arrangements[mode];
function tone(m,t,len,vol,wave,out){if(!m||!out)return;const o=ctx.createOscillator(),g=ctx.createGain();o.type=wave;o.frequency.value=440*2**((m-69)/12);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len);o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.02);o.onended=()=>{o.disconnect();g.disconnect()}}
function schedule(){if(!enabled||document.hidden||ctx.state!=='running'){stop();return}if(next<ctx.currentTime)next=ctx.currentTime+.04;while(next<ctx.currentTime+.14){const k=step%16,bar=Math.floor(step/4)%4,root=s.root[bar];tone(s.lead[k],next,s.beat*.85,.06,s.wave,bus);if(s.lead[k])tone(s.lead[k]+12,next,s.beat*.45,.012,'sine',bus);if(k%2===0)tone(root-12,next,s.beat*1.8,.075,'sine',bus);if(k%4===0)for(const n of s.chord)tone(root+n,next,s.beat*3.8,.016,'sine',bus);if(k%2===1)tone(89,next,.035,.014,'triangle',bus);next+=s.beat;step++}}
function stop(){clearInterval(timer);timer=null;if(bus&&ctx){const old=bus;bus=null;old.gain.setTargetAtTime(.0001,ctx.currentTime,.04);setTimeout(()=>old.disconnect(),450)}}
async function resume(){if(!enabled||document.hidden||!s)return;try{if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;ctx=new AC()}if(ctx.state!=='running'){if(!pending){try{const source=ctx.createBufferSource();source.buffer=ctx.createBuffer(1,1,22050);source.connect(ctx.destination);source.start(0)}catch{}pending=ctx.resume().finally(()=>pending=null)}await pending}if(!enabled||document.hidden||ctx.state!=='running'||timer)return;bus=ctx.createGain();bus.gain.value=.0001;bus.connect(ctx.destination);bus.gain.setTargetAtTime(.52,ctx.currentTime,.08);next=ctx.currentTime+.025;schedule();timer=setInterval(schedule,65)}catch{}}
function cue(kind){if(!enabled||!ctx||ctx.state!=='running'||document.hidden)return;const motifs={mafia:[[69,65,62,45],[57,60,64,69,72]],mime:[[76,72,67],[60,67,72,76,79]],quiz:[[74,69,64,57],[64,67,71,74,83]],truth:[[72,69,65],[65,69,72,77,81]]};const m=motifs[mode]||motifs.quiz;const seq=kind==='lose'?m[0]:kind==='win'?m[1]:[72,76];const t=ctx.currentTime+.02;seq.forEach((n,i)=>tone(n,t+i*.105,.24,.048,'triangle',ctx.destination))}
function set(on){enabled=!!on;if(enabled)resume();else stop()}
return{set,resume,stop,cue}}
window.PlayStudio={create};
})();

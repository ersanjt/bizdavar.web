import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
const code=readFileSync("games/spy/experience.js","utf8"),html=readFileSync("games/spy/fa.html","utf8"),strings=html.match(/<script[^>]*id="strings"[^>]*>([\s\S]*?)<\/script>/)[1];
const listeners={}, storage={}, sounds=[];let tick=null,audio=null;
class Element {constructor(){this.children=[];this.attrs={};this.textContent="";this.value="";}append(...a){this.children.push(...a)}setAttribute(k,v){this.attrs[k]=v}querySelector(){return null}remove(){}}
const controls=new Element();
const param={value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){},setTargetAtTime(){}};
class Audio {constructor(){this.state="running";this.currentTime=0;this.destination={};audio=this}createGain(){return {gain:{...param},connect(){}}}createOscillator(){return {frequency:{value:0},connect(){},start(){sounds.push(this.frequency.value)},stop(){}}}resume(){return Promise.resolve()}}
const context={document:{documentElement:{lang:"fa"},getElementById:id=>id==="strings"?{textContent:strings}:controls,createElement:()=>new Element(),addEventListener:(e,f)=>listeners[e]=f,hidden:false},localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>storage[k]=v},setInterval:f=>{tick=f;return 1},clearInterval(){tick=null},setTimeout:()=>1,window:{AudioContext:Audio,matchMedia:()=>({matches:true})}};
vm.runInNewContext(code,context);
const api=context.window;assert.match(api.razRoomSummary({roomName:"<img src=x>",players:6,spies:2,minutes:5,round:1,difficulty:"hard",category:"food",phase:"play"}),/&lt;img src=x&gt;/);
assert.equal(controls.children.length,3);assert.equal(controls.children[0].attrs["aria-pressed"],"true");const prompt=new Element();api.razPrompt(prompt);const card=prompt.children[0];const old=card.children[1].textContent;card.children[2].onclick();assert.notEqual(card.children[1].textContent,old);
listeners.pointerdown();await Promise.resolve();api.razAudio.result("win");assert.equal(sounds.length,5);sounds.length=0;api.razAudio.result("lose");assert.equal(sounds.length,4);assert.ok(sounds[0]>sounds[3]);controls.children[0].onclick();sounds.length=0;api.razAudio.result("win");assert.equal(sounds.length,0);assert.equal(controls.children[0].attrs["aria-pressed"],"false");
console.log("PASS: room summary escaping, prompt cycling, distinct win/lose cues and mute");

// Each score plays many notes, is unique, stops on hide/off, and preserves separate mute.
const select=controls.children[1].children[0], sequences=[];
for(const track of ["midnight","bazaar","pulse"]){sounds.length=0;select.value=track;select.onchange();await Promise.resolve();await Promise.resolve();assert(tick);for(let i=0;i<200;i++){audio.currentTime+=.12;tick()}assert(sounds.length>80);sequences.push(sounds.slice());select.value="off";select.onchange();assert.equal(tick,null);}
assert.notDeepEqual(sequences[0],sequences[1]);assert.notDeepEqual(sequences[1],sequences[2]);
assert.notEqual(api.razSigil("spy"),api.razSigil("civilian"));assert.match(api.razSigil("win"),/aria-hidden="true"/);
select.value="bazaar";select.onchange();await Promise.resolve();await Promise.resolve();assert(tick);context.document.hidden=true;listeners.visibilitychange();assert.equal(tick,null);context.document.hidden=false;listeners.visibilitychange();assert(tick);select.value="off";select.onchange();assert.equal(tick,null);
console.log("PASS: three distinct layered original scores, track switching, background mute and role sigils");

const playButton=controls.children[2];playButton.onclick();await Promise.resolve();await Promise.resolve();assert(tick);assert.equal(playButton.attrs["aria-pressed"],"true");playButton.onclick();assert.equal(tick,null);assert.equal(playButton.attrs["aria-pressed"],"false");console.log("PASS: explicit music play/pause for touch devices");

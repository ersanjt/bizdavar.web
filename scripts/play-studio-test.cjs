require('./play-character-test.cjs');
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const src=fs.readFileSync(path.join(__dirname,'../games/play/studio.js'),'utf8');
(async()=>{
const signatures=[];
for(const mode of ['mafia','mime','quiz','truth']){
 let notes=[],ticks=new Map(),id=0;
 const audioParam=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){},setTargetAtTime(){}});
 class Audio {constructor(){this.currentTime=0;this.state='suspended';this.destination={}}createOscillator(){const o={frequency:{value:0},connect(){},disconnect(){},start(){notes.push(o.frequency.value)},stop(){}};return o}createGain(){return{gain:audioParam(),connect(){},disconnect(){}}}createBuffer(){return{}}createBufferSource(){return{connect(){},start(){}}}resume(){this.state='running';return Promise.resolve()}}
 const scope={window:{AudioContext:Audio},document:{hidden:false},setInterval:f=>{ticks.set(++id,f);return id},clearInterval:n=>ticks.delete(n),setTimeout:f=>f()};
 vm.runInNewContext(src,scope);const studio=scope.window.PlayStudio.create(mode);
 await studio.resume();assert.equal(notes.length,0,'No autoplay');
 studio.set(true);await new Promise(r=>setImmediate(r));assert(notes.length>=5,'layered sound');assert.equal(ticks.size,1);
 signatures.push(notes.slice(0,6).join(','));
 const before=notes.length;studio.cue('win');assert.equal(notes.length-before,5);
 scope.document.hidden=true;for(const f of ticks.values())f();assert.equal(ticks.size,0);
 studio.set(false);await studio.resume();assert.equal(ticks.size,0);
}
assert.equal(new Set(signatures).size,4);
console.log('PASS: four original layered scores, no autoplay, victory cue, pause when hidden, mute');
})().catch(e=>{console.error(e);process.exitCode=1});

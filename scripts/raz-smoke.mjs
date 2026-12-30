import assert from "node:assert/strict";
import {randomBytes} from "node:crypto";
const tok=()=>randomBytes(32).toString("hex");
const base=new URL(process.argv[2]||"https://play.bizdavar.com/spy/");
async function call(b,status=200){
 const r=await fetch(new URL("rooms.php",base),{method:"POST",headers:{"content-type":"application/json","origin":base.origin},body:JSON.stringify(b)});
 assert.equal(r.status,status);assert.match(r.headers.get("cache-control")||"",/no-store/);return r.json();
}
for(const path of ["","fa","tr","ru","sw.js","manifest-fa.json?v=21","icon-192-v18.png","icon-512-v18.png","online.js?v=21","experience.js?v=21","fonts/Manrope.ttf","fonts/Vazirmatn-Regular.woff2"]){const r=await fetch(new URL(path,base));assert.equal(r.status,200,path);}
const requestToken=tok();const create={action:"create",name:"RAZ Test Host",roomName:"راز / Friday Night",spies:2,requestToken};const host=await call(create);const retry=await call(create);assert.equal(retry.code,host.code);assert.equal(host.roomName,"راز / Friday Night");assert.equal(retry.roomName,host.roomName);assert.equal(retry.you,host.you);assert.match(host.code,/^[A-Z2-9]{8}$/);
const code=host.code;
const joins=["A","B","C","D","E"].map(name=>({action:"join",code,name:"RAZ Test "+name,requestToken:tok()}));const guests=await Promise.all(joins.map(callOne=>call(callOne)));const again=await call(joins[0]);assert.equal(again.you,guests[0].you);assert.equal(again.players.length,6);assert.equal(again.roomName,host.roomName);await call({...joins[0],name:"Different player"},409);await call({action:"join",code,name:"RAZ Test A",requestToken:tok()},409);
const players=[host,...guests];const as=(p,action,extra={},status=200)=>call({action,code,token:p.token,...extra},status);
await as(host,"state");await as(host,"config",{spies:999,minutes:5},400);await as(host,"config",{roomName:"x".repeat(49)},400);await as(guests[0],"config",{roomName:"Forbidden"},403);await as(host,"config",{roomName:"شب بازی",spies:2,minutes:5});assert.equal((await as(guests[0],"state")).roomName,"شب بازی");await as(guests[0],"start",{},403);await call({action:"state",code,token:"0".repeat(64)},401);
const used=new Set();
for(let i=0;i<5;i++){
 await as(host,"start");const views=await Promise.all(players.map(p=>as(p,"state")));const spies=views.filter(v=>v.role==="spy");assert.equal(spies.length,2);assert(spies.every(v=>v.word===null&&v.spyIds.length===0));const others=views.filter(v=>v.role==="civilian");assert(others.every(v=>v.word.en===others[0].word.en));assert(!used.has(others[0].word.en));used.add(others[0].word.en);await as(host,"open_vote");
 await as(host,"vote",{ids:[spies[0].you,spies[0].you]},400);await Promise.all(players.map(p=>as(p,"vote",{ids:spies.map(v=>v.you)})));const end=await as(host,"state");assert.equal(end.phase,"result");assert.equal(end.spyIds.length,2);assert.equal(end.result.winner,"civilians");assert.equal(end.roomName,"شب بازی");assert.equal(end.result.votes,6);assert.equal(end.result.players,6);for(const participant of players){const v=await as(participant,"state");assert.deepEqual(v.spyIds,end.spyIds);assert.equal(v.result.winner,"civilians")}await as(host,"next",{},409);await new Promise(r=>setTimeout(r,Math.max(0,end.nextAt-end.serverTime)+100));assert(end.players.filter(p=>end.spyIds.includes(p.id)).every(p=>p.votes===6));await as(host,"next");
}
await as(host,"start");await as(host,"reveal");const unresolved=await as(guests[0],"state");assert.equal(unresolved.result.winner,"undecided");assert.equal(unresolved.spyIds.length,2);
await new Promise(r=>setTimeout(r,Math.max(0,unresolved.nextAt-unresolved.serverTime)+100));await as(host,"next");await as(host,"config",{spies:1});await as(host,"start");const v=await Promise.all(players.map(p=>as(p,"state")));const spy=v.find(p=>p.role==="spy");const innocent=v.find(p=>p.role==="civilian");await as(host,"open_vote");await Promise.all(players.map(p=>as(p,"vote",{ids:[innocent.you]})));const loss=await as(guests[0],"state");assert.equal(loss.result.winner,"spies");assert.deepEqual(loss.spyIds,[spy.you]);
await new Promise(r=>setTimeout(r,Math.max(0,loss.nextAt-loss.serverTime)+100));await as(host,"next");for(const p of [...guests,host])await as(p,"leave");
if(base.hostname==="127.0.0.1"){
 const h=await call({action:"create",name:"Limiter host",spies:1});
 const g=await call({action:"join",code:h.code,name:"Limiter guest"});
 for(let i=0;i<60;i++)await call({action:"start",code:h.code,token:g.token},403);
 await call({action:"start",code:h.code,token:g.token},429);
 assert.equal((await call({action:"state",code:h.code,token:g.token})).phase,"lobby");
 await call({action:"config",code:h.code,token:h.token,spies:1});
 console.log("PASS: authenticated write cap, isolated token, read-only polling");
 const payload={id:randomBytes(16).toString("hex"),event:"started",language:"fa",players:6,difficulty:"hard",category:"food"};for(let i=0;i<2;i++){const r=await fetch(new URL("metrics.php",base),{method:"POST",headers:{"content-type":"application/json","origin":"https://play.bizdavar.com"},body:JSON.stringify(payload)});assert.equal(r.status,204)}}
console.log("PASS: pages, six clients, privacy, 5 rounds, words, concurrency, authorization, votes, reconnect and leave");

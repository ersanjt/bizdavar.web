import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
const base=new URL(process.argv[2]||'http://127.0.0.1:8079/'),origin='https://play.bizdavar.com',suffix=randomBytes(4).toString('hex'),password='Online_arena_qa_24!';
async function call(path,body,cookie='',expected=200,from=origin){const r=await fetch(new URL(path,base),{method:'POST',headers:{origin:from,'content-type':'application/json',...(cookie?{cookie}:{})},body:JSON.stringify(body)});const data=await r.json();assert.equal(r.status,expected,path+' '+body.action+' '+JSON.stringify(data));assert.match(r.headers.get('cache-control')||'',/no-store/);return {data,cookie:r.headers.get('set-cookie')?.split(';')[0]||''}}
const a=async(game,action,b={},c='',expected=200,from=origin)=>(await call('arena.php',{game,action,language:'en',...b},c,expected,from)).data;
await a('quiz','list',{},'',401);await a('quiz','list',{},'',403,'https://attacker.example');
const handles=Array.from({length:5},(_,i)=>'arena_'+suffix+i),cookies=[];
for(const handle of handles)cookies.push((await call('account.php',{action:'register',handle,password})).cookie);
let r=await a('quiz','create',{name:'Quiz QA',public:false},cookies[0]);let code=r.code;
assert.ok(!(await a('quiz','list',{},cookies[1])).rooms.some(x=>x.code===code));
await a('quiz','state',{code},cookies[4],404);
await a('quiz','join',{code},cookies[1]);await a('quiz','start',{code},cookies[1],409);
await a('quiz','visibility',{code,public:true},cookies[1],409);
await a('quiz','visibility',{code,public:true},cookies[0]);assert.ok((await a('quiz','list',{},cookies[1])).rooms.some(x=>x.code===code));
const soc=async(action,b,c,expected=200)=>(await call('social.php',{action,...b},c,expected)).data;
await soc('profile',{nickname:'Arena Friend',avatar:'quiz',discover:true},cookies[1]);
await soc('invite',{handle:handles[1],kind:'room',code},cookies[0]);const inv=(await soc('status',{},cookies[1])).invites[0];assert.equal((await soc('accept_invite',{id:inv.id},cookies[1])).game,'quiz');
r=await a('quiz','start',{code},cookies[0]);assert.equal(r.phase,'question');assert.ok(!('correct' in r));assert.ok(!JSON.stringify(r).includes('matchId'));
await a('quiz','join',{code},cookies[2],409);await a('quiz','move',{code,rev:r.rev,value:1,points:9999},cookies[0]);await a('quiz','move',{code,rev:r.rev,value:2},cookies[0],409);
r=await a('quiz','move',{code,rev:r.rev,value:2},cookies[1]);assert.equal(r.phase,'reveal');assert.equal(typeof r.correct,'number');
await a('quiz','move',{code,rev:r.rev-1,value:1},cookies[0],409);await a('quiz','leave',{code},cookies[0]);assert.equal((await a('quiz','state',{code},cookies[1])).winner,'draw');await a('quiz','rematch',{code},cookies[1],409);const rematch=await a('quiz','rematch',{code},cookies[0]);assert.equal(rematch.phase,'lobby');assert.equal(rematch.players.length,2);await a('quiz','leave',{code},cookies[0]);
for(const [game,n] of [['mafia',5],['mime',4],['truth',2]]){
 r=await a(game,'create',{name:'Arena QA',public:false},cookies[0]);code=r.code;
 await a(game,'start',{code},cookies[0],409);
 for(let i=1;i<n;i++)await a(game,'join',{code},cookies[i]);
 r=await a(game,'start',{code},cookies[0]);let views=await Promise.all(cookies.slice(0,n).map(c=>a(game,'state',{code},c)));
 if(game==='mafia'){assert.equal(views.filter(v=>v.role==='mafia').length,1);assert.ok(views.every(v=>v.players.every(p=>!('role' in p))));const i=views.findIndex(v=>v.role==='citizen');await a(game,'move',{code,rev:r.rev,value:'skip'},cookies[i],409);}
 if(game==='mime'){assert.equal(views.filter(v=>'prompt' in v).length,1);const i=views.findIndex(v=>v.you===v.actor);await a(game,'move',{code,rev:r.rev,value:'skip'},cookies[i]);}
 if(game==='truth'){const i=views.findIndex(v=>v.you===v.actor),other=1-i;await a(game,'move',{code,rev:r.rev,value:'truth'},cookies[other],409);const t=await a(game,'move',{code,rev:r.rev,value:'truth'},cookies[i]);assert.ok(t.prompt);await a(game,'move',{code,rev:t.rev,value:'skip'},cookies[i]);}
 await a(game,'leave',{code},cookies[0]);
}
assert.equal(Number((await soc('status',{},cookies[0])).stats.points),0);
console.log('PASS: all four online game APIs, authorization, private listing, invites, stale/duplicate moves, secret views, leave and no client points');

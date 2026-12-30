import assert from 'node:assert/strict';
import {randomBytes} from 'node:crypto';
const base=new URL(process.argv[2]||'http://127.0.0.1:8079/'),origin='https://play.bizdavar.com',suffix=randomBytes(4).toString('hex'),password='Social_test_password_23!';
async function call(path,body,cookie='',expected=200,from=origin){
 const r=await fetch(new URL(path,base),{method:'POST',headers:{'content-type':'application/json',origin:from,...(cookie?{cookie}:{})},body:JSON.stringify(body)});
 const data=await r.json();assert.equal(r.status,expected,path+' '+body.action+' '+JSON.stringify(data));assert.match(r.headers.get('cache-control')||'',/no-store/);return{data,cookie:r.headers.get('set-cookie')?.split(';')[0]||''}
}
const soc=(action,b={},c='',status=200,from=origin)=>call('social.php',{action,...b},c,status,from);
await soc('status',{},'',401);await soc('status',{},'',403,'https://not.bizdavar.com');
const handles=['a','b','c'].map(x=>'social_'+suffix+x),cookies=[];
for(const handle of handles)cookies.push((await call('account.php',{action:'register',handle,password})).cookie);
const [alice,bob,carol]=cookies,[ha,hb,hc]=handles;
for(const cookie of cookies){const s=(await soc('status',{},cookie)).data;assert.equal(s.self.discover,false);assert.equal(s.self.online,false);assert.deepEqual(s.online,[])}
await soc('profile',{nickname:'آزمایش رَاز',avatar:'spy',discover:true},alice);
await soc('profile',{nickname:'<script>',avatar:'bizi',discover:true},bob,400);
await soc('profile',{nickname:'Игрок Б',avatar:'mafia',discover:true,public_rank:true,points:99999},bob);
let s=(await soc('status',{},alice)).data;assert.equal(s.self.nickname,'آزمایش رَاز');assert.ok(s.online.some(x=>x.handle===hb));assert.ok(!s.online.some(x=>x.handle===hc));
assert.ok(!JSON.stringify(s).includes('password'));
const bProfile=(await soc('status',{},bob)).data;assert.equal(bProfile.self.public_rank,true);assert.equal(Number(bProfile.stats.points),0);
await soc('friend',{handle:hc},alice,404);
await soc('friend',{handle:hb},alice);await soc('accept_friend',{handle:ha},carol,404);
s=(await soc('status',{},bob)).data;assert.ok(s.requests.some(x=>x.handle===ha&&x.incoming));
await soc('accept_friend',{handle:ha},bob);assert.ok((await soc('status',{},alice)).data.friends.some(x=>x.handle===hb));
const room=(await call('rooms.php',{action:'create',name:'Host QA',roomName:'Social QA',spies:1,requestToken:randomBytes(32).toString('hex')},alice)).data.code;
await soc('room_open',{code:room},bob,409);await soc('room_open',{code:room},alice);
assert.ok((await soc('status',{},bob)).data.rooms.some(x=>x.code===room));
await soc('invite',{handle:hb,kind:'room',code:room},alice);
let inv=(await soc('status',{},bob)).data.invites[0];assert.equal(inv.kind,'room');
await soc('accept_invite',{id:inv.id},carol,404);
assert.equal((await soc('accept_invite',{id:inv.id},bob)).data.room,room);
await soc('accept_invite',{id:inv.id},bob,404);
await soc('party_create',{name:'Jade Team'},alice);
await soc('invite',{handle:hb,kind:'party'},alice);
inv=(await soc('status',{},bob)).data.invites[0];await soc('accept_invite',{id:inv.id},bob);
assert.equal((await soc('status',{},bob)).data.party.members.length,2);
await soc('party_leave',{},bob);assert.equal((await soc('status',{},bob)).data.party,null);
await soc('block',{handle:ha},bob);s=(await soc('status',{},alice)).data;assert.ok(!s.friends.some(x=>x.handle===hb));assert.ok(!s.online.some(x=>x.handle===hb));await soc('invite',{kind:'room',code:room,handle:hb},alice,404);
await soc('unblock',{handle:ha},bob);
await soc('profile',{nickname:'Private',avatar:'bizi',discover:false},alice);assert.ok(!(await soc('status',{},bob)).data.rooms.some(x=>x.code===room));
await call('account.php',{action:'delete',password},alice);await soc('status',{},alice,401);
console.log('PASS: private by default, multilingual nickname, discovery, friendship, room listing, invitation identity, group roster, blocking, account deletion');

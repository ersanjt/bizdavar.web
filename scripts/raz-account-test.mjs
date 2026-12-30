import assert from "node:assert/strict";
import {randomBytes} from "node:crypto";
const base=new URL(process.argv[2]||"http://127.0.0.1:8079/");
const origin="https://play.bizdavar.com",token=()=>randomBytes(32).toString("hex");
const password="RAZ_test_password_19!",suffix=randomBytes(3).toString("hex");
async function call(path,body,cookie="",status=200,from=origin){
 const r=await fetch(new URL(path,base),{method:"POST",headers:{"content-type":"application/json",origin:from,...(cookie?{cookie}:{})},body:JSON.stringify(body)});
 assert.equal(r.status,status,path+" "+body.action);assert.match(r.headers.get("cache-control")||"",/no-store/);return {data:await r.json(),cookie:r.headers.get("set-cookie")?.split(";")[0]||"",headers:r.headers};
}
const a=(body,cookie="",status=200,from=origin)=>call("account.php",body,cookie,status,from);
const room=(body,cookie="",status=200)=>call("rooms.php",body,cookie,status);
const initial=await a({action:"me"});assert.equal(initial.data.user,null);assert.equal(initial.data.google_enabled,false);
const geo=await fetch(new URL('locale.php',base),{headers:{'CF-IPCountry':'TR'}});assert.equal((await geo.json()).language,'tr');assert.match(geo.headers.get('cache-control'),/no-store/);
const disabled=await fetch(new URL('google-login.php',base),{method:'POST',headers:{origin,'content-type':'application/x-www-form-urlencoded'},body:'locale=fa&mode=login',redirect:'manual'});assert.equal(disabled.status,303);assert.match(disabled.headers.get('location'),/google=error/);await a({action:"me"},"",403,"https://other.invalid");
const users=[];
for(let i=0;i<3;i++){const handle="qa_"+suffix+i;const u=await a({action:"register",handle,password});assert.match(u.headers.get("set-cookie"),/httponly/i);assert.match(u.headers.get("set-cookie"),/secure/i);assert.match(u.headers.get("set-cookie"),/samesite=strict/i);assert.match(u.data.recovery,/^[a-f0-9]{48}$/);users.push({...u,handle})}
await a({action:"register",handle:users[0].handle,password},"",409);
await a({action:"login",handle:users[0].handle,password:"Wrong_test_password!"},"",401);
const host=await room({action:"create",name:"QA host",requestToken:token(),spies:1},users[0].cookie),code=host.data.code;
await room({action:"join",code,name:"same account",requestToken:token()},users[0].cookie,409);
const players=[host.data];for(let i=1;i<3;i++)players.push((await room({action:"join",code,name:"QA "+i,requestToken:token()},users[i].cookie)).data);
const as=(p,action,extra={})=>room({action,code,token:p.token,...extra});
await as(players[0],"start");
const views=await Promise.all(players.map(p=>as(p,"state")));const spy=views.find(x=>x.data.role==="spy").data.you;
await as(players[0],"open_vote");await Promise.all(players.map(p=>as(p,"vote",{ids:[spy]})));
for(const u of users){const me=(await a({action:"me"},u.cookie)).data;assert.equal(me.stats.rounds,1);assert.equal(me.history.length,1);assert.ok([2,10].includes(me.stats.points));assert.equal(me.history[0].winner,"civilians");}
assert.equal((await a({action:"leaderboard"})).data.leaders.length,0);
await a({action:"rank",public:true},users[0].cookie);assert.equal((await a({action:"leaderboard"})).data.leaders[0].handle,users[0].handle);
const logged=await a({action:"login",handle:users[1].handle,password});await a({action:"logout"},logged.cookie);assert.equal((await a({action:"me"},logged.cookie)).data.user,null);
const restored=await a({action:"recover",handle:users[1].handle,password:"RAZ_recovered_password!",recovery:users[1].data.recovery});assert.equal((await a({action:"me"},users[1].cookie)).data.user,null);assert.equal((await a({action:"me"},restored.cookie)).data.stats.rounds,1);
await a({action:"delete",password:"RAZ_recovered_password!"},restored.cookie);assert.equal((await a({action:"me"},restored.cookie)).data.user,null);
console.log("PASS: optional accounts, session flags, origin, duplicate account, verified scores, private profile, opt-in ranks, recovery, account deletion");

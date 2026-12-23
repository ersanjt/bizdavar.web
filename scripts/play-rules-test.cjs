const assert=require('node:assert/strict');
require('../games/play/engine.js');require('../games/play/data.js');
const R=globalThis.PlayRules,D=globalThis.PlayData;
for(let n=5;n<=16;n++)for(let m=1;m<Math.ceil(n/2);m++){
 const roles=R.mafiaRoles(n,m);assert.equal(roles.length,n);assert.equal(roles.filter(x=>x==='mafia').length,m);assert.equal(roles.filter(x=>x==='doctor').length,1);assert.equal(roles.filter(x=>x==='detective').length,1)
}
let seen=new Set();for(let i=0;i<100;i++)seen.add(R.mafiaRoles(6,1).indexOf('mafia'));assert.equal(seen.size,6);
assert.throws(()=>R.mafiaRoles(6,3));assert.equal(R.plurality([1,2,null]),null);assert.equal(R.plurality([1,2,2]),2);
const players=[{id:0,role:'mafia',alive:true},{id:1,role:'doctor',alive:true},{id:2,role:'citizen',alive:true}];
assert.equal(R.night(players,[1],1)[1].alive,true);assert.equal(R.night(players,[1],2)[1].alive,false);assert.equal(R.winner(R.night(players,[1],2)),'mafia');assert.equal(R.winner(players.map(p=>({...p,alive:p.id!==0}))),'town');
for(const type of ['mime','truth','dare','quiz']){const arr=D[type],draw=R.deck(arr),out=Array.from({length:arr.length},draw);assert.equal(new Set(out).size,arr.length);assert.notEqual(draw(),out.at(-1));}
for(const [q,a] of D.quiz){assert.equal(q.length,4);assert.equal(a.length,4);for(const x of a)assert.equal(x.length,4)}
console.log('PASS: roles, randomized spies, ties, protected player, winner, decks, quiz data');

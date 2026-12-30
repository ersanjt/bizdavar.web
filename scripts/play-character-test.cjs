const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(root,'games/spy/characters.js'),'utf8');
const sandbox={window:{},document:{documentElement:{lang:'fa'},readyState:'loading',addEventListener(){}},localStorage:{getItem(){return 'quiz'}}};
vm.runInNewContext(src,sandbox);const C=sandbox.window.BizCharacters;
assert.equal(C.chosen(),'quiz');const check=(game,winner,p,you='a')=>C.outcome({phase:'finished',winner,you,players:[{seat:'a'},{seat:'b'}]},game,p);
assert.equal(check('mafia','mafia',{role:'mafia'}),'win');assert.equal(check('mafia','mafia',{role:'doctor'}),'lose');assert.equal(check('mafia','town',{role:'citizen'}),'win');
assert.equal(check('mime','B',{team:0}),'lose');assert.equal(check('mime','A',{team:0}),'win');assert.equal(check('quiz','b',{}),'lose');assert.equal(check('quiz','a',{}),'win');assert.equal(check('quiz','draw',{}),'neutral');assert.equal(check('truth','complete',{}),'neutral');assert.equal(check('quiz','secret',{}),'neutral');assert.equal(C.outcome({phase:'night'},'mafia',{}),'neutral');
for(const name of ['avatars-v26','reactions','lineup-v26']){const b=fs.readFileSync(path.join(root,'games/spy/characters',name+'.webp'));assert.equal(b.toString('ascii',8,12),'WEBP');assert(b.length<400000)}
for(const name of ['characters.js?v=26','characters.css?v=26','characters/avatars-v26.webp','characters/reactions.webp'])assert(fs.readFileSync(path.join(root,'games/spy/sw.js'),'utf8').includes(name));
console.log('PASS: cosmetic avatar, authoritative result reactions, neutral draws, local asset sizes, offline entries');

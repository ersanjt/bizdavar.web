const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const source=fs.readFileSync('games/spy/locale.js','utf8');
async function test({path='/games/spy/',stored=null,lang='en',geo='fa',search='',expected,failFetch=false}) {
 let moved=null,save=stored,calls=0;
 const ctx={document:{documentElement:{lang},addEventListener(){}},location:{pathname:path,search,hash:'',replace:u=>moved=u},localStorage:{getItem:()=>save,setItem:(k,v)=>save=v},navigator:{userAgent:'test',languages:['tr-TR']},URLSearchParams,AbortController,setTimeout,clearTimeout,
 fetch:async()=>{calls++;if(failFetch)throw Error();return{ok:true,json:async()=>({language:geo})}}};
 vm.runInNewContext(source,ctx);await new Promise(r=>setTimeout(r,5));assert.equal(moved,expected);
 return {save,calls};
}
(async()=>{assert.equal((await test({expected:'/games/spy/fa'})).save,'fa');await test({path:'/games/play/mafia/',geo:'ru',expected:'/games/play/mafia/ru/'});assert.equal((await test({stored:'en',expected:null})).calls,0);await test({stored:'fa',search:'?lang=en',expected:null});await test({path:'/games/play/fa/',lang:'fa',expected:null});await test({failFetch:true,expected:'/games/spy/tr'});console.log('PASS: geo language, manual choice, fallback and locale path preservation')})().catch(e=>{console.error(e);process.exitCode=1});

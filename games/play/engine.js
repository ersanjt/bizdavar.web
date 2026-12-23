/* Pure game rules; random roles are allocated without replacement. */
(()=>{"use strict";
function randomInt(n){if(!Number.isSafeInteger(n)||n<1||n>0x100000000)throw Error("range");const a=new Uint32Array(1),limit=Math.floor(0x100000000/n)*n;do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%n}
function shuffle(items,rand=randomInt){const a=[...items];for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function deck(items,rand=randomInt){let queue=[],last;return()=>{if(!queue.length){queue=shuffle(items,rand);if(queue.length>1&&queue[0]===last)[queue[0],queue[1]]=[queue[1],queue[0]]}last=queue.shift();return last}}
function mafiaRoles(n,m,rand=randomInt){if(!Number.isInteger(n)||n<5||n>16||!Number.isInteger(m)||m<1||m>=n/2||m>n-3)throw Error("roles");return shuffle([...Array(m).fill("mafia"),"doctor","detective",...Array(n-m-2).fill("citizen")],rand)}
function plurality(votes){const counts=new Map();for(const v of votes){if(v===null||v===undefined)continue;counts.set(v,(counts.get(v)||0)+1)}const max=Math.max(0,...counts.values()),w=[...counts].filter(([,n])=>n===max);return w.length===1?w[0][0]:null}
function winner(players){const live=players.filter(p=>p.alive),m=live.filter(p=>p.role==="mafia").length;return !m?"town":m>=live.length-m?"mafia":null}
function night(players,votes,heal){const target=plurality(votes);return players.map(p=>({...p,alive:p.alive&&!(p.id===target&&p.id!==heal)}))}
globalThis.PlayRules={randomInt,shuffle,deck,mafiaRoles,plurality,winner,night};
})();

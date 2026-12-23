/* Bizdavar Play — original character artwork and local cosmetic preferences. */
(()=>{"use strict";
const ids=["spy","mafia","mime","quiz","truth"],names=["RAZ","MIDNIGHT","MIME","BRAIN","TRUTH"],lang=document.documentElement.lang,ix=Math.max(0,["en","fa","tr","ru"].indexOf(lang)),L=(...a)=>a[ix];
const key="bizdavar:character-avatar",asset="/games/spy/characters/";
function chosen(){try{const id=localStorage.getItem(key);if(ids.includes(id))return id}catch{}return "spy"}
function avatar(id){const v=document.createElement("span");v.className="bp-avatar char-"+(ids.includes(id)?id:"spy");v.setAttribute("aria-hidden","true");return v}
function outcome(s,g,p){
 if(!s||s.phase!=="finished"||!p||s.winner==="draw"||s.winner==="complete")return "neutral";
 if(g==="mafia"&&["mafia","town"].includes(s.winner)&&["mafia","doctor","detective","citizen"].includes(p.role))return s.winner===(p.role==="mafia"?"mafia":"town")?"win":"lose";
 if(g==="quiz"&&s.players.some(x=>x.seat===s.winner))return s.winner===s.you?"win":"lose";
 if(g==="mime"&&["A","B"].includes(s.winner)&&[0,1].includes(p.team))return s.winner===(p.team===0?"A":"B")?"win":"lose";
 return "neutral";
}
function reaction(parent,id,kind="neutral"){
 if(!parent||!ids.includes(id))return;
 const previous=parent.querySelector(".bp-reaction");if(previous)previous.remove();
 const node=document.createElement("span");node.className="bp-reaction char-"+id+" bp-"+(kind==="lose"?"lose":kind==="win"?"win":"neutral");node.setAttribute("aria-hidden","true");parent.append(node);
}
function profile(parent,points){
 const wrap=document.createElement("section");wrap.className="bp-profile";
 const portrait=avatar(chosen());portrait.classList.add("bp-current");const title=document.createElement("h3");title.textContent=L("Choose your avatar","آواتار خودت را انتخاب کن","Avatarını seç","Выберите аватар");
 const note=document.createElement("p");note.textContent=L("Saved on this device only","انتخاب فقط روی همین دستگاه ذخیره می‌شود","Yalnızca bu cihazda saklanır","Сохраняется только на этом устройстве");
 const grid=document.createElement("div");grid.className="bp-avatar-grid";const buttons=[];
 ids.forEach((id,i)=>{const b=document.createElement("button");b.type="button";b.className="bp-avatar-choice";b.setAttribute("aria-label",names[i]);b.setAttribute("aria-pressed",String(chosen()===id));b.append(avatar(id));b.addEventListener("click",()=>{try{localStorage.setItem(key,id)}catch{return}buttons.forEach((x,j)=>x.setAttribute("aria-pressed",String(j===i)));portrait.className="bp-avatar bp-current char-"+id;document.dispatchEvent(new Event("bizdavar-avatar"))});buttons.push(b);grid.append(b)});
 const medal=document.createElement("p");medal.className="bp-medal";const n=Math.max(0,Number(points)||0),tier=n>=500?3:n>=100?2:n>=20?1:0;
 const levels=[L("Rookie","تازه‌کار","Yeni oyuncu","Новичок"),L("Bronze","برنزی","Bronz","Бронза"),L("Silver","نقره‌ای","Gümüş","Серебро"),L("Gold","طلایی","Altın","Золото")];
 const icon=document.createElement("span");icon.className="bp-medal-icon bp-tier-"+tier;icon.setAttribute("aria-hidden","true");const label=document.createElement("span");label.textContent=L("Personal milestone","نشان پیشرفت شخصی","Kişisel aşama","Личная веха")+" · "+levels[tier];medal.append(icon,label);wrap.append(portrait,title,note,grid,medal);parent.append(wrap);
}
function init(){
 if(document.body.dataset.game==="hub"){
  const section=document.createElement("section");section.className="bp-lineup";const h=document.createElement("h2");h.textContent=L("Meet the characters","با شخصیت‌های بازی آشنا شو","Karakterlerle tanış","Знакомьтесь с героями");
  const img=document.createElement("img");img.src=asset+"lineup.webp";img.width=1200;img.height=800;img.loading="lazy";img.decoding="async";img.alt=L("RAZ, MIDNIGHT, MIME, BRAIN and TRUTH","راز، نیمه‌شب، پانتومیم، دانا و حقیقت","RAZ, MIDNIGHT, MIME, BRAIN ve TRUTH","RAZ, MIDNIGHT, MIME, BRAIN и TRUTH");section.append(h,img);document.querySelector("main")?.append(section);
 }
}
window.BizCharacters=Object.freeze({chosen,avatar,outcome,reaction,profile});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

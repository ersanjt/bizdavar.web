import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const base="https://play.bizdavar.com/spy/";
const langs={en:["index.html",base],fa:["fa.html",base+"fa"],tr:["tr.html",base+"tr"],ru:["ru.html",base+"ru"]};
const sitemap=readFileSync("games/play/sitemap.xml","utf8"),llms=readFileSync("llms.txt","utf8");
for(const [lang,[file,url]] of Object.entries(langs)){
 const html=readFileSync("games/spy/"+file,"utf8");
 assert(html.includes('<html lang="'+lang+'"'));
 assert(html.includes('<link rel="canonical" href="'+url+'">'));
 assert(html.includes('<meta name="robots" content="index,follow">'));
 assert(html.includes('mailto:game@bizdavar.com'));
 for(const id of ["local-room-name","local-room-summary","audio-controls","profile-open","profile-dialog","games-hub"])assert(html.includes('id="'+id+'"'));
 assert(html.includes("experience.js?v=21"));
 assert(html.includes("icon-192-v18.png"));assert(html.includes("poster-"+lang+"-v21.webp"));assert(readFileSync("games/spy/poster-"+lang+"-v21.webp").length>5000);
 const sw=readFileSync("games/spy/sw.js","utf8");for(const found of html.matchAll(/(?:src|href)="\/spy\/([^"]*\?v=21)"/g))assert(sw.includes('"'+found[1]+'"'),"missing offline asset "+found[1]);
 const manifest=JSON.parse(readFileSync("games/spy/manifest-"+lang+".json","utf8"));for(const icon of manifest.icons)assert(readFileSync("games/spy/"+icon.src).length>1000);
 const strings=JSON.parse(html.match(/<script[^>]*id="strings"[^>]*>([\s\S]*?)<\/script>/)[1]);
 assert.equal(strings.prompts.length,8);for(const key of ["roomName","soundOn","soundOff","music_midnight","music_bazaar","music_pulse","youWon","youLost","phase_result"])assert(strings[key]);
 const json=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
 assert.equal(json.creator.name,"Ersan J.Tabrizi");
 assert.equal(json.publisher.name,"Bizdavar");
 assert.equal(json.url,url);
 for(const [l,[,u]] of Object.entries(langs))assert(html.includes('hreflang="'+l+'" href="'+u+'"'));
 assert(html.includes('hreflang="x-default" href="'+base+'"'));
 assert(sitemap.includes("<loc>"+url+"</loc>"));
 assert(llms.includes(url));
}
console.log("PASS: four canonical URLs, hreflang, creator, support, indexability, sitemap and llms");

for(const f of ["Vazirmatn-Regular.woff2","Vazirmatn-Bold.woff2","Estedad-ExtraBold.woff2","Inter-Regular.woff2","Inter-Bold.woff2","Manrope.ttf"])assert(readFileSync("games/spy/fonts/"+f).length>10000);
console.log("PASS: localized room HUD, sound controls, prompt cards and six self-hosted fonts");

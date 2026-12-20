import {readFileSync} from "node:fs";
import assert from "node:assert/strict";
const base="https://bizdavar.com/games/spy/";
const langs={en:["index.html",base],fa:["fa.html",base+"fa"],tr:["tr.html",base+"tr"],ru:["ru.html",base+"ru"]};
const sitemap=readFileSync("sitemap.xml","utf8"),llms=readFileSync("llms.txt","utf8");
for(const [lang,[file,url]] of Object.entries(langs)){
 const html=readFileSync("games/spy/"+file,"utf8");
 assert(html.includes('<html lang="'+lang+'"'));
 assert(html.includes('<link rel="canonical" href="'+url+'">'));
 assert(html.includes('<meta name="robots" content="index,follow">'));
 assert(html.includes('mailto:game@bizdavar.com'));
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

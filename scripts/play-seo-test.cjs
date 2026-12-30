const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..','games','play'),base='https://play.bizdavar.com/',langs=['en','fa','tr','ru'];
for(const g of ['','mafia/','mime/','quiz/','truth/'])for(const lang of langs){
 const suffix=lang==='en'?'':lang+'/',url=base+g+suffix;
 const page=fs.readFileSync(path.join(root,g,suffix,'index.html'),'utf8');
 assert(page.includes('<html lang="'+lang+'"'));
 assert(page.includes('rel="canonical" href="'+url+'"'));
 for(const l of langs)assert(page.includes('hreflang="'+l+'" href="'+base+g+(l==='en'?'':l+'/')+'"'));
 assert(page.includes('index,follow'));assert(page.includes('mailto:game@bizdavar.com'));
 const schema=JSON.parse(page.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);assert.equal(schema.url,url);assert.equal(schema.isAccessibleForFree,true);
 assert(page.includes('https://play.bizdavar.com/share-v26.jpg'));if(!g){assert(page.includes('lineup-v26.webp'));assert(page.indexOf('id="games"')<page.indexOf('id="play-social"'))}if(g){for(const f of ['engine'])assert(page.includes(f+'.js?v=21'));assert(page.includes('app.js?v=26'));assert(page.includes('studio.js?v=25'));assert(page.includes('data.js?v=22'));assert(page.includes('characters.js?v=26'));}
}
// The main site's language folders have their own .htaccess, which overrides the root play-host rules.
for(const l of ['tr','ru','en','ar']){const h=fs.readFileSync(l+'/.htaccess','utf8').split(/\r?\n/).map(x=>x.trim()),at=h.findIndex(x=>x.includes('^play\\.bizdavar\\.com$')),first=h.findIndex(x=>x.startsWith('RewriteRule'));assert(at>0&&first===at+1,l+'/.htaccess must handle play.bizdavar.com first');if(l==='tr'||l==='ru')assert(h.includes('RewriteRule ^$ /games/play/'+l+'/index.html [END]'));}
console.log('PASS: 20 canonical pages, language alternates, structured data, local assets and support');


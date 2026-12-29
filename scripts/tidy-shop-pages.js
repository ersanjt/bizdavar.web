#!/usr/bin/env node
/**
 * Shop clean-up. Idempotent; run after any catalogue import or page build.
 * 1. The 2026-09 import copied one variant's name and price onto its sibling variants (ids like
 *    bdv-am-17181-52529d), so those pages show a different item than they describe. They leave the
 *    listing, the site search and the sitemap; .htaccess sends their URLs to the base product.
 * 2. Product titles drop the category and brand suffix when they would not fit a search result.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const VARIANT = /bdv-am-\d+-[0-9a-f]{6}(?![0-9a-z])/i;
const LIMIT = 65;
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const save = (f, before, after) => { if (after !== before) fs.writeFileSync(path.join(ROOT, f), after); return after !== before; };

const catalogFile = 'assets/data/auto-moto/catalog.json';
const raw = read(catalogFile);
const catalog = JSON.parse(raw);
const ids = new Set(catalog.categories.flatMap((c) => c.series.map((p) => p.id)));
const isCopy = (id) => VARIANT.test(id) && ids.has(id.replace(/-[0-9a-f]{6}$/i, ''));
let hidden = 0;
for (const c of catalog.categories) {
  const kept = c.series.filter((p) => !isCopy(p.id));
  hidden += c.series.length - kept.length;
  if (typeof c.count === 'number') c.count -= c.series.length - kept.length;
  c.series = kept;
}
if (hidden) {
  if (Array.isArray(catalog.highlights)) catalog.highlights = catalog.highlights.filter((h) => !isCopy(String((h && h.id) || h)));
  catalog.productCount -= hidden;
  fs.writeFileSync(path.join(ROOT, catalogFile), JSON.stringify(catalog, null, /^\{\r?\n/.test(raw) ? 2 : 0) + (raw.endsWith('\n') ? '\n' : ''));
}

const index = read('api/data/site-index.json');
const rows = JSON.parse(index);
const keptRows = rows.filter((r) => !VARIANT.test(r.path));
if (keptRows.length !== rows.length) fs.writeFileSync(path.join(ROOT, 'api/data/site-index.json'), JSON.stringify(keptRows, null, /^\[\r?\n/.test(index) ? 2 : 0) + (index.endsWith('\n') ? '\n' : ''));

const map = read('sitemap-motorcycle.xml');
save('sitemap-motorcycle.xml', map, map.replace(/[ \t]*<url>(?:(?!<\/url>)[\s\S])*<\/url>\r?\n?/g, (b) => (VARIANT.test(b.match(/<loc>([^<]+)/)[1]) ? '' : b)));

let titles = 0;
for (const loc of ['', 'tr', 'en', 'ru', 'ar']) {
  const dir = path.join(loc, 'pages/motorcycle');
  for (const name of fs.readdirSync(path.join(ROOT, dir))) {
    if (!/^bdv-.*\.html$/.test(name) || VARIANT.test(name)) continue;
    const html = read(path.join(dir, name));
    const product = (html.match(/og:title" content="([^"]*)"/) || [])[1];
    const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '';
    const len = (s) => s.replace(/&[a-z0-9#]+;/gi, '_').length;
    if (!product || len(title) <= LIMIT) continue;
    const next = len(`${product} | Bizdavar`) <= LIMIT ? `${product} | Bizdavar` : product;
    if (save(path.join(dir, name), html, html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${next}</title>`))) titles += 1;
  }
}
console.log(`shop: ${hidden} mismatched variants hidden, ${titles} titles shortened`);

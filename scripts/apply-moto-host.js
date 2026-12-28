#!/usr/bin/env node
/**
 * The motorcycle shop is served from https://moto.bizdavar.com (same document root).
 * Point every absolute motorcycle URL at that host and split the sitemaps.
 * Idempotent: run it after any script that regenerates motorcycle pages, sitemaps or llms.txt.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SHOP_URL = /https:\/\/bizdavar\.com(?=(?:\/(?:tr|en|ru|ar))?\/pages\/motorcycle(?:[/#?"'<)\s]|$))/g;
const MOTO = 'https://moto.bizdavar.com';

function rewrite(file, transform) {
  const before = fs.readFileSync(file, 'utf8');
  const after = transform(before);
  if (after === before) return 0;
  fs.writeFileSync(file, after);
  return 1;
}

const toMoto = (text) => text.replace(SHOP_URL, MOTO);
let changed = 0;

for (const loc of ['', 'tr', 'en', 'ru', 'ar']) {
  const pages = path.join(ROOT, loc, 'pages');
  const files = fs.readdirSync(path.join(pages, 'motorcycle'))
    .filter((name) => name.endsWith('.html'))
    .map((name) => path.join(pages, 'motorcycle', name));
  files.push(path.join(pages, 'motorcycle.html'), path.join(pages, 'auto-moto.html'));
  for (const file of files) changed += rewrite(file, toMoto);
}

changed += rewrite(path.join(ROOT, 'sitemap-motorcycle.xml'), toMoto);
changed += rewrite(path.join(ROOT, 'llms.txt'), toMoto);

// The shop landing pages move from the main sitemap to the shop sitemap.
const mainMap = path.join(ROOT, 'sitemap.xml');
const shopMap = path.join(ROOT, 'sitemap-motorcycle.xml');
const landing = [];
changed += rewrite(mainMap, (xml) =>
  xml.replace(/[ \t]*<url>(?:(?!<\/url>)[\s\S])*<\/url>\r?\n?/g, (block) => {
    if (!/<loc>https:\/\/(?:moto\.)?bizdavar\.com(?:\/(?:tr|en|ru|ar))?\/pages\/motorcycle\/<\/loc>/.test(block)) return block;
    landing.push(toMoto(block));
    return '';
  }));
changed += rewrite(shopMap, (xml) => {
  const missing = landing.filter((block) => !xml.includes(block.match(/<loc>[^<]+<\/loc>/)[0]));
  return missing.length ? xml.replace(/(<urlset[^>]*>\r?\n?)/, `$1${missing.join('')}`) : xml;
});

console.log(`moto host: ${changed} files updated`);

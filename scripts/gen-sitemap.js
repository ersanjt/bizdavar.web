#!/usr/bin/env node
/**
 * Generate sitemap.xml — separate crawlable URLs per locale (fa/tr/en/ru/ar) + hreflang
 * Primary: fa at root · others under /tr/ /en/ /ru/ /ar/
 */
const fs = require('fs');
const path = require('path');

const BASE = 'https://bizdavar.com';
const OUT = path.join(__dirname, '..', 'sitemap.xml');
const SITE_UPDATE = '2026-09-01';

const LOCALES = [
  { code: 'fa', prefix: '' },
  { code: 'tr', prefix: '/tr' },
  { code: 'en', prefix: '/en' },
  { code: 'ru', prefix: '/ru' },
  { code: 'ar', prefix: '/ar' }
];

const HREFLANG = [
  ['fa-IR', 'fa'],
  ['tr-TR', 'tr'],
  ['en-US', 'en'],
  ['ru-RU', 'ru'],
  ['ar-AE', 'ar'],
  ['x-default', 'fa']
];

/** @type {{ path: string, changefreq: string, priority: number, lastmod?: string }[]} */
const PAGES = [
  { path: '/', changefreq: 'weekly', priority: 1.0, lastmod: '2026-09-01' },
  { path: '/pages/services', changefreq: 'monthly', priority: 0.9, lastmod: SITE_UPDATE },
  { path: '/pages/contact', changefreq: 'monthly', priority: 0.9, lastmod: SITE_UPDATE },
  { path: '/pages/about', changefreq: 'monthly', priority: 0.85, lastmod: SITE_UPDATE },
  { path: '/pages/gallery', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-21' },
  { path: '/pages/products', changefreq: 'monthly', priority: 0.9, lastmod: SITE_UPDATE },
  { path: '/pages/portfolio', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/blog', changefreq: 'weekly', priority: 0.75, lastmod: SITE_UPDATE },
  { path: '/pages/custom-web-app', changefreq: 'monthly', priority: 0.9, lastmod: '2026-08-13' },
  { path: '/pages/fast', changefreq: 'monthly', priority: 0.85, lastmod: SITE_UPDATE },
  { path: '/pages/speed-test', changefreq: 'monthly', priority: 0.85, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/tools', changefreq: 'monthly', priority: 0.8, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/website-speed-test', changefreq: 'monthly', priority: 0.8, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/what-is-my-ip', changefreq: 'monthly', priority: 0.8, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/whatsapp-link-generator', changefreq: 'monthly', priority: 0.8, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/utm-builder', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/tank-volume-calculator', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/unit-converter', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-20', languageOnlyHreflang: true },
  { path: '/pages/field-tech', changefreq: 'monthly', priority: 0.9, lastmod: SITE_UPDATE },
  { path: '/pages/vega', changefreq: 'monthly', priority: 0.9, lastmod: '2026-08-12' },
  { path: '/pages/uwt', changefreq: 'monthly', priority: 0.9, lastmod: '2026-09-01' },
  { path: '/pages/prosense', changefreq: 'monthly', priority: 0.9, lastmod: '2026-08-12' },
  { path: '/pages/liqui-moly', changefreq: 'weekly', priority: 0.9, lastmod: '2026-08-12' },
  { path: '/pages/blue-print', changefreq: 'weekly', priority: 0.9, lastmod: '2026-10-27' },
  { path: '/pages/auto-moto', changefreq: 'weekly', priority: 0.85, lastmod: '2026-09-18' },
  { path: '/pages/motorcycle/', changefreq: 'weekly', priority: 0.9, lastmod: '2026-10-25' },
  { path: '/pages/car-parts', changefreq: 'weekly', priority: 0.85, lastmod: '2026-09-18' },
  { path: '/pages/teltonika', changefreq: 'monthly', priority: 0.9, lastmod: SITE_UPDATE },
  { path: '/pages/pneumatic', changefreq: 'monthly', priority: 0.8, lastmod: '2026-10-04' },
  { path: '/pages/gamak', changefreq: 'weekly', priority: 0.9, lastmod: '2026-10-28' },
  { path: '/pages/digi-system', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/teraoka', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/bz-diamond', changefreq: 'monthly', priority: 0.75, lastmod: SITE_UPDATE },
  { path: '/pages/marvispace', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-26' },
  { path: '/pages/supplify-trade', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/kaya-one', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/asil-feed', changefreq: 'monthly', priority: 0.8, lastmod: '2026-10-02' },
  { path: '/pages/shop', changefreq: 'weekly', priority: 0.8, lastmod: '2026-10-02' },
  { path: '/pages/smm-turk', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/marvi-society', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-24' },
  { path: '/pages/fxguard-exchange', changefreq: 'monthly', priority: 0.85, lastmod: SITE_UPDATE },
  { path: '/pages/biztejarat', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/biztab', changefreq: 'monthly', priority: 0.85, lastmod: SITE_UPDATE },
  { path: '/pages/bizpad', changefreq: 'monthly', priority: 0.85, lastmod: '2026-09-02' },
  { path: '/pages/ostrich-leather', changefreq: 'monthly', priority: 0.9, lastmod: '2026-09-19' },
  { path: '/pages/bizsanitizer-v5', changefreq: 'monthly', priority: 0.85, lastmod: '2021-06-01' },
  { path: '/pages/bizseat', changefreq: 'monthly', priority: 0.85, lastmod: '2020-09-01' },
  { path: '/pages/fxguard', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/fxguard-accounting', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/bizswap', changefreq: 'monthly', priority: 0.8, lastmod: SITE_UPDATE },
  { path: '/pages/articles/about-bizdavar-group', changefreq: 'monthly', priority: 0.85, lastmod: '2025-06-01' },
  { path: '/pages/articles/vega-supply-iran', changefreq: 'monthly', priority: 0.85, lastmod: '2026-07-29' },
  { path: '/pages/articles/multilingual-web-iran-turkey', changefreq: 'monthly', priority: 0.85, lastmod: '2026-07-29' },
  { path: '/pages/articles/what-is-digital-marketing', changefreq: 'yearly', priority: 0.7, lastmod: '2025-02-10' },
  { path: '/pages/articles/digital-marketing', changefreq: 'yearly', priority: 0.7, lastmod: '2025-04-01' },
  { path: '/pages/articles/social-media-management', changefreq: 'yearly', priority: 0.7, lastmod: '2025-03-05' },
  { path: '/pages/articles/fast-studio', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-13' },
  { path: '/pages/articles/website-speed-5-days', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-13' },
  { path: '/pages/articles/custom-web-app-development', changefreq: 'monthly', priority: 0.8, lastmod: '2026-08-13' },
  { path: '/pages/articles/industrial-sensors', changefreq: 'yearly', priority: 0.7, lastmod: '2025-03-20' },
  { path: '/pages/articles/buy-digi-system-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/buy-gamak-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/buy-prosense-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/buy-teltonika-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/buy-teraoka-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/buy-vegapuls-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/digital-marketing-us-eu', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/website-design-us-eu', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/local-seo-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/field-tech-services', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/industrial-trade-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/liqui-moly-supply-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/prosense-gas-detection', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/vega-quote-iran', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/articles/marvi-society-ios-app', changefreq: 'monthly', priority: 0.75, lastmod: '2026-10-25' },
  { path: '/pages/privacy', changefreq: 'yearly', priority: 0.3, lastmod: SITE_UPDATE }
];

function localePath(entry, locale) {
  if (entry.path === '/') {
    return locale.prefix ? `${locale.prefix}/` : '/';
  }
  return `${locale.prefix}${entry.path}`;
}

const DE_LOCALE = { code: 'de', prefix: '/de' };

function absoluteUrl(entry, locale) {
  const p = localePath(entry, locale);
  if (p === '/') return `${BASE}/`;
  return `${BASE}${p}`;
}

/** Global tools target every speaker of a language, so no region and English as x-default. */
const HREFLANG_LANGUAGE_ONLY = [
  ['fa', 'fa'],
  ['tr', 'tr'],
  ['en', 'en'],
  ['ru', 'ru'],
  ['ar', 'ar'],
  ['x-default', 'en']
];

function hreflangBlock(entry) {
  const pairs = entry.languageOnlyHreflang ? HREFLANG_LANGUAGE_ONLY.slice() : HREFLANG.slice();
  if (entry.path === '/pages/fast') {
    const xDefault = pairs.pop();
    ['de-DE', 'de-AT', 'de-CH'].forEach(tag => pairs.push([tag, 'de']));
    if (xDefault) pairs.push(xDefault);
  }
  if (entry.path === '/pages/gamak') {
    ['ar', 'ar-SA', 'ar-IQ', 'ar-LB', 'ar-SY', 'ar-JO'].forEach(tag => pairs.push([tag, 'ar']));
  }
  return pairs.map(([hl, locCode]) => {
    const loc = locCode === 'de' ? DE_LOCALE : (LOCALES.find(l => l.code === locCode) || LOCALES[0]);
    const href = absoluteUrl(entry, loc);
    return `    <xhtml:link rel="alternate" hreflang="${hl}" href="${href}"/>`;
  }).join('\n');
}

function urlNodes(entry) {
  const locales = LOCALES.slice();
  if (entry.path === '/pages/fast') locales.push(DE_LOCALE);
  return locales.map(locale => {
    const loc = absoluteUrl(entry, locale);
    const lines = [
      '  <url>',
      `    <loc>${loc}</loc>`,
      ...(entry.lastmod ? [`    <lastmod>${entry.lastmod}</lastmod>`] : []),
      `    <changefreq>${entry.changefreq}</changefreq>`,
      `    <priority>${entry.priority.toFixed(2)}</priority>`,
      hreflangBlock(entry),
      '  </url>'
    ];
    return lines.join('\n');
  }).join('\n');
}

const bpSitemapFile = path.join(__dirname, '..', 'assets/data/blue-print/sitemap-paths.json');
if (fs.existsSync(bpSitemapFile)) {
  JSON.parse(fs.readFileSync(bpSitemapFile, 'utf8')).forEach(p => {
    if (p === '/pages/blue-print') return;
    if (!PAGES.some(entry => entry.path === p)) {
      PAGES.push({ path: p, changefreq: 'monthly', priority: 0.72, lastmod: '2026-10-27' });
    }
  });
}

function discoverPublicPages() {
  const norm = (p) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p);
  const known = new Set(PAGES.map(entry => norm(entry.path)));
  const skipFile = new Set(['bizpet.html', '404.html', 'go.html']);
  const roots = [path.join(__dirname, '..', 'pages')];
  function walk(dir) {
    if (!fs.existsSync(dir)) return;
    for (const name of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, name.name);
      if (name.isDirectory()) {
        if (name.name === 'motorcycle') continue;
        walk(full);
        continue;
      }
      if (!name.name.endsWith('.html') || skipFile.has(name.name)) continue;
      if (/^bdv-am-/.test(name.name)) continue;
      const rel = path.relative(path.join(__dirname, '..', 'pages'), full).replace(/\\/g, '/').replace(/\.html$/, '');
      const urlPath = '/pages/' + rel;
      if (known.has(norm(urlPath))) continue;
      if (!fs.existsSync(path.join(__dirname, '..', 'tr', 'pages', rel + '.html'))) continue;
      const html = fs.readFileSync(full, 'utf8');
      if (/name="robots"\s+content="[^"]*noindex/i.test(html)) continue;
      known.add(norm(urlPath));
      PAGES.push({ path: urlPath, changefreq: 'monthly', priority: rel.startsWith('articles/') ? 0.7 : 0.75, lastmod: '2026-10-28' });
    }
  }
  roots.forEach(walk);
}

discoverPublicPages();

const spyGameNodes = "  <url>\n    <loc>https://bizdavar.com/games/spy/</loc>\n    <lastmod>2026-12-20</lastmod>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"https://bizdavar.com/games/spy/\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"fa\" href=\"https://bizdavar.com/games/spy/fa\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"tr\" href=\"https://bizdavar.com/games/spy/tr\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"ru\" href=\"https://bizdavar.com/games/spy/ru\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"https://bizdavar.com/games/spy/\"/>\n  </url>\n  <url>\n    <loc>https://bizdavar.com/games/spy/fa</loc>\n    <lastmod>2026-12-20</lastmod>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"https://bizdavar.com/games/spy/\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"fa\" href=\"https://bizdavar.com/games/spy/fa\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"tr\" href=\"https://bizdavar.com/games/spy/tr\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"ru\" href=\"https://bizdavar.com/games/spy/ru\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"https://bizdavar.com/games/spy/\"/>\n  </url>\n  <url>\n    <loc>https://bizdavar.com/games/spy/tr</loc>\n    <lastmod>2026-12-20</lastmod>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"https://bizdavar.com/games/spy/\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"fa\" href=\"https://bizdavar.com/games/spy/fa\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"tr\" href=\"https://bizdavar.com/games/spy/tr\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"ru\" href=\"https://bizdavar.com/games/spy/ru\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"https://bizdavar.com/games/spy/\"/>\n  </url>\n  <url>\n    <loc>https://bizdavar.com/games/spy/ru</loc>\n    <lastmod>2026-12-20</lastmod>\n    <xhtml:link rel=\"alternate\" hreflang=\"en\" href=\"https://bizdavar.com/games/spy/\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"fa\" href=\"https://bizdavar.com/games/spy/fa\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"tr\" href=\"https://bizdavar.com/games/spy/tr\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"ru\" href=\"https://bizdavar.com/games/spy/ru\"/>\n    <xhtml:link rel=\"alternate\" hreflang=\"x-default\" href=\"https://bizdavar.com/games/spy/\"/>\n  </url>";
const allNodes = PAGES.map(urlNodes).concat(spyGameNodes).join('\n');
const totalUrls = PAGES.length * LOCALES.length + 4;

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${allNodes}
</urlset>
`;

fs.writeFileSync(OUT, xml, 'utf8');
console.log(`Wrote ${totalUrls} URLs (${PAGES.length} pages × ${LOCALES.length} locales) to sitemap.xml`);

const LANG_LABEL = { fa: 'Persian', tr: 'Turkish', en: 'English', ru: 'Russian', ar: 'Arabic' };
const llmsLines = [
  '# Bizdavar Group',
  '',
  '> English websites and ads for US & EU (invoiced USD or EUR, from $99 / ~€90), owned products, and industrial supply to every country (VEGA, Prosense, Liqui Moly, Blue Print) since 2013.',
  '> Persian is the default (x-default). English, Turkish, Russian and Arabic are full locales.',
  '> US/EU web: [Fast Studio](https://bizdavar.com/en/pages/fast) and [Services](https://bizdavar.com/en/pages/services)',
  '> Official site: [bizdavar.com](https://bizdavar.com/)',
  '',
  '## Locales',
  '',
  '- [Persian (x-default)](https://bizdavar.com/)',
  '- [Turkish](https://bizdavar.com/tr/)',
  '- [English](https://bizdavar.com/en/)',
  '- [Russian](https://bizdavar.com/ru/)',
  '- [Arabic](https://bizdavar.com/ar/)',
  '',
  '## Index',
  '',
  `- [Sitemap](${BASE}/sitemap.xml)`,
  `- [Robots](${BASE}/robots.txt)`,
  '',
  '## Pages'
];

for (const entry of PAGES) {
  llmsLines.push('');
  llmsLines.push(`### ${entry.path === '/' ? 'Home' : entry.path}`);
  for (const locale of LOCALES) {
    const href = absoluteUrl(entry, locale);
    llmsLines.push(`- [${LANG_LABEL[locale.code]}](${href})`);
  }
}

llmsLines.push("## Free multiplayer party games\n\n- [RĀZ — Spy Game (English)](https://bizdavar.com/games/spy/) — free social deduction game for 3–30 players, on one device or in private online rooms. 333 four-language words, adjustable spies, timer, difficulty and categories. No registration. Developer: Ersan J.Tabrizi — Bizdavar. Support: game@bizdavar.com.\n- [Persian](https://bizdavar.com/games/spy/fa)\n- [Turkish](https://bizdavar.com/games/spy/tr)\n- [Russian](https://bizdavar.com/games/spy/ru)\n- [Game reference and rules](https://bizdavar.com/games/spy/llms.txt)");
const llmsOut = path.join(__dirname, '..', 'llms.txt');
fs.writeFileSync(llmsOut, llmsLines.join('\n') + '\n', 'utf8');
console.log(`Wrote llms.txt with ${PAGES.length} page groups`);

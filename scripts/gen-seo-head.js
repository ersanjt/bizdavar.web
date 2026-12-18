#!/usr/bin/env node
/**
 * Generate seo-head.js — compact fa/tr/en/ru/ar title+description per page path for locale-preload.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets/scripts/i18n/seo-head.js');

global.window = global;
require(path.join(ROOT, 'assets/scripts/i18n/locales.js'));
require(path.join(ROOT, 'assets/scripts/i18n/locales-pages.js'));
require(path.join(ROOT, 'assets/scripts/i18n/locale-seo.js'));
require(path.join(ROOT, 'assets/scripts/i18n/locales-ru-ar.js'));
require(path.join(ROOT, 'assets/scripts/i18n/enterprise-ai-i18n.js'));
require(path.join(ROOT, 'assets/scripts/i18n/blue-print-i18n.js'));
require(path.join(ROOT, 'assets/scripts/i18n/ostrich-leather-i18n.js'));
require(path.join(ROOT, 'assets/scripts/i18n/speed-test-i18n.js'));
['tools-hub', 'whatsapp-link', 'site-speed', 'my-ip', 'utm-builder', 'tank-volume', 'unit-converter'].forEach((name) => {
  require(path.join(ROOT, `assets/scripts/i18n/${name}-i18n.js`));
});

const BASE = 'https://bizdavar.com';
const DEFAULT_OG = 'assets/images/brand/bizdavar-logo-square.png';
const LANGS = ['fa', 'tr', 'en', 'ru', 'ar'];

/** Per-page Open Graph images (relative to site root) */
const PAGE_OG = {
  home: 'assets/images/brand/og-home.png',
  about: 'assets/images/brand/bizdavar-logo-square.png',
  services: 'assets/images/brand/bizdavar-logo-square.png',
  products: 'assets/images/brand/bizdavar-logo-square.png',
  portfolio: 'assets/images/brand/bizdavar-logo-square.png',
  blog: 'assets/images/blog/blog-hub.jpg',
  contact: 'assets/images/brand/bizdavar-logo-square.png',
  fast: 'assets/images/digi-system/hero/digi-retail-hero.webp',
  customWebApp: 'assets/images/digi-system/hero/digi-retail-hero.webp',
  fieldTech: 'assets/images/brand/bizdavar-logo-square.png',
  vega: 'assets/images/vega/product-vegapuls-6x-photo.webp',
  uwt: 'assets/images/uwt/og-uwt-logo.jpg',
  prosense: 'assets/images/prosense/hero-pq-sil2.webp',
  liquiMoly: 'assets/images/liqui-moly/og-liqui-moly.jpg',
  autoMoto: 'assets/images/brand/bizdavar-logo-square.png',
  teltonika: 'assets/images/teltonika/hero/fleet-telematics.webp',
  gamak: 'assets/images/gamak/hero/gamak-motor.webp',
  digiSystem: 'assets/images/digi-system/hero/digi-retail-hero.webp',
  teraoka: 'assets/images/teraoka/hero/teraoka-luxeed-hero.webp',
  fxguard: 'assets/images/brand/bizdavar-logo-square.png',
  bizswap: 'assets/images/brand/bizdavar-logo-square.png',
  biztab: 'assets/images/products/biztab/biztab-hero.jpg',
  bizpad: 'assets/images/products/bizpet/bizpet-grey.jpg',
  ostrichLeather: 'assets/images/products/ostrich/color-swatches.jpg',
  uwt: 'assets/images/uwt/og-uwt-logo.jpg',
  bizsanitizerV5: 'assets/images/products/bizsanitizer/bizclean-v5.png',
  fxguardAccounting: 'assets/images/brand/bizdavar-logo-square.png',
  articleDigitalMarketing: 'assets/images/blog/blog-dm-sales.jpg',
  articleWhatIsDm: 'assets/images/blog/blog-what-is-dm.jpg',
  articleSmm: 'assets/images/blog/blog-smm.jpg',
  articleFastStudio: 'assets/images/content/home-fast-studio.webp',
  articleWebsiteSpeed5Days: 'assets/images/content/fast-guide-checklist.webp',
  articleCustomWebApp: 'assets/images/blog/blog-custom-app.jpg',
  articleIndustrialSensors: 'assets/images/vega/slides/value-process-safety.jpg',
  articleAboutBizdavar: 'assets/images/content/about-hero.jpg',
  articleVegaSupplyIran: 'assets/images/vega/slides/value-process-safety.jpg',
  articleMultilingualWeb: 'assets/images/blog/blog-multilingual.jpg',
  articleMarviSociety: 'assets/images/content/marvi-society/screen-discover.jpg',
  articleProsenseGas: 'assets/images/prosense/slides/pq-sil.jpg',
  articleFieldTech: 'assets/images/content/home-svc-field.webp',
  articleLocalSeo: 'assets/images/blog/blog-local-seo.jpg',
  articleLiquiMolySupply: 'assets/images/liqui-moly/octane-plus.jpg',
  articleBuyVegapulsIran: 'assets/images/vega/product-vegapuls-6x-photo.webp',
  articleVegaQuoteIran: 'assets/images/vega/product-vegabar-39.png',
  articleBuyProsenseIran: 'assets/images/prosense/series-pq.webp',
  articleIndustrialTradeIran: 'assets/images/content/supply-hero.jpg',
  articleBuyTeltonikaIran: 'assets/images/teltonika/hero/fleet-telematics.webp',
  articleBuyGamakIran: 'assets/images/gamak/category-three-phase.webp',
  articleBuyDigiIran: 'assets/images/digi-system/hero/digi-retail-hero.webp',
  articleBuyTeraokaIran: 'assets/images/teraoka/hero/teraoka-luxeed-hero.webp',
  articleWebsiteDesignUsEu: 'assets/images/blog/blog-web-us-eu.jpg',
  articleDigitalMarketingUsEu: 'assets/images/blog/blog-ads-us-eu.jpg',
  bzDiamond: 'assets/images/partners/bzdiamond.webp',
  marvispace: 'assets/images/content/marvispace/shop-grid.jpg',
  kayaOne: 'assets/images/partners/kaya-one.svg',
  asilFeed: 'assets/images/content/asil-feed/hero.webp',
  smmTurk: 'assets/images/partners/smm-turk.svg',
  marviSociety: 'assets/images/partners/marvi-society.png',
  tankVolume: 'assets/images/vega/product-vegapuls-6x-photo.webp',
  unitConverter: 'assets/images/vega/product-vegabar-39.png'
};

const PAGE_ROUTES = {
  home: '/',
  about: '/pages/about',
  services: '/pages/services',
  products: '/pages/products',
  portfolio: '/pages/portfolio',
  blog: '/pages/blog',
  fast: '/pages/fast',
  customWebApp: '/pages/custom-web-app',
  enterpriseAi: '/pages/enterprise-ai',
  fieldTech: '/pages/field-tech',
  privacy: '/pages/privacy',
  speedTest: '/pages/speed-test',
  tools: '/pages/tools',
  whatsappLink: '/pages/whatsapp-link-generator',
  siteSpeed: '/pages/website-speed-test',
  myIp: '/pages/what-is-my-ip',
  utmBuilder: '/pages/utm-builder',
  tankVolume: '/pages/tank-volume-calculator',
  unitConverter: '/pages/unit-converter',
  contact: '/pages/contact',
  vega: '/pages/vega',
  prosense: '/pages/prosense',
  liquiMoly: '/pages/liqui-moly',
  bluePrint: '/pages/blue-print',
  autoMoto: '/pages/auto-moto',
  motorcycle: '/pages/motorcycle',
  carParts: '/pages/car-parts',
  teltonika: '/pages/teltonika',
  gamak: '/pages/gamak',
  uwt: '/pages/uwt',
  digiSystem: '/pages/digi-system',
  teraoka: '/pages/teraoka',
  bzDiamond: '/pages/bz-diamond',
  marvispace: '/pages/marvispace',
  supplifyTrade: '/pages/supplify-trade',
  kayaOne: '/pages/kaya-one',
  asilFeed: '/pages/asil-feed',
  shop: '/pages/shop',
  smmTurk: '/pages/smm-turk',
  marviSociety: '/pages/marvi-society',
  fxguardExchange: '/pages/fxguard-exchange',
  biztejarat: '/pages/biztejarat',
  biztab: '/pages/biztab',
  bizpad: '/pages/bizpad',
  ostrichLeather: '/pages/ostrich-leather',
  uwt: '/pages/uwt',
  bizsanitizerV5: '/pages/bizsanitizer-v5',
  bizseat: '/pages/bizseat',
  gallery: '/pages/gallery',
  fxguard: '/pages/fxguard',
  fxguardAccounting: '/pages/fxguard-accounting',
  bizswap: '/pages/bizswap',
  articleDigitalMarketing: '/pages/articles/digital-marketing',
  articleWhatIsDm: '/pages/articles/what-is-digital-marketing',
  articleSmm: '/pages/articles/social-media-management',
  articleFastStudio: '/pages/articles/fast-studio',
  articleWebsiteSpeed5Days: '/pages/articles/website-speed-5-days',
  articleCustomWebApp: '/pages/articles/custom-web-app-development',
  articleIndustrialSensors: '/pages/articles/industrial-sensors',
  articleAboutBizdavar: '/pages/articles/about-bizdavar-group',
  articleVegaSupplyIran: '/pages/articles/vega-supply-iran',
  articleMultilingualWeb: '/pages/articles/multilingual-web-iran-turkey',
  articleMarviSociety: '/pages/articles/marvi-society-ios-app',
  articleProsenseGas: '/pages/articles/prosense-gas-detection',
  articleFieldTech: '/pages/articles/field-tech-services',
  articleLocalSeo: '/pages/articles/local-seo-iran',
  articleLiquiMolySupply: '/pages/articles/liqui-moly-supply-iran',
  articleBuyVegapulsIran: '/pages/articles/buy-vegapuls-iran',
  articleVegaQuoteIran: '/pages/articles/vega-quote-iran',
  articleBuyProsenseIran: '/pages/articles/buy-prosense-iran',
  articleIndustrialTradeIran: '/pages/articles/industrial-trade-iran',
  articleBuyTeltonikaIran: '/pages/articles/buy-teltonika-iran',
  articleBuyGamakIran: '/pages/articles/buy-gamak-iran',
  articleBuyDigiIran: '/pages/articles/buy-digi-system-iran',
  articleBuyTeraokaIran: '/pages/articles/buy-teraoka-iran',
  articleWebsiteDesignUsEu: '/pages/articles/website-design-us-eu',
  articleDigitalMarketingUsEu: '/pages/articles/digital-marketing-us-eu'
};

const manifest = {};

for (const [key, route] of Object.entries(PAGE_ROUTES)) {
  manifest[route] = {};
  for (const lang of LANGS) {
    const page = global.BIZDAVAR_LOCALES[lang]?.pages?.[key];
    if (!page) continue;
    let ogRel = PAGE_OG[key] || DEFAULT_OG;
    if (/\.svg$/i.test(ogRel)) ogRel = DEFAULT_OG;
    manifest[route][lang] = {
      title: page.seoTitle || '',
      description: page.seoDescription || '',
      keywords: page.seoKeywords || '',
      ogImage: BASE + '/' + ogRel.replace(/^\//, ''),
      type: route.indexOf('/articles/') >= 0 ? 'article' : 'website'
    };
  }
}

const siteMeta = {
  base: BASE,
  siteName: 'Bizdavar Group',
  defaultOgImage: BASE + '/' + DEFAULT_OG.replace(/^\//, ''),
  twitterCard: 'summary_large_image',
  robots: 'index, follow, max-image-preview:large'
};

const body = '/** Auto-generated — run: node scripts/gen-seo-head.js */\n'
  + 'window.BIZDAVAR_SEO_SITE=' + JSON.stringify(siteMeta, null, 0) + ';\n'
  + 'window.BIZDAVAR_SEO_HEAD=' + JSON.stringify(manifest, null, 0) + ';\n';

fs.writeFileSync(OUT, body, 'utf8');
console.log('Wrote seo-head.js with', Object.keys(manifest).length, 'routes');

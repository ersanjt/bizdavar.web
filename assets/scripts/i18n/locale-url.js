/**
 * Locale URL helpers — fa at root; tr/en/ru/ar under /tr/ /en/ /ru/ /ar/
 * German exists only for /pages/fast (/de/pages/fast). Other German links fall back to English.
 * Primary: fa (Persian) · Secondary: tr · Then: en, ru, ar, de (fast only)
 */
(function () {
  var BASE = 'https://bizdavar.com';
  /** The motorcycle shop lives on its own host; see scripts/apply-moto-host.js. */
  var MOTO_BASE = 'https://moto.bizdavar.com';
  var DEFAULT = 'fa';
  var PREFIXED = { tr: true, en: true, ru: true, ar: true, de: true };
  var LOCALES = ['fa', 'tr', 'en', 'ru', 'ar', 'de'];

  function splitPath(pathname) {
    var p = pathname || '/';
    if (p.charAt(0) !== '/') p = '/' + p;
    p = p.replace(/\/+$/, '') || '/';
    var parts = p.split('/').filter(Boolean);
    if (parts.length && PREFIXED[parts[0]]) {
      return {
        locale: parts[0],
        path: '/' + parts.slice(1).join('/') || '/'
      };
    }
    return { locale: DEFAULT, path: p };
  }

  function normalizePagePath(pagePath) {
    if (!pagePath || pagePath === '/' || pagePath === './') return '/';
    var hashIdx = pagePath.indexOf('#');
    var hash = hashIdx >= 0 ? pagePath.slice(hashIdx) : '';
    var part = (hashIdx >= 0 ? pagePath.slice(0, hashIdx) : pagePath).replace(/^\//, '');

    if (part === '' || part === 'index' || part === 'index.html') return '/' + hash;

    var knownPages = {
      about: 1, services: 1, portfolio: 1, blog: 1, contact: 1, privacy: 1, 'speed-test': 1, tools: 1, 'whatsapp-link-generator': 1, 'website-speed-test': 1, 'what-is-my-ip': 1,
      'utm-builder': 1, 'tank-volume-calculator': 1, 'unit-converter': 1, fast: 1, 'custom-web-app': 1, 'field-tech': 1,
      vega: 1, prosense: 1, teltonika: 1, gamak: 1, 'digi-system': 1, teraoka: 1, 'liqui-moly': 1, 'auto-moto': 1, motorcycle: 1, 'car-parts': 1,
      'bz-diamond': 1, 'supplify-trade': 1, 'kaya-one': 1, 'asil-feed': 1, shop: 1, 'smm-turk': 1, 'fxguard-exchange': 1, biztejarat: 1, products: 1, biztab: 1, 'bizsanitizer-v5': 1,
      fxguard: 1, 'fxguard-accounting': 1, bizswap: 1
    };

    if (part.indexOf('pages/') === 0) {
      part = part.replace(/\.html$/, '');
    } else if (part.indexOf('articles/') === 0) {
      part = 'pages/' + part.replace(/\.html$/, '');
    } else {
      var stem = part.replace(/\.html$/, '').split('/').pop();
      if (knownPages[stem]) part = 'pages/' + stem;
      else if (part.indexOf('.') === -1 && knownPages[part.replace(/\.html$/, '')]) {
        part = 'pages/' + part.replace(/\.html$/, '');
      }
    }

    part = part.replace(/\.html$/, '');
    if (part === 'pages/index') return '/' + hash;
    return '/' + part + hash;
  }

  /** German HTML exists only for the Fast sales page. */
  function pageHasGerman(pagePath) {
    var norm = normalizePagePath(pagePath || '/');
    var cut = norm.indexOf('#');
    if (cut >= 0) norm = norm.slice(0, cut);
    cut = norm.indexOf('?');
    if (cut >= 0) norm = norm.slice(0, cut);
    return norm === '/pages/fast';
  }

  function prettyLocalePath(locale, pagePath) {
    if (locale === 'de' && !pageHasGerman(pagePath)) locale = 'en';
    var norm = normalizePagePath(pagePath);
    var hashIdx = norm.indexOf('#');
    var hash = hashIdx >= 0 ? norm.slice(hashIdx) : '';
    var base = hashIdx >= 0 ? norm.slice(0, hashIdx) : norm;

    if (!locale || locale === DEFAULT) {
      return (base === '/' ? '/' : base) + hash;
    }
    if (base === '/') return '/' + locale + '/' + hash.replace(/^#/, '#');
    return '/' + locale + base + hash;
  }

  /** Local python/static servers have no Apache rewrite — keep .html for in-page nav only. */
  function maybeDevHtml(rel) {
    try {
      if (typeof location === 'undefined') return rel;
      if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return rel;
    } catch (_) {
      return rel;
    }
    var hashIdx = rel.indexOf('#');
    var hash = hashIdx >= 0 ? rel.slice(hashIdx) : '';
    var base = hashIdx >= 0 ? rel.slice(0, hashIdx) : rel;
    var qIdx = base.indexOf('?');
    var query = qIdx >= 0 ? base.slice(qIdx) : '';
    base = qIdx >= 0 ? base.slice(0, qIdx) : base;
    if (!base || base === '/') return '/index.html' + query + hash;
    if (base.charAt(base.length - 1) === '/') return base + 'index.html' + query + hash;
    if (/\.[a-z0-9]+$/i.test(base)) return rel;
    return base + '.html' + query + hash;
  }

  function toLocalePath(locale, pagePath) {
    return maybeDevHtml(prettyLocalePath(locale, pagePath));
  }

  /** Pages that share a name with a folder (SKU pages live in /pages/motorcycle/); the server always appends the slash. */
  var DIRECTORY_PAGES = { '/pages/motorcycle': true };

  function toAbsolute(locale, pagePath) {
    var rel = prettyLocalePath(locale, pagePath);
    if (rel === '/') return BASE + '/';
    if (DIRECTORY_PAGES[normalizePagePath(pagePath)]) rel += '/';
    return (/^\/pages\/motorcycle(?:[/#?]|$)/.test(normalizePagePath(pagePath)) ? MOTO_BASE : BASE) + rel;
  }

  /** Global tools: language-only hreflang (any Arabic/English speaker, not one country) and English x-default. */
  var LANGUAGE_ONLY_HREFLANG = {
    '/pages/speed-test': true,
    '/pages/tools': true,
    '/pages/whatsapp-link-generator': true,
    '/pages/website-speed-test': true,
    '/pages/what-is-my-ip': true,
    '/pages/utm-builder': true,
    '/pages/tank-volume-calculator': true,
    '/pages/unit-converter': true
  };

  function hreflangUrls(pagePath) {
    if (LANGUAGE_ONLY_HREFLANG[normalizePagePath(pagePath).split('#')[0]]) {
      return {
        fa: toAbsolute('fa', pagePath),
        tr: toAbsolute('tr', pagePath),
        en: toAbsolute('en', pagePath),
        ru: toAbsolute('ru', pagePath),
        ar: toAbsolute('ar', pagePath),
        'x-default': toAbsolute('en', pagePath)
      };
    }
    var alts = {
      'fa-IR': toAbsolute('fa', pagePath),
      'tr-TR': toAbsolute('tr', pagePath),
      'en-US': toAbsolute('en', pagePath),
      'ru-RU': toAbsolute('ru', pagePath),
      'ar-AE': toAbsolute('ar', pagePath),
      'x-default': toAbsolute('fa', pagePath)
    };
    if (pageHasGerman(pagePath)) {
      var deUrl = toAbsolute('de', pagePath);
      alts['de-DE'] = deUrl;
      alts['de-AT'] = deUrl;
      alts['de-CH'] = deUrl;
    }
    if (normalizePagePath(pagePath).split('#')[0] === '/pages/gamak') {
      var arUrl = toAbsolute('ar', pagePath);
      alts.ar = arUrl;
      alts['ar-SA'] = arUrl;
      alts['ar-IQ'] = arUrl;
      alts['ar-LB'] = arUrl;
      alts['ar-SY'] = arUrl;
      alts['ar-JO'] = arUrl;
    }
    return alts;
  }

  function currentPagePath() {
    return splitPath(window.location.pathname).path;
  }

  function currentLocale() {
    return splitPath(window.location.pathname).locale;
  }

  function isPrefixedLocale() {
    return !!PREFIXED[splitPath(window.location.pathname).locale];
  }

  /** Skip geo redirects — crawlers must see the exact URL from sitemap/hreflang */
  function isSearchBot() {
    var ua = String(navigator.userAgent || '').toLowerCase();
    return /googlebot|google-inspectiontool|storebot-google|bingbot|slurp|duckduckbot|baiduspider|yandexbot|applebot|petalbot|facebot|facebookexternalhit|twitterbot|linkedinbot|semrushbot|ahrefsbot|mj12bot|dotbot|rogerbot|gptbot|chatgpt-user|claudebot|anthropic|perplexitybot|google-extended|bytespider|ccbot|cohere-ai|meta-externalagent|amazonbot|applebot-extended/i.test(ua);
  }

  function localizeCanonical(url, locale) {
    try {
      var u = new URL(url, BASE);
      var parsed = splitPath(u.pathname);
      return toAbsolute(locale || parsed.locale, parsed.path);
    } catch (_) {
      return url;
    }
  }

  window.BIZDAVAR_LOCALE_URL = {
    BASE: BASE,
    DEFAULT: DEFAULT,
    LOCALES: LOCALES,
    splitPath: splitPath,
    normalizePagePath: normalizePagePath,
    toLocalePath: toLocalePath,
    toAbsolute: toAbsolute,
    hreflangUrls: hreflangUrls,
    currentPagePath: currentPagePath,
    currentLocale: currentLocale,
    isPrefixedLocale: isPrefixedLocale,
    isSearchBot: isSearchBot,
    localizeCanonical: localizeCanonical
  };
})();

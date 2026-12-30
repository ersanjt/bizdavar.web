/**
 * Loads shared site scripts in one place — pages declare only their extras.
 *
 * Core slots (all optional, comma-separated paths under /assets/scripts/):
 *   data-after-config      — after site-config.js
 *   data-after-locales     — after locales.js
 *   data-after-seo         — after locale-seo.js
 *   data-after-page-i18n   — after page-i18n.js
 *   data-before-main       — after grids.js (*-page.js, lib/*)
 *   data-extra             — shorthand: *-page.js → before-main; else → after-page-i18n
 */
(function () {
  if (!window.__bizdavarImgFallback) {
    window.__bizdavarImgFallback = true;
    function isLocalPreview() {
      var host = location.hostname;
      return host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
    }

    function liveMediaUrl(src) {
      var value = String(src || '');
      var mediaPath = value;
      if (/^https?:\/\//i.test(value)) {
        try {
          var url = new URL(value);
          if (url.hostname !== 'localhost' && url.hostname !== '127.0.0.1' && url.hostname !== '[::1]') return '';
          mediaPath = url.pathname;
        } catch (err) {
          return '';
        }
      }
      if (mediaPath.indexOf('/media/') !== 0) return '';
      return 'https://bizdavar.com' + mediaPath;
    }

    function pointLocalMedia(node, attr) {
      if (!node || !node.getAttribute) return;
      var next = liveMediaUrl(node.getAttribute(attr));
      if (next) node.setAttribute(attr, next);
    }

    if (isLocalPreview()) {
      var mediaNodes = document.querySelectorAll('img[src*="/media/"], [data-src*="/media/"], [data-gallery-src*="/media/"]');
      for (var m = 0; m < mediaNodes.length; m++) {
        pointLocalMedia(mediaNodes[m], 'src');
        pointLocalMedia(mediaNodes[m], 'data-src');
        pointLocalMedia(mediaNodes[m], 'data-gallery-src');
      }
    }

    function onImgError(event) {
      var el = event.target;
      if (!el || el.tagName !== 'IMG') return;
      if (el.getAttribute('data-fallback-handled') === '1') return;
      if (isLocalPreview() && el.getAttribute('data-live-media') !== '1') {
        var live = liveMediaUrl(el.getAttribute('src') || el.src);
        if (live) {
          el.setAttribute('data-live-media', '1');
          el.src = live;
          return;
        }
      }
      var fb = el.getAttribute('data-fallback');
      function finish() {
        var emptySel = el.getAttribute('data-fallback-empty');
        if (emptySel) {
          var box = el.closest(emptySel);
          if (box) box.classList.add('owned-product-card__media--empty');
        }
        if (el.hasAttribute('data-fallback-broken')) el.classList.add('is-broken');
        if (el.hasAttribute('data-fallback-label')) {
          var span = document.createElement('span');
          span.className = 'client-item__name';
          span.textContent = el.getAttribute('alt') || '';
          if (el.parentNode) el.parentNode.replaceChild(span, el);
        }
      }
      if (fb) {
        var same = false;
        try { same = new URL(fb, document.baseURI).href === el.src; } catch (err) { same = false; }
        if (el.getAttribute('data-fallback-used') === '1' || same) {
          el.setAttribute('data-fallback-handled', '1');
          finish();
          return;
        }
        el.setAttribute('data-fallback-used', '1');
        if (el.hasAttribute('data-fallback-clear-srcset')) el.removeAttribute('srcset');
        el.src = fb;
        return;
      }
      el.setAttribute('data-fallback-handled', '1');
      if (el.hasAttribute('data-hide-broken')) {
        el.style.display = 'none';
        return;
      }
      if (el.hasAttribute('data-remove-broken')) {
        el.remove();
        return;
      }
      if (el.hasAttribute('data-fallback-label')) finish();
    }
    document.addEventListener('error', onImgError, true);
    function repairBrokenImages() {
      var nodes = document.querySelectorAll('img[data-fallback], img[data-hide-broken], img[data-remove-broken], img[data-fallback-label]');
      for (var i = 0; i < nodes.length; i++) {
        var img = nodes[i];
        if (img.complete && img.naturalWidth === 0) onImgError({ target: img });
      }
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', repairBrokenImages);
    repairBrokenImages();
  }

  var el = document.currentScript;
  if (!el) return;

  var BASE = '/assets/scripts/';
  var ASSET_VER = '20261230f';

  // Inline page boots run before deferred chain scripts; queue until bootstrap.js.
  window.bizdavarPageInit = window.bizdavarPageInit || function (fn) {
    if (typeof fn !== 'function') return;
    (window.__bizdavarBootQ = window.__bizdavarBootQ || []).push(fn);
  };
  window.bizdavarBootPage = window.bizdavarBootPage || function (opts) {
    (window.__bizdavarBootPageQ = window.__bizdavarBootPageQ || []).push(opts);
  };

  function split(name) {
    return (el.getAttribute(name) || '')
      .split(',')
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
  }

  var afterConfig = split('data-after-config');
  var afterLocales = split('data-after-locales');
  var afterSeo = split('data-after-seo');
  var afterPageI18n = split('data-after-page-i18n');
  var beforeMain = split('data-before-main');

  split('data-extra').forEach(function (p) {
    if (/-page\.js$/.test(p) || /^lib\//.test(p)) beforeMain.push(p);
    else afterPageI18n.push(p);
  });

  function localeFromPath() {
    var path = '';
    try { path = String(location.pathname || ''); } catch (_) {}
    var first = path.replace(/^\/+/, '').split('/')[0];
    if (first === 'tr' || first === 'en' || first === 'ru' || first === 'ar' || first === 'de') return first;
    return '';
  }
  var loc = (window.BIZDAVAR_LOCALE_URL && window.BIZDAVAR_LOCALE_URL.currentLocale)
    ? window.BIZDAVAR_LOCALE_URL.currentLocale()
    : (localeFromPath() || String(document.documentElement.lang || 'fa').slice(0, 2).toLowerCase());
  var isArticle = document.body && (
    document.body.getAttribute('data-page') === 'article' ||
    document.body.getAttribute('data-article')
  );
  var i18nPacks = [
    // One pack per language, built from locales-pages.js by scripts/build-locale-packs.js.
    /^(fa|tr|en|ru|ar)$/.test(loc) ? 'i18n/locales-pages.' + loc + '.js' : 'i18n/locales-pages.js',
    'i18n/locale-seo.js'
  ];
  // Russian and Arabic share one large pack; switching language navigates, so other locales never need it.
  if (loc === 'ru' || loc === 'ar') i18nPacks.push('i18n/locales-ru-ar.js');
  i18nPacks.push('i18n/blue-print-i18n.js');
  if (isArticle) {
    i18nPacks.push('i18n/articles-body-i18n.js');
    if (loc === 'ru' || loc === 'ar') i18nPacks.push('i18n/articles-body-ru-ar.js');
  }

  if (loc === 'ru' || loc === 'ar') i18nPacks.push('i18n/phrases.' + loc + '.js');

  if (document.querySelector('.am-pdp')) beforeMain.push('auto-moto-pdp.js');

  var chain = [
    'config/paths.js',
    'config/site-config.js',
    'config/blue-print-nav.js',
    'i18n/locale-url.js'
  ].concat(afterConfig, [
    'i18n/locales.js'
  ], afterLocales, i18nPacks, afterSeo, [
    'i18n/i18n.js',
    'i18n/page-i18n.js'
  ], afterPageI18n, [
    'components/page-shell.js',
    'components/biz-icons.js',
    'components/context.js',
    'components/chrome.js',
    'components/schema.js',
    'components/grids.js',
    'components/lead-track.js'
  ], beforeMain, [
    'main.js',
    'conversions.js',
    'premium.js',
    'nav-flow.js',
    'components/site-boot.js',
    'i18n/bootstrap.js'
  ]);

  document.write(chain.map(function (p) {
    return '<script defer src="' + BASE + p + '?v=' + ASSET_VER + '"><\/script>';
  }).join('\n'));

  // Web chat integration disabled pending provider-side token revocation.

})();

/* On shop.bizdavar.com "/" is the shop itself, so links to the company home page go to the main host. */
(function () {
  if (window.location.hostname !== 'shop.bizdavar.com') return;
  function toMainHost(event) {
    var a = event.target && event.target.closest ? event.target.closest('a[href]') : null;
    if (a && a.hostname === 'shop.bizdavar.com' && /^\/(?:(?:tr|en|ru|ar)\/?)?$/.test(a.pathname)) a.hostname = 'bizdavar.com';
  }
  ['pointerdown', 'focusin', 'click'].forEach(function (type) { document.addEventListener(type, toMainHost, true); });
})();

#!/usr/bin/env python3
"""
Shop product pages: remove the photo location and seller address that nobody verified, use one
delivery area in every language, and keep meta descriptions within the length Google shows.
Idempotent. build-auto-shops.js writes the same output for new pages.
"""
import glob, html, os, re
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
LOC = re.compile(r',"contentLocation":\{"@type":"Place","name":"[^"]*","address":\{[^{}]*\}\}')
SELLER = re.compile(r'("seller":\{"@type":"Organization","name":"[^"]*"),"address":\{[^{}]*\}\}')
AREA = re.compile(r'"areaServed":\{"@type":"Country","name":"Iran"\}')
DESC = re.compile(r'(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")([^"]*)(")')
KEYS = re.compile(r'(<meta name="keywords" content=")([^"]*)(")')
LIMIT = 160


def short(m):
    text = html.unescape(m[2])
    if len(text) <= LIMIT:
        return m[0]
    parts = re.split(r'(?<=[.؟!])\s+', text)
    out = parts[0]
    for p in parts[1:]:
        if len(out) + 1 + len(p) > LIMIT:
            break
        out += ' ' + p
    if len(out) > LIMIT:
        out = out[:LIMIT - 1].rsplit(' ', 1)[0].rstrip('،,.;: ') + '…'
    return m[1] + html.escape(out, quote=True).replace('&#x27;', "'") + m[3]


def keys(m):
    kept = [k for k in m[2].split(', ') if not re.search(r'[\u0600-\u06ff]', k)]
    return m[1] + ', '.join(dict.fromkeys(kept)) + m[3]


n = 0
for prefix in ('', 'tr/', 'en/', 'ru/', 'ar/'):
    for path in glob.glob(os.path.join(ROOT, prefix, 'pages/motorcycle/*.html')) + glob.glob(os.path.join(ROOT, prefix, 'pages/motorcycle.html')):
        old = t = open(path, encoding='utf-8', newline='').read()
        t = LOC.sub('', t)
        t = SELLER.sub(r'\1}', t)
        t = AREA.sub('"areaServed":"Worldwide"', t)
        t = t.replace('USD · İran teslim', 'USD · Uluslararası teslim')
        t = DESC.sub(short, t)
        if prefix in ('tr/', 'en/', 'ru/'):
            t = KEYS.sub(keys, t)
        if t != old:
            open(path, 'w', encoding='utf-8', newline='').write(t)
            n += 1
print(n, 'pages updated')

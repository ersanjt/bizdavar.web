#!/usr/bin/env python3
"""
Write the text that page scripts render into the static HTML, so crawlers that do not run
JavaScript (most AI assistants) can read it. The page scripts replace the same containers on load.

    python3 scripts/prerender-sections.py https://bizdavar.com [resolver-rule]

Needs Playwright. Only containers that are empty in the file and have an id are filled. Idempotent:
refresh a page by emptying its containers (data-prerendered marks them) - done here automatically.
Left out on purpose: portfolio and client lists, and the industrial supply pages.
"""
import asyncio, os, re, sys
from playwright.async_api import async_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
BASE = sys.argv[1].rstrip('/')
RULE = sys.argv[2] if len(sys.argv) > 2 else ''
PAGES = ['index', 'about', 'services', 'fast', 'motorcycle', 'products', 'contact', 'custom-web-app', 'shop',
         'field-tech', 'fxguard', 'fxguard-accounting', 'blog', 'ostrich-leather', 'tools']
LOCALES = ['', 'tr', 'en', 'ru', 'ar']
SKIP = {'homeClientsGrid', 'blogFilters', 'portfolioGrid', 'autoCategories', 'shopFilters', 'shopCount', 'blogCount',
        'intelVerifiedSources', 'intelExhibitions', 'intelSocialProof'}
MAX = 40000
EMPTY = re.compile(r'(<(div|ul|ol|section|nav|p|dl|tbody)\b[^>]*\bid="([^"]+)"[^>]*>)\s*(</\2>)')
FILLED = re.compile(r'(<(\w+)\b[^>]*?) data-prerendered="1"([^>]*>)<!--pr-->.*?<!--/pr-->', re.S)


async def grab(browser, url, locale, ids):
    ctx = await browser.new_context(viewport={'width': 1280, 'height': 900}, ignore_https_errors=bool(RULE))
    await ctx.add_init_script("try{localStorage.setItem('bizdavar_locale','%s');localStorage.setItem('bizdavar_locale_manual','1')}catch(e){}" % locale)
    for host in ('googletagmanager', 'ipwho', 'ipapi', 'ipify', 'cloudflareinsights'):
        await ctx.route(f'**/*{host}*/**', lambda r: r.abort())
    page = await ctx.new_page()
    await page.goto(url, wait_until='load', timeout=60000)
    await page.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}}")
    await page.wait_for_timeout(1800)
    got = await page.evaluate("""ids => {
      const out = {lang: document.documentElement.lang};
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el || !el.innerText.trim()) continue;
        const c = el.cloneNode(true);
        c.querySelectorAll('script,style,iframe,video,canvas').forEach(n => n.remove());
        c.querySelectorAll('[style]').forEach(n => n.removeAttribute('style'));
        c.querySelectorAll('img').forEach(n => { n.setAttribute('loading', 'lazy'); if (!n.getAttribute('src')) n.remove(); });
        out[id] = c.innerHTML.replace(/<!--\\/?pr-->/g, '').trim();
      }
      out._ld = [...document.querySelectorAll('script[type="application/ld+json"][id^="jsonld-"]')]
        .map(n => [n.id, n.textContent]);
      return out;
    }""", ids)
    await ctx.close()
    return got


async def main():
    async with async_playwright() as p:
        args = ['--no-sandbox'] + ([f'--host-resolver-rules={RULE}', '--no-proxy-server', '--ignore-certificate-errors'] if RULE else [])
        exe = os.environ.get('CHROME_PATH')
        browser = await p.chromium.launch(args=args, **({'executable_path': exe} if exe else {}))
        sem = asyncio.Semaphore(5)

        async def one(locale, name):
            rel = f'{locale}/' * bool(locale) + ('index.html' if name == 'index' else f'pages/{name}.html')
            path = os.path.join(ROOT, rel)
            if not os.path.exists(path):
                return
            raw = open(path, encoding='utf8', newline='').read()
            html = FILLED.sub(r'\1\3', raw)
            head, body = html[:html.find('<main')], html[html.find('<main'):]
            ids = [m[2] for m in EMPTY.findall(body) if m[2] not in SKIP]
            async with sem:
                got = await grab(browser, BASE + '/' + f'{locale}/' * bool(locale) + ('' if name == 'index' else f'pages/{name}'), locale or 'fa', ids)
            if not got['lang'].startswith(locale or 'fa'):
                print('SKIPPED, wrong language', rel, got['lang'])
                return
            n = 0

            def fill(m):
                nonlocal n
                text = got.get(m[3])
                if not text or len(text) > MAX or m[3] in SKIP:
                    return m[0]
                n += 1
                return f'{m[1][:-1]} data-prerendered="1"><!--pr-->{text}<!--/pr-->{m[4]}'
            # Same ids as the page scripts use, so they update these blocks instead of adding a second copy.
            for ident, data in got['_ld']:
                if f'id="{ident}"' not in raw:
                    tag = f'<script type="application/ld+json" id="{ident}">{data.replace("</", "<\\/")}</script>\n'
                    head = head.replace('</head>', tag + '</head>', 1)
            out = head + EMPTY.sub(fill, body)
            if out != raw:
                open(path, 'w', encoding='utf8', newline='').write(out)
            print(rel, f'{n}/{len(ids)} sections', f'{len(raw) // 1024} -> {len(out) // 1024} KB')

        await asyncio.gather(*(one(l, n) for l in LOCALES for n in PAGES))
        await browser.close()

asyncio.run(main())

"""Replace Persian fallback text in tr/en/ru HTML with the text visitors see.

Crawlers that do not run JavaScript read the static HTML, so each page is rendered
in Chromium and every Persian text node inside <main> takes the rendered wording
from the same place in the document. Nothing else in the file changes, and a node
is left alone when its place cannot be matched or it is still Persian.

    python -m http.server style server with extensionless URLs on --base, then:
    python scripts/bake-locale-text.py --base http://127.0.0.1:8765
"""
import argparse
import asyncio
import html
import re
from pathlib import Path

from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
PERSIAN = re.compile(r'[\u0600-\u06ff]')
NODES = r"""(root) => {
  const out = [];
  const walk = (el, path) => {
    const seen = {}; let texts = 0; // an id starts a new path
    for (const n of el.childNodes) {
      if (n.nodeType === 3) { const t = n.nodeValue.trim(); if (t) out.push([path + '|' + (texts++), t]); }
      else if (n.nodeType === 1 && !/^(SCRIPT|STYLE)$/.test(n.tagName)) {
        const k = n.tagName + (n.id ? '#' + n.id : '');
        seen[k] = (seen[k] || 0) + 1; walk(n, n.id ? '#' + n.id : path + '/' + k + seen[k]);
      }
    }
    out.push([path + '|count', String(el.childElementCount)]);
  };
  walk(root, ''); return out;
}"""

KEYED = r"""() => {
  const text = {}, faq = {}, main = document.querySelector('main');
  main.querySelectorAll('[data-i18n]').forEach((e) => { if (!e.childElementCount) text[e.dataset.i18n] = e.textContent.trim(); });
  main.querySelectorAll('div[id]').forEach((e) => {
    if (/faq/i.test(e.id) && e.children.length && [...e.children].every((c) => c.tagName === 'DETAILS')) faq[e.id] = e.innerHTML;
  });
  return { text, faq };
}"""


def pages():
    for lang in ('en', 'tr', 'ru'):
        for file in sorted((ROOT / lang).rglob('*.html')):
            if {'motorcycle', 'blue-print'} & set(file.parts):
                continue
            text = file.read_bytes().decode('utf-8')
            start, end = text.find('<main'), text.find('</main>')
            if start >= 0 and PERSIAN.search(re.sub(r'<[^>]+>', '', text[start:end])):
                yield file, text, start, end


async def main(base):
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(args=['--no-proxy-server'])
        context = await browser.new_context()
        host = base.split('//')[1]
        await context.route('**/*', lambda r: r.continue_() if host in r.request.url else r.abort())
        gate = asyncio.Semaphore(3)

        async def one(file, text, start, end):
            async with gate:
                url = base + '/' + file.relative_to(ROOT).as_posix().removesuffix('.html').removesuffix('index')
                tab = await context.new_page()
                await tab.goto(url, wait_until='load', timeout=60000)
                await tab.wait_for_timeout(2500)
                live = dict(await tab.evaluate('(' + NODES + ')(document.querySelector("main"))'))
                still = dict(await tab.evaluate(
                    '(src) => (' + NODES + ')(new DOMParser().parseFromString(src, "text/html").querySelector("main"))', text))
                keyed = await tab.evaluate(KEYED)
                await tab.close()
            swaps, clash = {}, set()
            for key, old in still.items():
                if key.endswith('|count') or not PERSIAN.search(old):
                    continue
                # Same place, and every ancestor holds the same number of elements.
                parts = key.split('|')[0].split('/')
                same = all(live.get('/'.join(parts[:i]) + '|count') == still.get('/'.join(parts[:i]) + '|count')
                           for i in range(1, len(parts) + 1))
                new = live.get(key)
                if not same or not new or PERSIAN.search(new):
                    continue
                if swaps.setdefault(old, new) != new:
                    clash.add(old)
            body, done = text[start:end], 0
            # FAQ lists are rebuilt by script with a different item count: take the whole list.
            for box, inner in keyed['faq'].items():
                found = re.search(r'(<div\b[^>]*\bid="' + re.escape(box) + r'"[^>]*>)((?:(?!<div\b|</div>).)*)(</div>)', body, re.S)
                if found and '<details' in found[2] and PERSIAN.search(found[2]) and not PERSIAN.search(inner):
                    body = body[:found.start(2)] + '\n' + inner.strip() + '\n' + body[found.end(2):]
                    done += 1

            def by_key(match):
                nonlocal done
                new = keyed['text'].get(match[3])
                if not PERSIAN.search(match[4]) or not new or PERSIAN.search(new):
                    return match[0]
                done += 1
                return match[1] + html.escape(new, quote=False) + match[5]

            body = re.sub(r'(<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(</\2>)', by_key, body)

            def put(match):
                nonlocal done
                raw = match[1]
                old = html.unescape(raw).strip()
                if old in clash or old not in swaps:
                    return match[0]
                done += 1
                lead, tail = raw[:len(raw) - len(raw.lstrip())], raw[len(raw.rstrip()):]
                return lead + html.escape(swaps[old], quote=False) + tail

            body = re.sub(r'(?<=>)([^<>]+)(?=<)', put, body)
            if done:
                file.write_bytes((text[:start] + body + text[end:]).encode('utf-8'))
            left = len(PERSIAN.findall(re.sub(r'<[^>]+>', '', re.sub(r'<script.*?</script>', '', body, flags=re.S))))
            print(f'{file.relative_to(ROOT)}: {done} replaced, {left} Persian letters left')

        await asyncio.gather(*(one(*p) for p in pages()))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--base', default='http://127.0.0.1:8765')
    asyncio.run(main(parser.parse_args().base.rstrip('/')))

"""Offline smoke tests for the deployed static entry pages, with no live requests."""
import json
import re
import os
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import unittest

ROOT = Path(os.environ.get('SITE_ROOT', '.')).resolve()
VERIFIED_MEDIA = set()
if os.environ.get('BIZDAVAR_MEDIA_REPORT'):
    report = json.loads(Path(os.environ['BIZDAVAR_MEDIA_REPORT']).read_text())
    if report.get('origin') != 'https://bizdavar.com':
        raise ValueError('Unexpected media origin')
    VERIFIED_MEDIA = set(report['files'])


def verified_server_media(asset_path):
    return (bool(re.fullmatch(r'/media/catalog/automoto/assets/[a-f0-9]{2}/bdv-am-[a-f0-9]{20}\.(?:jpe?g|png|webp|gif)', asset_path))
            and asset_path in VERIFIED_MEDIA)


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.assets = []
        self.has_title = False
        self.has_body = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.has_title |= tag == 'title'
        self.has_body |= tag == 'body'
        if tag in ('script', 'img', 'source', 'video', 'audio') and attrs.get('src'):
            self.assets.append(attrs['src'])
        if tag == 'link' and set(attrs.get('rel', '').split()) & {'stylesheet', 'icon', 'apple-touch-icon'} and attrs.get('href'):
            self.assets.append(attrs['href'])


class StaticSiteSmokeTests(unittest.TestCase):
    def test_home_document_exists(self):
        home = ROOT / 'index.html'
        self.assertTrue(home.is_file(), 'Build/deploy root must contain index.html')
        page = Page()
        page.feed(home.read_text(encoding='utf-8-sig'))
        self.assertTrue(page.has_title, 'Homepage must have a document title')
        self.assertTrue(page.has_body, 'Homepage must contain a body')

    def test_entrypage_local_assets_exist(self):
        pages = set(ROOT.glob('*.html'))
        for locale in ('en', 'fa', 'tr', 'ru', 'ar', 'de'):
            directory = ROOT / locale
            if directory.is_dir():
                pages.update(directory.rglob('*.html'))
        self.assertTrue(pages, 'No static entry pages found')
        missing = []
        for file in sorted(pages):
            page = Page()
            page.feed(file.read_text(encoding='utf-8-sig'))
            for value in page.assets:
                if any(marker in value for marker in ('<?', '{{', '${', '<%')):
                    continue
                url = urlsplit(value)
                if url.scheme or url.netloc or not url.path:
                    continue
                asset_path = unquote(url.path)
                target = (ROOT / asset_path.lstrip('/') if asset_path.startswith('/') else file.parent / asset_path).resolve()
                # Extensionless paths may be handled dynamically by the server.
                if not Path(asset_path).suffix:
                    continue
                # Only accept catalog images actually verified by the preceding
                # HTTPS audit in this same job; missing files still fail closed.
                if verified_server_media(asset_path):
                    continue
                if not target.is_relative_to(ROOT) or not target.is_file():
                    missing.append(f'{file.relative_to(ROOT)} -> {asset_path}')
        self.assertEqual(missing, [], 'Missing or escaping local assets:\n' + '\n'.join(missing[:40]))


if __name__ == '__main__':
    unittest.main()

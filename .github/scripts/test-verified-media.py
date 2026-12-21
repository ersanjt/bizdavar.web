"""The static smoke test must not silently skip server-managed images."""
import os
import importlib.util
import pathlib
import unittest

os.environ.pop('BIZDAVAR_MEDIA_REPORT', None)

path = pathlib.Path(__file__).with_name('site-smoke.py')
spec = importlib.util.spec_from_file_location('site_smoke', path)
smoke = importlib.util.module_from_spec(spec)
spec.loader.exec_module(smoke)


class VerifiedMediaTests(unittest.TestCase):
    def setUp(self):
        smoke.VERIFIED_MEDIA = set()
        self.image = '/media/catalog/automoto/assets/ab/bdv-am-' + 'a' * 20 + '.jpg'

    def test_unverified_catalog_image_is_not_accepted(self):
        self.assertFalse(smoke.verified_server_media(self.image))

    def test_verified_catalog_image_is_accepted(self):
        smoke.VERIFIED_MEDIA.add(self.image)
        self.assertTrue(smoke.verified_server_media(self.image))

    def test_report_cannot_exempt_an_unrelated_missing_file(self):
        smoke.VERIFIED_MEDIA.add('/assets/missing.js')
        self.assertFalse(smoke.verified_server_media('/assets/missing.js'))


if __name__ == '__main__':
    unittest.main()

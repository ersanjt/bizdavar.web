"""Guard asset-audit coverage while excluding authoring download destinations."""
import pathlib
import shutil
import subprocess
import tempfile
import unittest

SOURCE = pathlib.Path(__file__).resolve().parents[2] / 'scripts' / 'audit-assets.js'


class AssetAuditTests(unittest.TestCase):
    def run_audit(self, files):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            (root / 'scripts').mkdir()
            shutil.copyfile(SOURCE, root / 'scripts' / 'audit-assets.js')
            for name, value in files.items():
                target = root / name
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(value)
            return subprocess.run(['node', str(root / 'scripts' / 'audit-assets.js')],
                                  capture_output=True, text=True)

    def test_missing_image_used_by_html_fails(self):
        result = self.run_audit({'index.html': '<img src="assets/images/missing.webp">'})
        self.assertNotEqual(result.returncode, 0)
        self.assertIn('MISSING assets/images/missing.webp', result.stdout)

    def test_missing_image_used_by_runtime_script_fails(self):
        result = self.run_audit({'assets/scripts/site.js': 'const image = "assets/images/missing.webp";'})
        self.assertNotEqual(result.returncode, 0)

    def test_future_download_destination_is_not_a_runtime_reference(self):
        result = self.run_audit({'scripts/download-images.js': 'const file = "assets/images/future.webp";'})
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)

    def test_existing_image_passes(self):
        result = self.run_audit({'index.html': '<img src="assets/images/ok.webp">',
                                 'assets/images/ok.webp': 'test image fixture'})
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == '__main__':
    unittest.main()

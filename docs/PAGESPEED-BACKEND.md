# PageSpeed backend (Bizdavar cPanel)

The browser sends a same-origin JSON POST to `/api/pagespeed.php`. PHP sends the request only to the fixed Google PageSpeed HTTPS endpoint, with the credential in an HTTP header. The external website URL is never fetched by PHP. A private SQLite cache retains a maximum of 32 reports for 15 minutes (each response is capped at 4 MiB). Uncached calls are limited to one concurrent call, three per client per ten minutes, 24 per hour and 120 per rolling day. These are initial conservative values for the shared five-worker PHP-FPM pool, not a guarantee against denial of service. The origin check is not authentication; configure Cloudflare rate limiting for this path if required. Reports are not indexed or cached by clients.

## Production prerequisites
- PHP 8.2 FPM as `bizdavar`, cURL with HTTPS/CA trust, PDO SQLite and a working verified real client address.
- A new Google API key restricted to PageSpeed Insights API and the confirmed outgoing IPv4 of this server.
- Directory `/home/bizdavar/.pagespeed-data`, owned by `bizdavar`, permissions 0700. Secret file `google.key`, owner bizdavar, permissions 0600. No credential in Git, deploy scripts, public webroot or logs.
- Confirm Google accepts the key via X-Goog-Api-Key from the production server. Test the endpoint using the website UI and repeat for a cache hit. Test 405, 403, 400 and 429 behavior. If it fails the frontend already links to the official PageSpeed report.
- Revoke disclosed and unused keys, including the historical browser key once migration is verified or temporary loss of integrated reports is accepted. Do not suppress active credential detections. A revoked-history fingerprint requires documented verification, exact scope and review.
- If content from the site is copied from an immutable browser cache, the speed-test pages load the new versioned site-loader script which in turn loads the updated tools bundle.

Run `php scripts/pagespeed-test.php` before release. CI does not make quota-bearing requests to Google or contain production credentials.

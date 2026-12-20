# RĀZ / راز – Bizdavar self-host candidate

Target: https://bizdavar.com/games/spy/ (English), /fa, /tr, /ru.
Apache/cPanel + PHP 8.1+ with PDO SQLite. No cloud database, no Node process, no API key.
The game directory is isolated from BizHub CRM. **Do not deploy this candidate before CI, review and PHP/host smoke tests pass.**

## Database design
- /home/bizdavar/.raz-data/rooms.sqlite3 — outside public_html; directory 0700, file 0600. WAL mode; atomic write transactions; 12-hour room expiry.
- /home/bizdavar/.raz-data/rate.key — generated on the server, never checked into Git. Used to hash anonymized rate-limit buckets, not player authentication.
- Room invites are random 8-character codes; high-entropy per-player tokens are hashed on disk. Only the requesting player's role and (if civilian) word are returned before reveal.
- Expired records are cleaned when a room is created/joined; for guaranteed physical removal during inactivity, schedule a daily DELETE by expiry as the account owner. Do not put backups or DB inside public_html.
- Do not copy the live D1 rooms into this deployment; they are short-lived sessions. Existing public version stays separate until cutover.
- Rate limiting uses REMOTE_ADDR; if a trusted proxy is configured to restore original client IP, verify it before exposing public multiplayer. Add edge rate-limits/WAF for rooms.php and verify capacity.

## Safe deployment gate (WHM root, after review)
1. Check the actual PHP web handler and CLI: PHP >=8.1, PDO SQLite available, cPanel web PHP runs as bizdavar. Verify actual document root. Do not make any changes if they differ.
2. Make a backup of existing website/app and ensure the PR is approved and merged through the required Engineering gate.
3. Run the CLI initializer as the cPanel account: `sudo -u bizdavar -- php /home/bizdavar/repositories/bizdavar.web/scripts/raz-install.php /home/bizdavar/.raz-data`. If sudo isn't available, use the server's documented account-switch mechanism. Check ownership and restrictive modes; do not set 777.
4. Deploy via the existing approved cPanel routine. Verify /games/spy/, /fa, /tr and /ru, manifest scope, API POST-only/no-cache, no public access to the DB. Do not restart unrelated services solely for this game.
5. Run `node scripts/raz-smoke.mjs https://bizdavar.com/games/spy/` from a trusted machine (creates one short-lived test room, no real user data). Test three different real phones, language switching, offline reload, installation and reconnect. Load-test on staging before marketing.
6. After validation, use canonical URL, sitemap and Tools page links on Bizdavar; submit sitemap in Search Console. D1 app can remain as fallback until verified.

## Review fixes (v10)
- State authentication before acquiring a write lock; 15-second heartbeat, host recovery after 90 seconds and automatic 120-second voting timeout.
- Create/join retry tokens are hashed server-side, duplicate nicknames are rejected, and word pool resets avoid an immediate repeat.
- HTTPS and canonical hostname are enforced in the game directory; service worker removes transfer/content encoding and length from decoded cached assets.
- CI fixture/router are loopback-only and kept under scripts; runtime test is required before merge.
- Confirm Apache mod_remoteip trusts only actual proxy CIDRs and restores real client addresses; the application never trusts arbitrary forwarded headers. If this cannot be verified, configure a WAF and do not open anonymous online play to the public.

## Review fixes (v11)
- Invalid or expired join codes now consume the anonymous join limit before lookup.
- Pending join retries persist across tab closure for up to 12 hours, scoped to the invitation code; local rendering no longer hides online help.

## Search discovery
After all public locale URLs return 200 and pass smoke tests, submit https://bizdavar.com/sitemap.xml in the verified Bizdavar Search Console property. Use URL Inspection and request indexing for each of the four canonical game URLs; monitor indexing and Search performance. Do not submit invitation URLs. No index or ranking guarantee.

## v14 identity isolation
Pending joins are scoped to invitation plus nickname. A mismatched nickname with an existing retry token is rejected by the server; use the original nickname to recover a pending membership. Separate players should use separate browser profiles/devices.

## v15 nickname normalization
Browser normalizes nicknames (control characters, trim, NFC) once before generating pending retry keys and sending the same normalized name to the server. Direct API callers should use the identical name when retrying.

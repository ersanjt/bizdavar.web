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

## v16 results and analytics
Before deploying v16, rerun the idempotent CLI installer as bizdavar to create aggregate tables; back up SQLite using the SQLite online backup API, not a raw copy during writes. Deploy game assets and admin/raz.* plus the protected /api/raz/stats route; never deploy test scripts. Clear only relevant nginx/Cloudflare cache entries; verify sw.js has no immutable Cache-Control. Test with a separate private room; prevent automatic main deployment from removing the isolated game until the PR is merged.
Results: local shared vote selects exactly K suspects; online tally requires at least half the players to vote, ranks by vote counts, and awards spies the win if a spy escapes or the cutoff is tied. With insufficient votes, no verdict; all spy identities and words are shown to all participants in result phase, with a 12-second server-enforced delay before next round.
Owner report: https://bizdavar.com/admin/raz.html (existing BizHub admin session and MFA required; /api/raz/stats returns only aggregates). Metrics count page views, room creations, joins, started and finished rounds and seats; not unique users, not registrations. Local browser reports are best effort, respect DNT/GPC and can be manipulated; online metrics are server-authoritative. No persistent visitor identifier or nickname/email in aggregates. Deduplication IDs expire after a day; keyed rate-limit buckets are short-lived. No historical backfill. No public player accounts implemented.

## v17 room experience
Room title (optional, max 48 Unicode characters server-side; host can rename in lobby) is public to members only and stored with temporary room state. Historic rooms without title show a localized default. The HUD shows room title, players, spies, round, time, difficulty, category and phase. Original synthesized instrumental music uses Web Audio, no external files or subscriptions, and is opt-in; sound effects can be disabled. Local result uses a shared celebration; online personal win/loss effects depend on the revealed role. Reduced-motion preferences are respected. Fonts are self-hosted under games/spy/fonts with OFL notices (Vazirmatn, Estedad, Inter from existing site assets and Manrope from Google Fonts).

## v18 — signature audio and icon system
Three original eight-bar scores (Midnight, Bazaar, Pulse) written for RĀZ, using in-browser synthesis with layered melody, bass, harmony, plucked voices and percussion. No recorded samples, external music library, fees, or network calls. Music remains opt-in; effects can be muted independently. Switching tracks fades the old mix and backgrounding stops it. Custom geometric symbols for local/online modes, categories, sealed roles, spies, citizens and verdicts, plus a tile-inspired visual treatment. Service worker v18 precaches the exact versioned assets and experience script.

## v19 — Bizdavar Play platform candidate
Guest play remains free. Optional username/password accounts, seven-day Secure/HttpOnly/SameSite=Strict session, one-time high-entropy recovery code instead of email, private history (last 50), optional public pseudonymous leaderboard, permanent account deletion. Account tables in the private game SQLite, no reuse of CRM authentication. Sign in before create/join to bind the online seat; guest/local results not assigned to accounts. 10 points for a win, 2 for a loss, only when all seats cast votes, capped at 100 per UTC day. Private rooms allow collusion; this is casual scoring, not verified competitive rankings. New games can share account/results tables by game identifier. No real prizes, payment or email required. Back up SQLite, run the updated installer before publishing, run the isolated account test (never against production), then public smoke. Validate actual HTTPS cookie and deletion on mobile, review privacy and abuse controls before worldwide rollout. Mafia is an upcoming game placeholder, not a playable release.

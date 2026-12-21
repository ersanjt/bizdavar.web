# Bizdavar Play v24 — online arena
All four additional games use the existing Play account, private SQLite database and HTTPS origin. The original one-phone game modes remain available for guests. RĀZ retains its existing online engine.

## Modes
- Mafia: 5–16 joined players, cryptographically shuffled roles, private night moves and investigation, timed discussion, private votes, final reveal, maximum 12 cycles.
- Brain Arena: 2–16 individual players, five server-selected questions with randomized answer order, 25-second question windows and score reveal. Answers cannot be submitted twice. The question bank is shared with local play; this is not proctored competition.
- Charades: 4–16 players, shuffled two teams, six turns, private actor prompt, exact normalized multilingual teammate guesses. Use an external video call for acting. No video, chat or audio collection.
- Truth or Dare: 2–16 players, private turn ownership, safe curated prompts, every challenge can be skipped. Use an external voice call for responses. Nothing spoken is collected.

## Profiles and competitions
Personal per-game history and points, global casual leaderboard and a weekly standings board (UTC Monday reset by query). Scores come from completed online RĀZ, Mafia and Quiz matches, with shared daily point cap; timeouts or abandoned matches do not earn Arena points. Mime and Truth have in-room results/history but no ranking points. No prize money or anti-collusion guarantees. Public rank is opt-in. Weekly standings are not a scheduled knockout bracket or real-money tournament.

## Privacy and authorization
POST JSON same-origin HTTPS, account session, bounded body, per-account rate, opaque per-room seats, room membership, host controls, private answers/roles, stale action revisions and SQLite writer transaction. Private room codes can be shared by the owner or via social invitation; public listing is explicit. Blocking prevents joining a new shared room; it does not eject players already in a room. Retained room state expires after 12 hours; an owner deletion deletes owned rooms. A deleted non-owner's prior room state may remain until expiry; further active play is terminated when another participant requests state. Account history and social records are removed by existing account deletion. No text chat or push notifications. A disconnected player's timer may advance on the next request. Public room discovery is not an automated queue.

## Release
Use the existing scripts/deploy-play.sh only on a tested main commit; this archives only games/spy, games/play and the installer. Back up existing SQLite data before additive schema migration. Verify PHP lint, unit and HTTP integration tests, and 24 localized pages. No global cPanel config changes. Do not bypass main's required security checks. On production, test separate mobile browsers with signed-in accounts and real network latency.

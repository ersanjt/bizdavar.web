# Bizdavar Play: shared social layer (version 23)

The game catalog and RĀZ share the existing account session, with optional nicknames and six character avatars. The account handle remains the unique identity; the display nickname need not be unique. No new provider, paid service or database server is required.

## Data and deployment
Run the existing scripts/raz-install.php against the private RAZ data directory as the site account before publishing. The social schema is additive in rooms.sqlite3; existing accounts, Google identities, scores and room data are retained. Back up the database with SQLite online backup before migration. Do not put the database or OAuth configuration inside public_html. The SQL trigger cleans up social relationships and invitations when an account is deleted.

## Social API
POST JSON to /spy/social.php on play.bizdavar.com, same-origin HTTPS, existing account cookie required. Discovery and rankings are separately opt-in. Presence expires after 90 seconds; browser heartbeat is 25 seconds while visible. Contacts are mutual on acceptance. Blocks hide discovery and prevent new invitations; they do not eject users from an existing shared game or group. One persistent group per account, up to eight members; the owner may disband it. Invitations expire after ten minutes and only the intended recipient may accept. Room publication requires proof of hosting an authenticated RĀZ lobby. Publishing exposes its existing join code to signed-in players; unpublishing does not invalidate a code already shared. Joining still follows RĀZ's normal flow. The quick-join action suggests open RĀZ lobbies, preferring the current language.

Scores are read exclusively from existing recorded online RĀZ results; the client cannot award itself points. Rankings are casual, not a fraud-resistant competitive league. Other games currently remain local, with no ranked score submissions or online teams. Groups are shared social rosters, not a team-versus-team engine. No direct messaging, background push notifications, automatic queue assignment or cloud voice/video service is included.

## Checks
Run the RAZ CI integration suite, including scripts/raz-social-test.mjs, and the Play UI checks. Before production, verify the server migration and two independent signed-in mobile devices in a fresh test room.

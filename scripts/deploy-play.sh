#!/usr/bin/env bash
# Narrow, explicit Bizdavar Play deployment. No reset, global rsync or service restart.
set -Eeuo pipefail
umask 077
REPO=/home/bizdavar/repositories/bizdavar.web
WEB=/home/bizdavar/public_html
DATA=/home/bizdavar/.raz-data
PHP=/opt/cpanel/ea-php82/root/usr/bin/php
SHA="${1:?Expected main commit SHA}"
[[ "$SHA" =~ ^[a-f0-9]{40}$ && $(id -u) == 0 ]]
test -d "$WEB" && test -x "$PHP" && test -f "$DATA/rooms.sqlite3"
test ! -L "$WEB/games" && test ! -L "$DATA"
exec 9>/root/.bizdavar-play-deploy.lock
flock -n 9
g() { git -c safe.directory="$REPO" -C "$REPO" "$@"; }
g fetch origin main
test "$(g rev-parse origin/main)" = "$SHA"
STAGE=$(mktemp -d /home/bizdavar/.play-stage.XXXXXX)
BACKUP=$(mktemp -d /home/bizdavar/.play-backup.XXXXXX)
chown bizdavar:bizdavar "$STAGE" "$BACKUP"
chmod 700 "$STAGE" "$BACKUP"
echo "Release $SHA; backup $BACKUP"
g archive "$SHA" games/spy games/play scripts/raz-install.php | tar -x -C "$STAGE"
chown -R bizdavar:bizdavar "$STAGE"
for f in "$STAGE"/games/spy/*.php; do "$PHP" -l "$f"; done
for f in "$STAGE"/games/spy/*.js "$STAGE"/games/play/*.js; do node --check "$f"; done
runuser -u bizdavar -- "$PHP" -r '
umask(0077);
$s=new SQLite3($argv[1],SQLITE3_OPEN_READONLY);
$s->busyTimeout(5000);
$d=new SQLite3($argv[2]);
if(!$s->backup($d)||$d->querySingle("PRAGMA integrity_check")!=="ok")exit(1);
echo "SQLite backup OK\n";
' "$DATA/rooms.sqlite3" "$BACKUP/rooms.sqlite3"
chmod 600 "$BACKUP/rooms.sqlite3"
runuser -u bizdavar -- "$PHP" "$STAGE/scripts/raz-install.php" "$DATA"
runuser -u bizdavar -- "$PHP" -r '
$db=new PDO("sqlite:".$argv[1]."/rooms.sqlite3",null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
foreach(["play_users","social_profiles","social_friends","social_invites","social_rate","arena_rooms","arena_rate"] as $t) {$db->query("SELECT 1 FROM ".$t." LIMIT 1");}
if($db->query("PRAGMA quick_check")->fetchColumn()!=="ok")exit(1);
echo "Play database schema and integrity OK\n";
' "$DATA"
install -d -m 755 -o bizdavar -g bizdavar "$WEB/games"
for dir in spy play; do
  test ! -L "$WEB/games/$dir"
  find "$STAGE/games/$dir" -type d -exec chmod 755 {} +
  find "$STAGE/games/$dir" -type f -exec chmod 644 {} +
done
PUBLISHED=()
rollback() {
  local code=$?
  if [[ "$code" != 0 ]]; then
    for dir in "${PUBLISHED[@]}"; do
      if [[ -d "$WEB/games/$dir" ]]; then mv "$WEB/games/$dir" "$BACKUP/failed-$dir"; fi
      if [[ -d "$BACKUP/$dir" ]]; then mv -T "$BACKUP/$dir" "$WEB/games/$dir"; fi
    done
    echo "Publication failed; previous game files restored when present. Database migration is additive. Backup: $BACKUP" >&2
  fi
}
trap rollback EXIT
for dir in spy play; do
  if [[ -d "$WEB/games/$dir" ]]; then mv "$WEB/games/$dir" "$BACKUP/$dir"; fi
  PUBLISHED+=("$dir")
  mv -T "$STAGE/games/$dir" "$WEB/games/$dir"
done
# Fresh query strings avoid cached HTML. Loopback fallback checks origin without bypassing TLS on the public URL.
check_page() {
  local path="$1" marker="$2" body="$STAGE/check.html"
  if curl -fsSL --max-time 25 "https://bizdavar.com${path}?release=$SHA" -o "$body" && grep -Fq "$marker" "$body"; then
    echo "PUBLIC PASS $path"
  elif curl -kfsS --max-time 15 --resolve bizdavar.com:443:127.0.0.1 "https://bizdavar.com${path}?release=$SHA" -o "$body" && grep -Fq "$marker" "$body"; then
    echo "ORIGIN PASS $path (public cache needs review)"
  else
    echo "Verification failed: $path" >&2; return 1
  fi
}
for lang in '' fa tr ru; do
  check_page "/games/spy/$lang" 'account.js?v=25'
  check_page "/games/spy/$lang" 'characters.js?v=25'
done
for game in '' mafia/ mime/ quiz/ truth/; do
  for lang in '' fa/ tr/ ru/; do
    if [[ -n "$game" ]]; then check_page "/games/play/$game$lang" 'arena-ui.js?v=25'; else check_page "/games/play/$game$lang" 'social.js?v=25'; fi
  done
done
check_page "/games/play/" 'characters.js?v=25'
curl -fsS --max-time 25 -H 'Origin: https://bizdavar.com' -H 'Content-Type: application/json' --data '{"action":"me"}' "https://bizdavar.com/games/spy/account.php?release=$SHA" >"$STAGE/account.json"
"$PHP" -r '$r=json_decode(file_get_contents($argv[1]),true);if(!is_array($r)||!array_key_exists("user",$r)||$r["user"]!==null)exit(1);echo "ACCOUNT API PASS\n";' "$STAGE/account.json"
# Add URLs to existing sitemap without replacing unrelated site entries.
if [[ -f "$WEB/sitemap.xml" && ! -L "$WEB/sitemap.xml" ]]; then
  cp -p "$WEB/sitemap.xml" "$BACKUP/sitemap.xml"
  python3 - "$WEB/sitemap.xml" "$WEB/games/play/sitemap.xml" "$STAGE/sitemap.xml" <<'PY'
import sys, xml.etree.ElementTree as E
from pathlib import Path
p,game,out=map(Path,sys.argv[1:])
text=p.read_text(encoding='utf-8')
ns='{http://www.sitemaps.org/schemas/sitemap/0.9}'
root=E.fromstring(text)
assert root.tag==ns+'urlset' and '</urlset>' in text
existing={x.text for x in root.iter(ns+'loc')}
new=[x.text for x in E.parse(game).getroot().iter(ns+'loc')]
new += ['https://bizdavar.com/games/spy/'+l for l in ('','fa','tr','ru')]
missing=[u for u in dict.fromkeys(new) if u not in existing]
result=text.replace('</urlset>', ''.join('  <url><loc>'+u+'</loc></url>\n' for u in missing)+'</urlset>')
E.fromstring(result)
out.write_text(result,encoding='utf-8')
print('Sitemap added:',len(missing))
PY
  chown bizdavar:bizdavar "$STAGE/sitemap.xml"; chmod 644 "$STAGE/sitemap.xml"
  mv -f "$STAGE/sitemap.xml" "$WEB/sitemap.xml"
fi
trap - EXIT
echo "BIZDAVAR PLAY V25 DEPLOYED: $SHA"
echo "Private backup: $BACKUP"


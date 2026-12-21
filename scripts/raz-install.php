<?php
// CLI-only initialization, run as the cPanel account (not root).
declare(strict_types=1);
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
if(!extension_loaded('pdo_sqlite')){fwrite(STDERR,"pdo_sqlite required\n");exit(1);}
$dir=$argv[1]??'';
if($dir!=='/home/bizdavar/.raz-data'){fwrite(STDERR,"Usage: php raz-install.php /home/bizdavar/.raz-data\n");exit(1);}
umask(0077);
if(!is_dir($dir)&&!mkdir($dir,0700,true))throw new RuntimeException('Cannot create data directory');
if(is_link($dir)||is_link($dir.'/rooms.sqlite3')||is_link($dir.'/rate.key'))throw new RuntimeException('Symlink not allowed');
chmod($dir,0700);
if(!file_exists($dir.'/rate.key')){file_put_contents($dir.'/rate.key',random_bytes(32),LOCK_EX);chmod($dir.'/rate.key',0600);}
$db=new PDO('sqlite:'.$dir.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
$db->exec('PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,data TEXT NOT NULL,expires INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS rooms_expires ON rooms(expires); CREATE TABLE IF NOT EXISTS limits(bucket TEXT NOT NULL,window INTEGER NOT NULL,hits INTEGER NOT NULL,PRIMARY KEY(bucket,window)); CREATE INDEX IF NOT EXISTS limits_window ON limits(window); CREATE TABLE IF NOT EXISTS create_requests(auth TEXT PRIMARY KEY,code TEXT NOT NULL); CREATE INDEX IF NOT EXISTS create_requests_code ON create_requests(code); CREATE TABLE IF NOT EXISTS raz_daily(day TEXT NOT NULL,mode TEXT NOT NULL,event TEXT NOT NULL,lang TEXT NOT NULL,difficulty TEXT NOT NULL,category TEXT NOT NULL,winner TEXT NOT NULL,total INTEGER NOT NULL,player_seats INTEGER NOT NULL,PRIMARY KEY(day,mode,event,lang,difficulty,category,winner)); CREATE TABLE IF NOT EXISTS raz_event_dedupe(id TEXT PRIMARY KEY,expires INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS raz_event_expires ON raz_event_dedupe(expires);');
chmod($dir.'/rooms.sqlite3',0600);
echo "RAZ SQLite ready (outside public_html)\n";

require_once __DIR__.'/../games/spy/play-lib.php';
play_schema($db);

<?php
// Creates isolated CI fixture, never runs on production.
if(PHP_SAPI!=='cli')exit(1);
$dir=$argv[1]??'';if(!$dir||!str_starts_with($dir,sys_get_temp_dir().DIRECTORY_SEPARATOR))exit(1);
umask(0077);mkdir($dir,0700,true);file_put_contents($dir.'/rate.key',random_bytes(32));
$db=new PDO('sqlite:'.$dir.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
$db->exec('PRAGMA journal_mode=WAL; CREATE TABLE rooms(code TEXT PRIMARY KEY,data TEXT NOT NULL,expires INTEGER NOT NULL); CREATE INDEX rooms_expires ON rooms(expires); CREATE TABLE limits(bucket TEXT NOT NULL,window INTEGER NOT NULL,hits INTEGER NOT NULL,PRIMARY KEY(bucket,window)); CREATE TABLE create_requests(auth TEXT PRIMARY KEY,code TEXT NOT NULL); CREATE INDEX create_requests_code ON create_requests(code); CREATE TABLE IF NOT EXISTS raz_daily(day TEXT NOT NULL,mode TEXT NOT NULL,event TEXT NOT NULL,lang TEXT NOT NULL,difficulty TEXT NOT NULL,category TEXT NOT NULL,winner TEXT NOT NULL,total INTEGER NOT NULL,player_seats INTEGER NOT NULL,PRIMARY KEY(day,mode,event,lang,difficulty,category,winner)); CREATE TABLE IF NOT EXISTS raz_event_dedupe(id TEXT PRIMARY KEY,expires INTEGER NOT NULL); CREATE INDEX IF NOT EXISTS raz_event_expires ON raz_event_dedupe(expires);');

require_once __DIR__.'/../games/spy/play-lib.php';
play_schema($db);

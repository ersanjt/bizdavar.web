<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Robots-Tag: noindex, nofollow');
header('X-Content-Type-Options: nosniff');
ini_set('display_errors','0');
require_once __DIR__.'/origin-lib.php';
require_once __DIR__.'/metrics-lib.php';
function stop(int $code): void {http_response_code($code);echo '{}';exit;}
if(($_SERVER['HTTPS']??'')!=='on'&&(int)($_SERVER['SERVER_PORT']??0)!==443)stop(403);
if(($_SERVER['REQUEST_METHOD']??'')!=='POST')stop(405);
if(!play_origin_ok())stop(403);
if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)stop(415);
if(($_SERVER['HTTP_SEC_GPC']??'')==='1'||($_SERVER['HTTP_DNT']??'')==='1')stop(204);
try{
    $raw=file_get_contents('php://input',false,null,0,1025);if($raw===false||strlen($raw)>1024)stop(413);
    $b=json_decode($raw,true,8,JSON_THROW_ON_ERROR);if(!is_array($b))stop(400);
    $event=$b['event']??null;$id=$b['id']??null;$lang=raz_language($b['language']??null);
    if(!in_array($event,['view','started','finished'],true)||!is_string($id)||!preg_match('/^[a-f0-9]{32}$/D',$id)||$lang==='unknown')stop(400);
    $players=$b['players']??0;$winner=$b['winner']??'none';$cfg=[];
    if($event==='view'){$players=0;$winner='none';}
    else{
        if(!is_int($players)||$players<3||$players>30)stop(400);
        $difficulty=$b['difficulty']??null;$category=$b['category']??null;
        if(!in_array($difficulty,['mixed','easy','medium','hard'],true)||!in_array($category,['all','food','animals','places','objects','nature','science','sports','culture'],true))stop(400);
        $cfg=['difficulty'=>$difficulty,'category'=>$category];
        if($event==='started')$winner='none';elseif(!in_array($winner,['civilians','spies','undecided'],true))stop(400);
    }
    $root=realpath($_SERVER['DOCUMENT_ROOT']??'');$dir=$root?realpath(getenv('RAZ_DATA_DIR')?:dirname($root).'/.raz-data'):false;
    if(!$root||!$dir||$dir===$root||str_starts_with($dir,$root.DIRECTORY_SEPARATOR)||is_link($dir.'/rooms.sqlite3')||!is_file($dir.'/rooms.sqlite3'))stop(503);
    $key=file_get_contents($dir.'/rate.key');if($key===false||strlen($key)<32)stop(503);
    umask(0077);$db=new PDO('sqlite:'.$dir.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('PRAGMA busy_timeout=1000');
    $db->exec('BEGIN IMMEDIATE');$window=intdiv(time(),60);
    foreach([[hash_hmac('sha256',($_SERVER['REMOTE_ADDR']??'unknown').'|metrics',$key),120],['raz-metrics-global',5000]] as [$bucket,$limit]){
      $q=$db->prepare('INSERT INTO limits(bucket,window,hits) VALUES(?,?,1) ON CONFLICT(bucket,window) DO UPDATE SET hits=hits+1');$q->execute([$bucket,$window]);
      $q=$db->prepare('SELECT hits FROM limits WHERE bucket=? AND window=?');$q->execute([$bucket,$window]);
      if((int)$q->fetchColumn()>$limit){$db->exec('COMMIT');stop(429);}
    }
    $q=$db->prepare('DELETE FROM limits WHERE window<?');$q->execute([$window-10]);
    $q=$db->prepare('DELETE FROM raz_event_dedupe WHERE expires<?');$q->execute([time()]);
    $q=$db->prepare('INSERT OR IGNORE INTO raz_event_dedupe(id,expires) VALUES(?,?)');$q->execute([$id,time()+86400]);
    if($q->rowCount())raz_metric($db,$event==='view'?'web':'local',$event,$lang,$cfg,$winner,$players);
    $db->exec('COMMIT');stop(204);
}catch(JsonException $e){stop(400);}catch(Throwable $e){if(isset($db)){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('RAZ metrics unavailable');stop(503);}

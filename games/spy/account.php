<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors','0');
require_once __DIR__.'/origin-lib.php';
require_once __DIR__.'/play-lib.php';
require_once __DIR__.'/google-lib.php';
function send(array $value,int $status=200): never {http_response_code($status);echo json_encode($value,JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE|JSON_THROW_ON_ERROR);exit;}
function bad(string $e,int $status=400): never {send(['error'=>$e],$status);}
function val($v): string {return is_string($v)?$v:'';}
function pw_ok(string $p): bool {return strlen($p)>=12&&strlen($p)<=72&&!str_contains($p,"\0");}
function pw_hash(string $p): string {return password_hash($p,defined('PASSWORD_ARGON2ID')?PASSWORD_ARGON2ID:PASSWORD_DEFAULT);}
function lookup(PDO $db,string $handle): ?array {$q=$db->prepare('SELECT * FROM play_users WHERE handle=?');$q->execute([$handle]);return $q->fetch(PDO::FETCH_ASSOC)?:null;}
function revoked(PDO $db,string $id): void {$q=$db->prepare('DELETE FROM play_sessions WHERE user_id=?');$q->execute([$id]);}
$db=null;$tx=false;
try{
 if(($_SERVER['HTTPS']??'')!=='on'&&(int)($_SERVER['SERVER_PORT']??0)!==443)bad('origin',403);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST'){header('Allow: POST');bad('method',405);}
 if(!play_origin_ok())bad('origin',403);
 if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)bad('invalid',415);
 if((int)($_SERVER['CONTENT_LENGTH']??0)>4096)bad('invalid',413);
 $raw=file_get_contents('php://input',false,null,0,4097);if($raw===false||strlen($raw)>4096)bad('invalid',413);
 $b=json_decode($raw,true,12,JSON_THROW_ON_ERROR);if(!is_array($b))bad('invalid');
 $action=val($b['action']??null);
 if(!in_array($action,['me','leaderboard','register','login','recover','logout','rank','delete'],true))bad('invalid');
 $root=realpath($_SERVER['DOCUMENT_ROOT']??'');$dir=getenv('RAZ_DATA_DIR')?:($root?dirname($root).'/.raz-data':'');
 $real=realpath($dir);if(!$root||!$real||$real===$root||str_starts_with($real,$root.DIRECTORY_SEPARATOR)||is_link($real.'/rooms.sqlite3')||!is_file($real.'/rooms.sqlite3'))bad('unavailable',503);
 $db=new PDO('sqlite:'.$real.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('PRAGMA busy_timeout=1500');
 $u=play_user($db);
 if($action==='me'){
  $googleEnabled=extension_loaded('curl')&&google_config($real)!==null;
  if(!$u)send(['user'=>null,'google_enabled'=>$googleEnabled]);
  $g=$db->prepare('SELECT 1 FROM play_google WHERE user_id=?');$g->execute([$u['id']]);$federated=(bool)$g->fetchColumn();
  $q=$db->prepare('SELECT game,played,role,winner,points FROM play_results WHERE user_id=? ORDER BY played DESC LIMIT 50');$q->execute([$u['id']]);$history=$q->fetchAll(PDO::FETCH_ASSOC);
  $q=$db->prepare('SELECT COUNT(*) AS rounds,COALESCE(SUM(points),0) AS points FROM play_results WHERE user_id=?');$q->execute([$u['id']]);$stats=$q->fetch(PDO::FETCH_ASSOC);
  send(['user'=>['handle'=>$u['handle'],'public_rank'=>(bool)$u['public_rank'],'google'=>$federated],'google_enabled'=>$googleEnabled,'stats'=>$stats,'history'=>$history]);
 }
 if($action==='leaderboard'){
  $q=$db->query('SELECT u.handle, SUM(r.points) AS points FROM play_users u JOIN play_results r ON r.user_id=u.id WHERE u.public_rank=1 GROUP BY u.id HAVING SUM(r.points)>0 ORDER BY points DESC,u.handle ASC LIMIT 30');send(['leaders'=>$q->fetchAll(PDO::FETCH_ASSOC)]);
 }
 if($action==='logout'){if(play_token()!==''){$q=$db->prepare('DELETE FROM play_sessions WHERE token=?');$q->execute([hash('sha256',play_token())]);}play_cookie('');send(['ok'=>true]);}
 if(in_array($action,['rank','delete'],true)&&!$u)bad('auth',401);
 if($action==='rank'){
  if(!is_bool($b['public']??null))bad('invalid');
  $q=$db->prepare('UPDATE play_users SET public_rank=? WHERE id=?');$q->execute([$b['public']?1:0,$u['id']]);send(['ok'=>true]);
 }
 $handle=$action==='delete'?$u['handle']:strtolower(trim(val($b['handle']??null)));
 $password=val($b['password']??null);
 if(!preg_match('/^[a-z0-9_]{3,24}$/D',$handle)||!pw_ok($password))bad('invalid');
 // Separate keyed counters by IP and account, committed before password verification.
 $key=file_get_contents($real.'/rate.key');if($key===false||strlen($key)<32)bad('unavailable',503);
 $window=(int)floor(time()/900);$db->exec('BEGIN IMMEDIATE');$tx=true;
 $limited=false;
 foreach([['ip|'.val($_SERVER['REMOTE_ADDR']??'unknown'),30],['handle|'.$handle,8]] as [$bucket,$cap]){
  $hash=hash_hmac('sha256','play|'.$bucket,$key);
  $q=$db->prepare('INSERT INTO play_rate VALUES(?,?,1) ON CONFLICT(bucket,window) DO UPDATE SET hits=hits+1');$q->execute([$hash,$window]);
  $q=$db->prepare('SELECT hits FROM play_rate WHERE bucket=? AND window=?');$q->execute([$hash,$window]);if((int)$q->fetchColumn()>$cap)$limited=true;
 }
 $q=$db->prepare('DELETE FROM play_rate WHERE window<?');$q->execute([$window-2]);
 $db->exec('COMMIT');$tx=false;if($limited)bad('rate',429);
 $row=lookup($db,$handle);
 if($action==='register'){
  if($u)bad('auth',409);
  $hash=pw_hash($password);$id=bin2hex(random_bytes(16));$recovery=bin2hex(random_bytes(24));
  $db->exec('BEGIN IMMEDIATE');$tx=true;
  $q=$db->prepare('INSERT OR IGNORE INTO play_users VALUES(?,?,?,?,0,?)');$q->execute([$id,$handle,$hash,hash('sha256',$recovery),time()]);
  if(!$q->rowCount()){$db->exec('ROLLBACK');$tx=false;bad('taken',409);}
  $token=play_session($db,$id);$db->exec('COMMIT');$tx=false;play_cookie($token);send(['ok'=>true,'recovery'=>$recovery]);
 }
 if($action==='recover'){
  $recovery=val($b['recovery']??null);
  if(!$row||!preg_match('/^[a-f0-9]{48}$/D',$recovery)||!hash_equals($row['recovery'],hash('sha256',$recovery)))bad('auth',401);
  $hash=pw_hash($password);$new=bin2hex(random_bytes(24));$db->exec('BEGIN IMMEDIATE');$tx=true;
  $q=$db->prepare('UPDATE play_users SET password=?,recovery=? WHERE id=? AND recovery=?');$q->execute([$hash,hash('sha256',$new),$row['id'],$row['recovery']]);if(!$q->rowCount()){$db->exec('ROLLBACK');$tx=false;bad('auth',401);}
  revoked($db,$row['id']);$token=play_session($db,$row['id']);$db->exec('COMMIT');$tx=false;play_cookie($token);send(['ok'=>true,'recovery'=>$new]);
 }
 // A fixed dummy hash avoids a cheap response for nonexistent handles.
 $dummy='$2y$10$OB7aIlj5guPhkosfiD3vrOwBHx/BQ58XX3PEmq9kaklxIhW71S./G';
 $valid=password_verify($password,$row['password']??$dummy);
 if(!$row||!$valid)bad('auth',401);
 $db->exec('BEGIN IMMEDIATE');$tx=true;
 $current=lookup($db,$handle);
 if(!$current||!hash_equals($current['password'],$row['password'])){$db->exec('ROLLBACK');$tx=false;bad('auth',401);}
 if($action==='delete'){
  revoked($db,$row['id']);$q=$db->prepare('DELETE FROM play_google WHERE user_id=?');$q->execute([$row['id']]);$q=$db->prepare('DELETE FROM play_results WHERE user_id=?');$q->execute([$row['id']]);$q=$db->prepare('DELETE FROM play_users WHERE id=?');$q->execute([$row['id']]);$db->exec('COMMIT');$tx=false;play_cookie('');send(['ok'=>true]);
 }
 if($action==='login'){
  if(play_token()!==''){$q=$db->prepare('DELETE FROM play_sessions WHERE token=?');$q->execute([hash('sha256',play_token())]);}
  $token=play_session($db,$row['id']);$q=$db->prepare('DELETE FROM play_sessions WHERE expires<?');$q->execute([time()]);$db->exec('COMMIT');$tx=false;play_cookie($token);send(['ok'=>true]);
 }
 throw new RuntimeException('Unexpected action');
}catch(JsonException $e){if($tx&&$db)$db->exec('ROLLBACK');bad('invalid');}
catch(Throwable $e){if($tx&&$db){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('Play API: '.get_class($e));bad('unavailable',503);}

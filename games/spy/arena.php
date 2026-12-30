<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors','0');
require_once __DIR__.'/origin-lib.php';
require_once __DIR__.'/play-lib.php';
class ArenaError extends RuntimeException {public int $status;function __construct(string $m,int $s=400){parent::__construct($m);$this->status=$s;}}
function ae(string $m,int $s=400): never {throw new ArenaError($m,$s);}
function ar(array $data,int $s=200): never {http_response_code($s);echo json_encode($data,JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE|JSON_THROW_ON_ERROR);exit;}
function astr($v): string {return is_string($v)?$v:'';}
$db=null;$tx=false;
try{
 if((($_SERVER['HTTPS']??'')!=='on'&&(int)($_SERVER['SERVER_PORT']??0)!==443)||!play_origin_ok())ae('origin',403);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST')ae('method',405);
 if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)ae('invalid',415);
 if((int)($_SERVER['CONTENT_LENGTH']??0)>4096)ae('invalid',413);
 $raw=file_get_contents('php://input',false,null,0,4097);if(!is_string($raw)||strlen($raw)>4096)ae('invalid',413);
 $b=json_decode($raw,true,12,JSON_THROW_ON_ERROR);if(!is_array($b))ae('invalid');
 $action=astr($b['action']??null);$g=astr($b['game']??null);$lang=astr($b['language']??null);
 if(!in_array($g,['mafia','quiz','mime','truth'],true)||!in_array($lang,['en','fa','tr','ru'],true)||!in_array($action,['list','create','join','state','start','move','leave','visibility','rematch'],true))ae('invalid');
 $root=realpath($_SERVER['DOCUMENT_ROOT']??'');$dir=realpath(getenv('RAZ_DATA_DIR')?:($root?dirname($root).'/.raz-data':''));
 if(!$root||!$dir||$dir===$root||str_starts_with($dir,$root.DIRECTORY_SEPARATOR)||is_link($dir.'/rooms.sqlite3')||!is_file($dir.'/rooms.sqlite3'))ae('unavailable',503);
 $db=new PDO('sqlite:'.$dir.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('PRAGMA busy_timeout=2000');
 $u=play_user($db);if(!$u)ae('auth',401);$id=$u['id'];$now=time();$window=intdiv($now,60);
 $db->exec('BEGIN IMMEDIATE');$tx=true;
 social_q($db,'INSERT INTO arena_rate VALUES(?,?,1) ON CONFLICT(user_id,window) DO UPDATE SET hits=hits+1',[$id,$window]);
 $hits=(int)social_q($db,'SELECT hits FROM arena_rate WHERE user_id=? AND window=?',[$id,$window])->fetchColumn();
 social_q($db,'DELETE FROM arena_rate WHERE window<?',[$window-3]);$db->exec('COMMIT');$tx=false;if($hits>65)ae('rate',429);
 $db->exec('BEGIN IMMEDIATE');$tx=true;
 $current=play_user($db);if(!$current||$current['id']!==$id)ae('auth',401);
 social_q($db,'DELETE FROM arena_rooms WHERE expires<=?',[$now]);
 if($action==='list'){
  $db->exec('COMMIT');$tx=false;$rooms=[];
  foreach(social_q($db,'SELECT code,owner,data FROM arena_rooms WHERE game=? AND expires>? ORDER BY expires DESC LIMIT 100',[$g,$now])->fetchAll(PDO::FETCH_ASSOC) as $row){
   $s=json_decode($row['data'],true,64,JSON_THROW_ON_ERROR);if(!$s['public']||$s['phase']!=='lobby'||count($s['players'])>=16||social_blocked($db,$id,$row['owner']))continue;
   $rooms[]=['code'=>$row['code'],'name'=>$s['name'],'language'=>$s['language'],'count'=>count($s['players'])];if(count($rooms)>=30)break;
  }ar(['rooms'=>$rooms]);
 }
 $code=strtoupper(astr($b['code']??null));$s=null;$changed=false;
 $person=social_person($db,$id);$name=$person['nickname']??$u['handle'];
 if($action==='create'){
  $title=social_name($b['name']??null,32);$public=$b['public']??false;if(!$title||!is_bool($public))ae('invalid');
  $owned=social_q($db,'SELECT code,data FROM arena_rooms WHERE owner=? ORDER BY expires ASC',[$id])->fetchAll(PDO::FETCH_ASSOC);
  $active=0;$finished=[];foreach($owned as $r){$old=json_decode($r['data'],true,64,JSON_THROW_ON_ERROR);if($old['phase']==='finished')$finished[]=$r['code'];else $active++;}
  if($active>=4)ae('limit',409);
  // Keep at most twenty owned rooms without limiting the number of successive matches.
  if(count($owned)>=20)foreach(array_slice($finished,0,count($owned)-19) as $oldCode)social_q($db,'DELETE FROM arena_rooms WHERE code=?',[$oldCode]);
  $s=['game'=>$g,'owner'=>$id,'name'=>$title,'language'=>$lang,'public'=>$public,'phase'=>'lobby','deadline'=>0,'rev'=>1,'moves'=>[],'players'=>[$id=>['seat'=>arena_id(),'name'=>$name,'alive'=>true]],'round'=>0];
  do{$code=arena_code();}while(social_q($db,'SELECT 1 FROM arena_rooms WHERE code=? UNION SELECT 1 FROM rooms WHERE code=?',[$code,$code])->fetchColumn());
  social_q($db,'INSERT INTO arena_rooms VALUES(?,?,?,?,?)',[$code,$g,$id,json_encode($s,JSON_THROW_ON_ERROR),$now+43200]);
 }else{
  if(!preg_match('/^[A-Z2-9]{8}$/D',$code))ae('invalid');
  $row=social_q($db,'SELECT * FROM arena_rooms WHERE code=? AND game=? AND expires>?',[$code,$g,$now])->fetch(PDO::FETCH_ASSOC);if(!$row)ae('room',404);
  $s=json_decode($row['data'],true,64,JSON_THROW_ON_ERROR);
  if($action==='join'&&!isset($s['players'][$id])){
   if($s['phase']!=='lobby'||count($s['players'])>=16)ae('room',409);
   foreach(array_keys($s['players']) as $uid)if(social_blocked($db,$id,$uid))ae('room',409);
   $s['players'][$id]=['seat'=>arena_id(),'name'=>$name,'alive'=>true];$changed=true;
  }
  if(!isset($s['players'][$id]))ae('room',404);
  // A deleted account cannot continue taking turns or receive score credit.
  foreach(array_keys($s['players']) as $uid)if(!social_q($db,'SELECT 1 FROM play_users WHERE id=?',[$uid])->fetchColumn()){
   if($s['phase']==='lobby'){unset($s['players'][$uid]);$changed=true;}
   elseif($s['phase']!=='finished'){$s['eligible']=false;arena_finish($s,'draw',$now);$changed=true;}
  }
  $before=$s['phase'];$rev=$s['rev'];arena_tick($s,$now);if($s['rev']!==$rev)$changed=true;
  if($before!=='finished'&&$s['phase']==='finished')arena_record($db,$s);
  if($action==='leave'){
   if($s['phase']==='lobby'){if($id===$s['owner']){social_q($db,'DELETE FROM arena_rooms WHERE code=?',[$code]);$db->exec('COMMIT');$tx=false;ar(['left'=>true]);}unset($s['players'][$id]);$changed=true;}
   elseif($s['phase']!=='finished'){$s['eligible']=false;arena_finish($s,'draw',$now);arena_record($db,$s);if($id!==$s['owner'])$s['departed'][$id]=true;$changed=true;}
   elseif($id!==$s['owner']){$s['departed'][$id]=true;$changed=true;}
  }elseif($action==='rematch'){
   if($s['owner']!==$id||$s['phase']!=='finished')ae('not_allowed',409);
   // New match, same lobby and opaque seats; old phase revisions can never be reused.
   $players=[];foreach($s['players'] as $uid=>$p){if(!isset($s['departed'][$uid])&&social_q($db,'SELECT 1 FROM play_users WHERE id=?',[$uid])->fetchColumn())$players[$uid]=['seat'=>$p['seat'],'name'=>$p['name'],'alive'=>true];}
   $s=['game'=>$g,'owner'=>$id,'name'=>$s['name'],'language'=>$s['language'],'public'=>$s['public'],'phase'=>'lobby','deadline'=>0,'rev'=>$s['rev']+1,'moves'=>[],'players'=>$players,'round'=>0];$changed=true;
  }elseif($action==='start'){
   if($s['owner']!==$id||$s['phase']!=='lobby'||count($s['players'])<arena_min($g))ae('not_allowed',409);
   arena_start($s,$now);$changed=true;
  }elseif($action==='visibility'){
   if($s['owner']!==$id||$s['phase']!=='lobby'||!is_bool($b['public']??null))ae('not_allowed',409);
   $s['public']=$b['public'];$changed=true;
  }elseif($action==='move'){
   // Commit a timeout transition even when a stale move arrives.
   if(($b['rev']??null)!==$s['rev']){if($changed)social_q($db,'UPDATE arena_rooms SET data=?,expires=? WHERE code=?',[json_encode($s,JSON_THROW_ON_ERROR),$now+43200,$code]);$db->exec('COMMIT');$tx=false;ae('stale',409);}
   if(in_array($s['phase'],['night','vote'],true)&&($b['value']??null)!=='skip'){
    $target=null;foreach($s['players'] as $uid=>$p)if($p['seat']===($b['value']??null))$target=$uid;
    if($target===null)ae('invalid');$b['value']=$target;
   }
   $before=$s['phase'];if(!arena_move($s,$id,$b,$now))ae('move',409);
   if($before!=='finished'&&$s['phase']==='finished')arena_record($db,$s);$changed=true;
  }
  if($changed)social_q($db,'UPDATE arena_rooms SET data=?,expires=? WHERE code=?',[json_encode($s,JSON_THROW_ON_ERROR),$now+43200,$code]);
 }
 $db->exec('COMMIT');$tx=false;if($action==='leave')ar(['left'=>true]);ar(arena_view($s,$id,$code,$lang));
}catch(ArenaError $e){if($tx&&$db)$db->exec('ROLLBACK');ar(['error'=>$e->getMessage()],$e->status);}
catch(JsonException $e){if($tx&&$db)$db->exec('ROLLBACK');ar(['error'=>'invalid'],400);}
catch(Throwable $e){if($tx&&$db){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('Play arena: '.get_class($e));ar(['error'=>'unavailable'],503);}

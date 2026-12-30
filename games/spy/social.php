<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors','0');
require_once __DIR__.'/origin-lib.php';
require_once __DIR__.'/play-lib.php';require_once __DIR__.'/social-lib.php';
class SocialError extends RuntimeException {public int $status;function __construct(string $m,int $s=400){parent::__construct($m);$this->status=$s;}}
function deny(string $m,int $s=400): never {throw new SocialError($m,$s);}
function out(array $v,int $s=200): never {http_response_code($s);echo json_encode($v,JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE|JSON_THROW_ON_ERROR);exit;}
function str($v): string {return is_string($v)?$v:'';}
$db=null;$tx=false;
try{
 if(($_SERVER['HTTPS']??'')!=='on'&&(int)($_SERVER['SERVER_PORT']??0)!==443)deny('origin',403);
 if(($_SERVER['REQUEST_METHOD']??'')!=='POST')deny('method',405);
 if(!play_origin_ok())deny('origin',403);
 if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)deny('invalid',415);
 if((int)($_SERVER['CONTENT_LENGTH']??0)>4096)deny('invalid',413);
 $raw=file_get_contents('php://input',false,null,0,4097);if(!is_string($raw)||strlen($raw)>4096)deny('invalid',413);
 $b=json_decode($raw,true,12,JSON_THROW_ON_ERROR);if(!is_array($b))deny('invalid');
 $action=str($b['action']??null);if(!in_array($action,['status','profile','friend','accept_friend','remove_friend','block','unblock','party_create','party_leave','invite','accept_invite','decline_invite','room_open','room_close'],true))deny('invalid');
 $root=realpath($_SERVER['DOCUMENT_ROOT']??'');$dir=realpath(getenv('RAZ_DATA_DIR')?:($root?dirname($root).'/.raz-data':''));
 if(!$root||!$dir||$dir===$root||str_starts_with($dir,$root.DIRECTORY_SEPARATOR)||is_link($dir.'/rooms.sqlite3')||!is_file($dir.'/rooms.sqlite3'))deny('unavailable',503);
 $db=new PDO('sqlite:'.$dir.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('PRAGMA busy_timeout=1500');
 $u=play_user($db);if(!$u)deny('auth',401);$id=$u['id'];$now=time();$window=(int)floor($now/60);
 // Commit a bounded per-account limiter independently of later business-rule rejection.
 $db->exec('BEGIN IMMEDIATE');$tx=true;
 social_q($db,'INSERT INTO social_rate VALUES(?,?,1) ON CONFLICT(user_id,window) DO UPDATE SET hits=hits+1',[$id,$window]);
 $hits=(int)social_q($db,'SELECT hits FROM social_rate WHERE user_id=? AND window=?',[$id,$window])->fetchColumn();
 social_q($db,'DELETE FROM social_rate WHERE window<?',[$window-3]);$db->exec('COMMIT');$tx=false;if($hits>45)deny('rate',429);
 $db->exec('BEGIN IMMEDIATE');$tx=true;
 // Revalidate authentication after acquiring the mutation lock.
 $current=play_user($db);if(!$current||$current['id']!==$id)deny('auth',401);
 social_q($db,'INSERT OR IGNORE INTO social_profiles(user_id) VALUES(?)',[$id]);
 social_q($db,'DELETE FROM social_invites WHERE expires<=?',[$now]);
 social_q($db,'DELETE FROM social_invite_cooldown WHERE at<?',[$now-3600]);
 social_q($db,'DELETE FROM social_friends WHERE accepted=0 AND created<?',[$now-604800]);
 social_q($db,'DELETE FROM social_open_rooms WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE rooms.code=social_open_rooms.code AND rooms.expires>?)',[(int)(microtime(true)*1000)]);
 $result=['ok'=>true];
 if($action==='profile'){
   $name=social_name($b['nickname']??null,24);$avatar=str($b['avatar']??null);$visible=$b['discover']??null;
   if(!$name||!in_array($avatar,['bizi','spy','mafia','mime','quiz','truth'],true)||!is_bool($visible))deny('invalid');
   social_q($db,'UPDATE social_profiles SET nickname=?,avatar=?,discover=?,seen=? WHERE user_id=?',[$name,$avatar,(int)$visible,$visible?$now:0,$id]);
   if(array_key_exists('public_rank',$b)){if(!is_bool($b['public_rank']))deny('invalid');social_q($db,'UPDATE play_users SET public_rank=? WHERE id=?',[(int)$b['public_rank'],$id]);}
   if(!$visible)social_q($db,'DELETE FROM social_open_rooms WHERE owner=?',[$id]);
 }elseif(in_array($action,['friend','accept_friend','remove_friend','block','unblock','invite'],true)){
   $target=social_target($db,str($b['handle']??null));if(!$target||$target===$id)deny('unavailable',404);
   [$a,$c]=social_pair($id,$target);$friend=social_friend($db,$id,$target);
   if($action==='unblock'){if(!social_q($db,'SELECT 1 FROM social_blocks WHERE owner=? AND target=?',[$id,$target])->fetchColumn())deny('unavailable',404);social_q($db,'DELETE FROM social_blocks WHERE owner=? AND target=?',[$id,$target]);}
   elseif($action==='block'){
     if(!$friend&&!social_person($db,$target)['discover']&&!social_q($db,'SELECT 1 FROM social_invites WHERE sender=? AND recipient=?',[$target,$id])->fetchColumn())deny('unavailable',404);
     if((int)social_q($db,'SELECT COUNT(*) FROM social_blocks WHERE owner=?',[$id])->fetchColumn()>=200)deny('limit',409);
     social_q($db,'INSERT OR IGNORE INTO social_blocks VALUES(?,?)',[$id,$target]);social_q($db,'DELETE FROM social_friends WHERE a=? AND b=?',[$a,$c]);social_q($db,'DELETE FROM social_invites WHERE (sender=? AND recipient=?) OR (sender=? AND recipient=?)',[$id,$target,$target,$id]);
   }elseif($action==='remove_friend'){if(!$friend)deny('unavailable',404);social_q($db,'DELETE FROM social_friends WHERE a=? AND b=?',[$a,$c]);social_q($db,'DELETE FROM social_invites WHERE (sender=? AND recipient=?) OR (sender=? AND recipient=?)',[$id,$target,$target,$id]);}
   else{
     if(social_blocked($db,$id,$target))deny('unavailable',404);
     $person=social_person($db,$target);
     if($action==='friend'){
       if(!$person['discover']&&!$friend)deny('unavailable',404);
       if((int)social_q($db,'SELECT COUNT(*) FROM social_friends WHERE a=? OR b=?',[$id,$id])->fetchColumn()>=100||(int)social_q($db,'SELECT COUNT(*) FROM social_friends WHERE a=? OR b=?',[$target,$target])->fetchColumn()>=100)deny('limit',409);
       social_q($db,'INSERT OR IGNORE INTO social_friends VALUES(?,?,?,0,?)',[$a,$c,$id,$now]);
     }elseif($action==='accept_friend'){
       if(!$friend||$friend['requester']!==$target)deny('unavailable',404);
       social_q($db,'UPDATE social_friends SET accepted=1 WHERE a=? AND b=?',[$a,$c]);
     }elseif($action==='invite'){
       // Only mutually accepted contacts or visible online users may receive an invitation.
       if(!($friend&&(int)$friend['accepted']===1)&&!$person['online'])deny('unavailable',404);
       if((int)social_q($db,'SELECT COUNT(*) FROM social_invites WHERE sender=?',[$id])->fetchColumn()>=15||(int)social_q($db,'SELECT COUNT(*) FROM social_invites WHERE recipient=?',[$target])->fetchColumn()>=25)deny('limit',409);
       $kind=str($b['kind']??null);
       if($kind==='room'){$object=strtoupper(str($b['code']??null));if(!social_room($db,$object,$id))deny('room',409);}
       elseif($kind==='party'){$party=social_party($db,$id);if(!$party||$party['owner']!==$id)deny('party',409);$object=$party['id'];}
       else deny('invalid');
       $last=social_q($db,'SELECT at FROM social_invite_cooldown WHERE sender=? AND recipient=? AND kind=?',[$id,$target,$kind])->fetchColumn();if($last&&(int)$last>$now-60)deny('rate',429);
       social_q($db,'INSERT INTO social_invite_cooldown VALUES(?,?,?,?) ON CONFLICT(sender,recipient,kind) DO UPDATE SET at=excluded.at',[$id,$target,$kind,$now]);
       social_q($db,'INSERT OR IGNORE INTO social_invites VALUES(?,?,?,?,?,?)',[bin2hex(random_bytes(16)),$id,$target,$kind,$object,$now+600]);
     }
   }
 }elseif($action==='party_create'){
   $name=social_name($b['name']??null,32);if(!$name)deny('invalid');if(social_party($db,$id))deny('party',409);
   $party=bin2hex(random_bytes(16));social_q($db,'INSERT INTO social_parties VALUES(?,?,?,?)',[$party,$id,$name,$now]);social_q($db,'INSERT INTO social_members VALUES(?,?,?)',[$id,$party,$now]);
 }elseif($action==='party_leave'){
   $p=social_party($db,$id);if($p){if($p['owner']===$id){social_q($db,"DELETE FROM social_invites WHERE kind='party' AND object=?",[$p['id']]);social_q($db,'DELETE FROM social_members WHERE party_id=?',[$p['id']]);social_q($db,'DELETE FROM social_parties WHERE id=?',[$p['id']]);}else social_q($db,'DELETE FROM social_members WHERE user_id=?',[$id]);}
 }elseif(in_array($action,['accept_invite','decline_invite'],true)){
   $inv=str($b['id']??null);if(!preg_match('/^[a-f0-9]{32}$/D',$inv))deny('invalid');
   $i=social_q($db,'SELECT * FROM social_invites WHERE id=? AND recipient=? AND expires>?',[$inv,$id,$now])->fetch(PDO::FETCH_ASSOC);if(!$i||social_blocked($db,$id,$i['sender']))deny('unavailable',404);
   if($action==='accept_invite'){
     if($i['kind']==='room'){$room=social_room($db,$i['object'],$i['sender']);if(!$room)deny('room',409);$result['room']=$i['object'];$result['game']=$room['game'];}
     else{$p=social_q($db,'SELECT id FROM social_parties WHERE id=? AND owner=?',[$i['object'],$i['sender']])->fetchColumn();if(!$p||social_party($db,$id)||(int)social_q($db,'SELECT COUNT(*) FROM social_members WHERE party_id=?',[$p])->fetchColumn()>=8)deny('party',409);social_q($db,'INSERT INTO social_members VALUES(?,?,?)',[$id,$p,$now]);}
   }
   social_q($db,'DELETE FROM social_invites WHERE id=? AND recipient=?',[$inv,$id]);
 }elseif($action==='room_open'){
   $code=strtoupper(str($b['code']??null));$room=social_room($db,$code,$id);if(!social_person($db,$id)['discover']||!$room||$room['game']!=='spy')deny('room',409);
   social_q($db,'DELETE FROM social_open_rooms WHERE owner=?',[$id]);social_q($db,'INSERT INTO social_open_rooms VALUES(?,?,?)',[$code,$id,$now]);
 }elseif($action==='room_close'){social_q($db,'DELETE FROM social_open_rooms WHERE owner=?',[$id]);}
 if($action!=='status'){$db->exec('COMMIT');$tx=false;out($result);}
 social_q($db,'UPDATE social_profiles SET seen=? WHERE user_id=? AND discover=1 AND seen<?',[$now,$id,$now-15]);
 $db->exec('COMMIT');$tx=false;
 $self=social_person($db,$id);$self['online']=$self['discover'];$self['public_rank']=(bool)$current['public_rank'];
 $online=[];foreach(social_q($db,'SELECT user_id FROM social_profiles WHERE discover=1 AND seen>=? AND user_id<>? ORDER BY seen DESC LIMIT 60',[$now-90,$id])->fetchAll(PDO::FETCH_COLUMN) as $other){if(!social_blocked($db,$id,$other)&&($person=social_person($db,$other)))$online[]=$person;if(count($online)>=30)break;}
 $friends=[];$requests=[];foreach(social_q($db,'SELECT * FROM social_friends WHERE a=? OR b=? ORDER BY created DESC LIMIT 100',[$id,$id])->fetchAll(PDO::FETCH_ASSOC) as $f){$other=$f['a']===$id?$f['b']:$f['a'];if(social_blocked($db,$id,$other)||!($p=social_person($db,$other)))continue;if((int)$f['accepted']===1)$friends[]=$p;else{$p['incoming']=$f['requester']!==$id;$requests[]=$p;}}
 $invites=[];foreach(social_q($db,'SELECT * FROM social_invites WHERE recipient=? AND expires>? ORDER BY expires DESC LIMIT 25',[$id,$now])->fetchAll(PDO::FETCH_ASSOC) as $i){if(social_blocked($db,$id,$i['sender'])||!($p=social_person($db,$i['sender'])))continue;$invites[]=['id'=>$i['id'],'from'=>$p,'kind'=>$i['kind']];}
 $blocked=[];foreach(social_q($db,'SELECT target FROM social_blocks WHERE owner=? LIMIT 200',[$id])->fetchAll(PDO::FETCH_COLUMN) as $other){if($p=social_person($db,$other))$blocked[]=['handle'=>$p['handle'],'nickname'=>$p['nickname']];}
 $party=social_party($db,$id);$team=null;if($party){$members=[];foreach(social_q($db,'SELECT user_id FROM social_members WHERE party_id=? LIMIT 8',[$party['id']])->fetchAll(PDO::FETCH_COLUMN) as $member){if(!social_blocked($db,$id,$member)&&($p=social_person($db,$member)))$members[]=$p;}$team=['name'=>$party['name'],'owner'=>$party['owner']===$id,'members'=>$members];}
 $rooms=[];foreach(social_q($db,'SELECT code,owner FROM social_open_rooms ORDER BY created DESC LIMIT 50')->fetchAll(PDO::FETCH_ASSOC) as $r){if(social_blocked($db,$id,$r['owner']))continue;$p=social_person($db,$r['owner']);if($p&&$p['online']&&($room=social_room($db,$r['code'],$r['owner'])))$rooms[]=$room;if(count($rooms)>=20)break;}
 foreach(social_q($db,'SELECT code,owner,data FROM arena_rooms WHERE expires>? ORDER BY expires DESC LIMIT 80',[$now])->fetchAll(PDO::FETCH_ASSOC) as $r){if(social_blocked($db,$id,$r['owner']))continue;$s=json_decode($r['data'],true,64,JSON_THROW_ON_ERROR);if($s['public']&&$s['phase']==='lobby'&&count($s['players'])<16)$rooms[]=['code'=>$r['code'],'name'=>$s['name'],'count'=>count($s['players']),'language'=>$s['language'],'game'=>$s['game']];if(count($rooms)>=30)break;}
 
 $q=social_q($db,'SELECT COUNT(*) AS rounds,COALESCE(SUM(points),0) AS points FROM play_results WHERE user_id=?',[$id]);$stats=$q->fetch(PDO::FETCH_ASSOC);
 $games=social_q($db,'SELECT game,COUNT(*) AS rounds,COALESCE(SUM(points),0) AS points FROM play_results WHERE user_id=? GROUP BY game',[$id])->fetchAll(PDO::FETCH_ASSOC);
 $week=strtotime('monday this week UTC');$weekly=social_q($db,'SELECT u.handle,SUM(r.points) AS points,COUNT(*) AS rounds FROM play_users u JOIN play_results r ON r.user_id=u.id WHERE u.public_rank=1 AND r.played>=? GROUP BY u.id HAVING SUM(r.points)>0 ORDER BY points DESC,u.handle ASC LIMIT 30',[$week])->fetchAll(PDO::FETCH_ASSOC);
 $leaders=social_q($db,'SELECT u.handle,SUM(r.points) AS points FROM play_users u JOIN play_results r ON r.user_id=u.id WHERE u.public_rank=1 GROUP BY u.id HAVING SUM(r.points)>0 ORDER BY points DESC,u.handle ASC LIMIT 30')->fetchAll(PDO::FETCH_ASSOC);
 out(['self'=>$self,'stats'=>$stats,'online'=>$online,'friends'=>$friends,'requests'=>$requests,'invites'=>$invites,'blocked'=>$blocked,'party'=>$team,'rooms'=>$rooms,'leaders'=>$leaders,'weekly'=>$weekly,'week'=>$week,'games'=>$games]);
}catch(SocialError $e){if($tx&&$db)$db->exec('ROLLBACK');out(['error'=>$e->getMessage()],$e->status);}
catch(JsonException $e){if($tx&&$db)$db->exec('ROLLBACK');out(['error'=>'invalid'],400);}
catch(Throwable $e){if($tx&&$db){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('Play social: '.get_class($e));out(['error'=>'unavailable'],503);}

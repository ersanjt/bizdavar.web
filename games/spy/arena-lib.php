<?php
declare(strict_types=1);
// Authoritative state transitions shared across online games. No client awards points.
function arena_schema(PDO $db): void {
 $db->exec("CREATE TABLE IF NOT EXISTS arena_rooms(code TEXT PRIMARY KEY, game TEXT NOT NULL, owner TEXT NOT NULL, data TEXT NOT NULL, expires INTEGER NOT NULL);
 CREATE INDEX IF NOT EXISTS arena_expiry ON arena_rooms(expires);
 CREATE INDEX IF NOT EXISTS arena_owner ON arena_rooms(owner);
 CREATE TABLE IF NOT EXISTS arena_rate(user_id TEXT NOT NULL, window INTEGER NOT NULL, hits INTEGER NOT NULL, PRIMARY KEY(user_id,window));
 CREATE TRIGGER IF NOT EXISTS arena_delete_user AFTER DELETE ON play_users BEGIN
 DELETE FROM arena_rooms WHERE owner=OLD.id; DELETE FROM arena_rate WHERE user_id=OLD.id;
 END;");
}
function arena_min(string $g): int {return match($g){'mafia'=>5,'mime'=>4,default=>2};}
function arena_id(): string {return bin2hex(random_bytes(16));}
function arena_code(): string {$s='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';$c='';for($i=0;$i<8;$i++)$c.=$s[random_int(0,strlen($s)-1)];return $c;}
function arena_shuffle(array $a): array {for($i=count($a)-1;$i>0;$i--){$j=random_int(0,$i);[$a[$i],$a[$j]]=[$a[$j],$a[$i]];}return $a;}
function arena_bank(): array {static $b=null;return $b??=require __DIR__.'/arena-bank.php';}
function arena_phase(array &$s,string $phase,int $now,int $seconds): void {$s['phase']=$phase;$s['deadline']=$seconds?$now+$seconds:0;$s['moves']=[];$s['rev']++; }
function arena_live(array $s): array {return array_keys(array_filter($s['players'],fn($p)=>$p['alive']));}
function arena_plural(array $votes): ?string {$v=array_count_values(array_filter($votes,'is_string'));if(!$v)return null;arsort($v);$keys=array_keys($v);return count($keys)>1&&$v[$keys[0]]===$v[$keys[1]]?null:$keys[0];}
function arena_winner(array $s): ?string {$live=arena_live($s);$m=count(array_filter($live,fn($id)=>$s['players'][$id]['role']==='mafia'));return !$m?'town':($m>=count($live)-$m?'mafia':null);}
function arena_finish(array &$s,string $winner,int $now): void {$s['winner']=$winner;arena_phase($s,'finished',$now,0);}
function arena_round(array &$s,int $now): void {
 if($s['round']>=count($s['deck'])){if($s['game']==='truth'){arena_finish($s,'complete',$now);return;}if($s['game']==='mime'){arena_finish($s,$s['scores'][0]===$s['scores'][1]?'draw':($s['scores'][0]>$s['scores'][1]?'A':'B'),$now);return;}$max=max($s['scores']);$ids=array_keys(array_filter($s['scores'],fn($n)=>$n===$max));arena_finish($s,count($ids)===1?$ids[0]:'draw',$now);return;}
 if($s['game']==='quiz'){$s['options']=arena_shuffle([0,1,2,3]);arena_phase($s,'question',$now,25);}
 elseif($s['game']==='mime'){$team=$s['round']%2;$ids=array_keys(array_filter($s['players'],fn($p)=>$p['team']===$team));$s['actor']=$ids[intdiv($s['round'],2)%count($ids)];arena_phase($s,'mime',$now,60);}
 else {$ids=array_keys($s['players']);$s['actor']=$ids[$s['round']%count($ids)];$s['prompt']=null;arena_phase($s,'choose',$now,30);}
}
function arena_start(array &$s,int $now): void {
 $s['match']=arena_id();$s['round']=0;$s['scores']=[];$s['eligible']=true;
 $ids=array_keys($s['players']);$g=$s['game'];$b=arena_bank();
 if($g==='mafia'){$n=count($ids);$m=max(1,intdiv($n,4));$roles=arena_shuffle(array_merge(array_fill(0,$m,'mafia'),['doctor','detective'],array_fill(0,$n-$m-2,'citizen')));foreach($ids as $i=>$id)$s['players'][$id]['role']=$roles[$i];arena_phase($s,'night',$now,45);return;}
 if($g==='mime'){foreach(arena_shuffle($ids) as $i=>$id)$s['players'][$id]['team']=$i%2;$s['scores']=[0,0];$s['deck']=array_slice(arena_shuffle(range(0,count($b['mime'])-1)),0,6);}
 elseif($g==='quiz'){foreach($ids as $id)$s['scores'][$id]=0;$s['deck']=array_slice(arena_shuffle(range(0,count($b['quiz'])-1)),0,5);}
 else {$s['deck']=array_fill(0,count($ids),0);$s['truthDeck']=arena_shuffle(range(0,count($b['truth'])-1));$s['dareDeck']=arena_shuffle(range(0,count($b['dare'])-1));}
 arena_round($s,$now);
}
function arena_required(array $s): array {
 $live=arena_live($s);
 return match($s['phase']){'night'=>array_values(array_filter($live,fn($id)=>in_array($s['players'][$id]['role'],['mafia','doctor','detective'],true))),'vote','question'=>$live,default=>[]};
}
function arena_tick(array &$s,int $now): void {
 $phase=$s['phase'];if(in_array($phase,['lobby','finished'],true))return;
 $required=arena_required($s);$all=$required&&!array_diff($required,array_keys($s['moves']));
 if(!$all&&$now<$s['deadline'])return;
 if($required&&!$all)$s['eligible']=false;
 if($phase==='night'){
  $votes=[];$heal=null;$s['investigate']=[];
  foreach($s['moves'] as $id=>$target){$r=$s['players'][$id]['role'];if($r==='mafia')$votes[]=$target;elseif($r==='doctor')$heal=$target;elseif($r==='detective'&&isset($s['players'][$target]))$s['investigate'][$id]=['name'=>$s['players'][$target]['name'],'mafia'=>$s['players'][$target]['role']==='mafia'];}
  $kill=arena_plural($votes);if($kill!==null&&$kill!==$heal)$s['players'][$kill]['alive']=false;
  $s['event']=$kill!==null&&$kill!==$heal?$s['players'][$kill]['name']:null;
  if($w=arena_winner($s)){arena_finish($s,$w,$now);return;}arena_phase($s,'discussion',$now,45);
 }elseif($phase==='discussion'){arena_phase($s,'vote',$now,35);}
 elseif($phase==='vote'){$id=arena_plural(array_values($s['moves']));if($id!==null)$s['players'][$id]['alive']=false;$s['event']=$id!==null?$s['players'][$id]['name']:null;if($w=arena_winner($s)){arena_finish($s,$w,$now);return;}$s['round']++;if($s['round']>=12){arena_finish($s,'draw',$now);return;}arena_phase($s,'night',$now,45);}
 elseif($phase==='question'){foreach($s['moves'] as $id=>$v){if($s['options'][$v]===0)$s['scores'][$id]++;}arena_phase($s,'reveal',$now,6);}
 elseif($phase==='reveal'||$phase==='mime'||$phase==='choose'||$phase==='prompt'){$s['round']++;arena_round($s,$now);}
}
function arena_move(array &$s,string $id,array $b,int $now): bool {
 $p=$s['phase'];$v=$b['value']??null;
 if($p==='night'||$p==='vote'){if(!in_array($id,arena_required($s),true)||array_key_exists($id,$s['moves'])||!is_string($v))return false;
  if($v!=='skip'){if(!isset($s['players'][$v])||!$s['players'][$v]['alive'])return false;$role=$s['players'][$id]['role'];if(($p==='vote'||$role==='detective')&&$v===$id)return false;if($p==='night'&&$role==='mafia'&&$s['players'][$v]['role']==='mafia')return false;}
  $s['moves'][$id]=$v==='skip'?null:$v;
 }elseif($p==='question'){if(!is_int($v)||$v<0||$v>3||array_key_exists($id,$s['moves']))return false;$s['moves'][$id]=$v;}
 elseif($p==='mime'){
  if($id===$s['actor']&&$v==='skip'){$s['round']++;arena_round($s,$now);return true;}
  if($id===$s['actor']||$s['players'][$id]['team']!==$s['players'][$s['actor']]['team']||!is_string($v)||strlen($v)>160)return false;
  $word=arena_bank()['mime'][$s['deck'][$s['round']]];$norm=fn($x)=>preg_replace('/[\s\p{P}\p{Z}\x{200C}]+/u','',function_exists('mb_strtolower')?mb_strtolower($x,'UTF-8'):strtolower($x));
  $ok=false;foreach($word as $answer)if($norm($v)===$norm($answer))$ok=true;
  if($ok){$s['scores'][$s['players'][$id]['team']]++;$s['round']++;arena_round($s,$now);}else return false;
 }elseif($p==='choose'&&$id===$s['actor']){if($v==='skip'){$s['round']++;arena_round($s,$now);return true;}if(!in_array($v,['truth','dare'],true))return false;$deck=$s[$v.'Deck'];$s['prompt']=arena_bank()[$v][$deck[$s['round']%count($deck)]];arena_phase($s,'prompt',$now,60);}
 elseif($p==='prompt'&&$id===$s['actor']&&in_array($v,['done','skip'],true)){$s['round']++;arena_round($s,$now);}
 else return false;
 arena_tick($s,$now);return true;
}
function arena_view(array $s,string $id,string $code,string $lang): array {
 $i=max(0,(int)array_search($lang,['en','fa','tr','ru'],true));$p=$s['phase'];$g=$s['game'];$players=[];$map=[];
 // Per-room opaque seat keys; never expose account IDs.
 foreach($s['players'] as $uid=>$x){$map[$uid]=$x['seat'];$v=['seat'=>$x['seat'],'name'=>$x['name'],'alive'=>$x['alive'],'team'=>$x['team']??null];if($p==='finished'&&$g==='mafia')$v['role']=$x['role'];if($g==='quiz')$v['score']=$s['scores'][$uid]??0;$players[]=$v;}
 $out=['code'=>$code,'game'=>$g,'name'=>$s['name'],'phase'=>$p,'rev'=>$s['rev'],'round'=>$s['round']??0,'deadline'=>$s['deadline'],'now'=>time(),'players'=>$players,'you'=>$map[$id],'host'=>$id===$s['owner'],'public'=>$s['public'],'language'=>$s['language'],'submitted'=>array_key_exists($id,$s['moves']),'min'=>arena_min($g),'scores'=>$g==='mime'?$s['scores']??[0,0]:null,'event'=>$s['event']??null];
 if($p==='finished')$out['winner']=$g==='quiz'?($map[$s['winner']]??$s['winner']):$s['winner'];
 if($g==='mafia'&&$p!=='lobby'){$out['role']=$s['players'][$id]['role'];if($out['role']==='mafia')$out['allies']=array_values(array_map(fn($uid)=>$s['players'][$uid]['name'],array_keys(array_filter($s['players'],fn($x)=>$x['role']==='mafia'))));$out['investigate']=$s['investigate'][$id]??null;if(in_array($id,arena_required($s),true)){$out['targets']=[];foreach(arena_live($s) as $uid){if(($p==='vote'||$out['role']==='detective')&&$uid===$id)continue;if($p==='night'&&$out['role']==='mafia'&&$s['players'][$uid]['role']==='mafia')continue;$out['targets'][]=['seat'=>$map[$uid],'name'=>$s['players'][$uid]['name']];}}}
 if($g==='quiz'&&in_array($p,['question','reveal'],true)){$q=arena_bank()['quiz'][$s['deck'][$s['round']]];$out['question']=$q[0][$i];$out['options']=array_map(fn($k)=>$q[1][$k][$i],$s['options']);if($p==='reveal')$out['correct']=array_search(0,$s['options'],true);}
 if(in_array($g,['mime','truth'],true)&&isset($s['actor'])){$out['actor']=$map[$s['actor']];if($p==='mime'&&$id===$s['actor'])$out['prompt']=arena_bank()['mime'][$s['deck'][$s['round']]][$i];if($p==='prompt')$out['prompt']=$s['prompt'][$i];}
 return $out;
}
function arena_record(PDO $db,array $s): void {
 if($s['phase']!=='finished'||!isset($s['match']))return;
 $q=$db->prepare('INSERT OR IGNORE INTO play_results(match_id,user_id,game,played,role,winner,points) SELECT ?,id,?,?,?,?,? FROM play_users WHERE id=?');
 foreach($s['players'] as $id=>$p){$g=$s['game'];$w=$s['winner'];$won=$g==='mafia'&&$w===($p['role']==='mafia'?'mafia':'town')||$g==='quiz'&&$w===$id;
  $sum=social_q($db,'SELECT COALESCE(SUM(points),0) FROM play_results WHERE user_id=? AND played>=?',[$id,strtotime('today UTC')])->fetchColumn();
  $points=$s['eligible']&&in_array($g,['quiz','mafia'],true)&&$w!=='draw'?max(0,min($won?10:2,100-(int)$sum)):0;
  // Do not store another player's private account ID in shared history.
  $q->execute([$s['match'],$g,time(),$p['role']??'player',$g==='quiz'?($w==='draw'?'draw':($won?'win':'loss')):$w,$points,$id]);
 }
}

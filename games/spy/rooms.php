<?php
declare(strict_types=1);
// RĀZ private multiplayer API. PHP 8.1+, PDO SQLite, HTTPS.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors', '0');
function reply(array $v, int $status=200): void {
    http_response_code($status);
    echo json_encode($v, JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE|JSON_THROW_ON_ERROR);
    exit;
}
class GameError extends RuntimeException { public int $status; public function __construct(string $message,int $status=400){parent::__construct($message);$this->status=$status;} }
function fail(string $message,int $status=400): void { throw new GameError($message,$status); }
function ms(): int {return (int) floor(microtime(true)*1000);}
function strvalue($v): string {return is_string($v)?$v:'';}
function bounded($v,int $min,int $max,int $default): int {return is_int($v)&&$v>=$min&&$v<=$max?$v:$default;}
function cfg(array $b): array {
    return ['spies'=>bounded($b['spies']??null,1,29,2),'minutes'=>bounded($b['minutes']??null,1,30,5),
    'category'=>in_array($b['category']??null,['all','food','animals','places','objects','nature','science','sports','culture'],true)?$b['category']:'all',
    'difficulty'=>in_array($b['difficulty']??null,['mixed','easy','medium','hard'],true)?$b['difficulty']:'mixed'];
}
function player($name): array {
    $name=trim(preg_replace('/[\x00-\x1F\x7F]/u','',strvalue($name))??'');
    if($name===''||preg_match('/^.{1,32}$/us',$name)!==1)fail('name_required');
    $token=bin2hex(random_bytes(32));
    return [['id'=>bin2hex(random_bytes(16)),'name'=>$name,'auth'=>hash('sha256',$token)],$token];
}
function roomcode(): string {
    $s='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';$out='';
    for($i=0;$i<8;$i++)$out.=$s[random_int(0,strlen($s)-1)];
    return $out;
}
function view(array $s,array $p,string $code,array $words): array {
    $result=$s['phase']==='result';$role=$s['phase']==='lobby'?null:(in_array($p['id'],$s['spyIds'],true)?'spy':'civilian');
    $players=[];
    foreach($s['players'] as $q){
        $entry=['id'=>$q['id'],'name'=>$q['name'],'host'=>$q['id']===$s['host'],'voted'=>isset($s['votes'][$q['id']])];
        if($result)$entry['votes']=count(array_filter($s['votes'],static function($ids)use($q){return in_array($q['id'],$ids,true);}));
        $players[]=$entry;
    }
    return ['code'=>$code,'phase'=>$s['phase'],'round'=>$s['round'],'cfg'=>$s['cfg'],'deadline'=>$s['deadline'],'serverTime'=>ms(),'you'=>$p['id'],'host'=>$p['id']===$s['host'],'role'=>$role,
      'word'=>$result||$role==='civilian'?($words[$s['word']]??null):null,'spyIds'=>$result?$s['spyIds']:[],'players'=>$players,'ownVote'=>$s['votes'][$p['id']]??[],'voteCount'=>count($s['votes'])];
}
$db=null;$inTx=false;
try{
    if(($_SERVER['REQUEST_METHOD']??'')!=='POST'){header('Allow: POST');fail('method',405);}
    // Only the same HTTPS site can use browser credentials. No CORS.
    $origin=$_SERVER['HTTP_ORIGIN']??'';
    $allowed=['https://bizdavar.com','https://www.bizdavar.com','https://play.bizdavar.com'];
    if($origin!==''&&!in_array($origin,$allowed,true))fail('origin',403);
    if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)fail('invalid',415);
    if((int)($_SERVER['CONTENT_LENGTH']??0)>4096)fail('too_large',413);
    $raw=file_get_contents('php://input',false,null,0,4097);
    if($raw===false||strlen($raw)>4096)fail('too_large',413);
    $b=json_decode($raw,true,16,JSON_THROW_ON_ERROR);if(!is_array($b))fail('invalid');
    $action=strvalue($b['action']??null);
    $words=json_decode(file_get_contents(__DIR__.'/words.json'),true,16,JSON_THROW_ON_ERROR);
    // Deliberately outside the web root. Do not fall back to a public directory.
    $root=realpath($_SERVER['DOCUMENT_ROOT']??'');
    $dbDir=getenv('RAZ_DATA_DIR')?:($root?dirname($root).'/.raz-data':'');
    if(!$root||$dbDir===''||!is_dir($dbDir))fail('unavailable',503);
    $real=realpath($dbDir);if(!$real||$real===$root||strpos($real,$root.DIRECTORY_SEPARATOR)===0)fail('unavailable',503);
    $dbFile=$real.'/rooms.sqlite3';
    if(is_link($dbFile))fail('unavailable',503);
    umask(0077);
    $db=new PDO('sqlite:'.$dbFile,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
    $db->exec('PRAGMA busy_timeout=5000');
    $now=ms();$ttl=12*60*60*1000;
    // State reads are read-only; mutations use an immediate transaction so no join/vote is lost.
    if($action==='state'){
        $code=strtoupper(trim(strvalue($b['code']??null)));if(!preg_match('/^[A-Z2-9]{8}$/D',$code))fail('bad_code');
        $token=strvalue($b['token']??null);if(strlen($token)!==64)fail('unauthorized',401);
        $st=$db->prepare('SELECT data,expires FROM rooms WHERE code=?');$st->execute([$code]);$row=$st->fetch(PDO::FETCH_ASSOC);
        if(!$row||(int)$row['expires']<$now)fail('not_found',404);
        $s=json_decode($row['data'],true,64,JSON_THROW_ON_ERROR);$auth=hash('sha256',$token);$p=null;
        foreach($s['players'] as $q)if(hash_equals($q['auth'],$auth)){$p=$q;break;}
        if(!$p)fail('unauthorized',401);
        reply(view($s,$p,$code,$words));
    }
    // Rate limit only anonymous room creation and joining. IPs are keyed hashes, not stored verbatim.
    if(in_array($action,['create','join'],true)){
        $db->exec('BEGIN IMMEDIATE');$inTx=true;
        $keyPath=$real.'/rate.key';$key=file_get_contents($keyPath);
        if($key===false||strlen($key)<32)fail('unavailable',503);
        $ip=strvalue($_SERVER['REMOTE_ADDR']??'unknown');$window=(int)floor(time()/60);$bucket=hash_hmac('sha256',$ip.'|'.$action,$key);
        $st=$db->prepare('INSERT INTO limits(bucket,window,hits) VALUES(?,?,1) ON CONFLICT(bucket,window) DO UPDATE SET hits=hits+1');$st->execute([$bucket,$window]);
        $st=$db->prepare('SELECT hits FROM limits WHERE bucket=? AND window=?');$st->execute([$bucket,$window]);$hits=(int)$st->fetchColumn();
        if($hits>($action==='create'?30:90)){$db->exec('COMMIT');$inTx=false;fail('rate_limit',429);}
        $st=$db->prepare('DELETE FROM limits WHERE window < ?');$st->execute([$window-10]);
        $st=$db->prepare('DELETE FROM rooms WHERE expires < ?');$st->execute([$now]);
        $db->exec('COMMIT');$inTx=false;
    }
    $db->exec('BEGIN IMMEDIATE');$inTx=true;
    if($action==='create'){
        [$p,$token]=player($b['name']??null);
        $s=['host'=>$p['id'],'players'=>[$p],'phase'=>'lobby','round'=>0,'cfg'=>cfg($b),'deadline'=>null,'word'=>null,'spyIds'=>[],'votes'=>[],'used'=>[]];
        for($i=0;$i<8;$i++){
            $code=roomcode();$st=$db->prepare('INSERT OR IGNORE INTO rooms(code,data,expires) VALUES(?,?,?)');
            $st->execute([$code,json_encode($s,JSON_THROW_ON_ERROR),$now+$ttl]);
            if($st->rowCount()){$db->exec('COMMIT');$inTx=false;reply(view($s,$p,$code,$words)+['token'=>$token]);}
        }fail('retry',503);
    }
    $code=strtoupper(trim(strvalue($b['code']??null)));if(!preg_match('/^[A-Z2-9]{8}$/D',$code))fail('bad_code');
    $st=$db->prepare('SELECT data,expires FROM rooms WHERE code=?');$st->execute([$code]);$row=$st->fetch(PDO::FETCH_ASSOC);
    if(!$row||(int)$row['expires']<$now)fail('not_found',404);
    $s=json_decode($row['data'],true,64,JSON_THROW_ON_ERROR);$token=null;
    if($action==='join'){
        if($s['phase']!=='lobby')fail('already_started',409);if(count($s['players'])>=30)fail('room_full',409);
        [$p,$token]=player($b['name']??null);$s['players'][]=$p;if(!$s['host'])$s['host']=$p['id'];
    }else{
        $rawToken=strvalue($b['token']??null);if(strlen($rawToken)!==64)fail('unauthorized',401);$auth=hash('sha256',$rawToken);$p=null;
        foreach($s['players'] as $q)if(hash_equals($q['auth'],$auth)){$p=$q;break;}
        if(!$p)fail('unauthorized',401);$host=$p['id']===$s['host'];
        switch($action){
        case 'config': if(!$host||$s['phase']!=='lobby')fail('not_allowed',403);$s['cfg']=cfg($b);break;
        case 'start':
            if(!$host||$s['phase']!=='lobby')fail('not_allowed',403);
            if(count($s['players'])<3)fail('need_players');if($s['cfg']['spies']>=count($s['players']))fail('too_many_spies');
            $pool=[];foreach($words as $i=>$w)if(($s['cfg']['category']==='all'||$w['category']===$s['cfg']['category'])&&($s['cfg']['difficulty']==='mixed'||$w['difficulty']===$s['cfg']['difficulty']))$pool[]=$i;
            if(!$pool)fail('no_words');$opts=array_values(array_diff($pool,$s['used']));
            if(!$opts){$s['used']=array_values(array_diff($s['used'],$pool));$opts=$pool;}
            $s['word']=$opts[random_int(0,count($opts)-1)];$s['used'][]=$s['word'];
            $ids=array_column($s['players'],'id');
            for($j=count($ids)-1;$j>0;$j--){$k=random_int(0,$j);[$ids[$j],$ids[$k]]=[$ids[$k],$ids[$j]];}
            $s['spyIds']=array_slice($ids,0,$s['cfg']['spies']);$s['phase']='play';$s['deadline']=$now+$s['cfg']['minutes']*60000;$s['round']++;$s['votes']=[];break;
        case 'open_vote':
            if($s['phase']!=='play'||(!$host&&$now<$s['deadline']))fail('not_allowed',403);$s['phase']='vote';break;
        case 'vote':
            if($s['phase']!=='vote'||isset($s['votes'][$p['id']]))fail('not_allowed',403);
            $ids=$b['ids']??null;if(!is_array($ids)||count($ids)!==$s['cfg']['spies'])fail('invalid_vote');
            $allowedIds=array_column($s['players'],'id');foreach($ids as $id)if(!is_string($id)||!in_array($id,$allowedIds,true))fail('invalid_vote');
            if(count(array_unique($ids))!==count($ids))fail('invalid_vote');$s['votes'][$p['id']]=array_values($ids);
            if(count($s['votes'])===count($s['players']))$s['phase']='result';break;
        case 'reveal': if(!$host||!in_array($s['phase'],['play','vote'],true))fail('not_allowed',403);$s['phase']='result';break;
        case 'next': if(!$host||$s['phase']!=='result')fail('not_allowed',403);$s['phase']='lobby';$s['word']=null;$s['spyIds']=[];$s['votes']=[];$s['deadline']=null;break;
        case 'leave': if($s['phase']!=='lobby')fail('not_allowed',403);$s['players']=array_values(array_filter($s['players'],static function($q)use($p){return $q['id']!==$p['id'];}));if($host)$s['host']=$s['players'][0]['id']??null;break;
        default: fail('invalid');
        }
    }
    $st=$db->prepare('UPDATE rooms SET data=?, expires=? WHERE code=?');$st->execute([json_encode($s,JSON_THROW_ON_ERROR),$now+$ttl,$code]);
    $db->exec('COMMIT');$inTx=false;reply(view($s,$p,$code,$words)+($token!==null?['token'=>$token]:[]));
}catch(GameError $e){if($inTx&&$db)$db->exec('ROLLBACK');reply(['error'=>$e->getMessage()],$e->status);}
catch(JsonException $e){if($inTx&&$db)$db->exec('ROLLBACK');reply(['error'=>'invalid'],400);}
catch(Throwable $e){if($inTx&&$db){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('RAZ API: '.get_class($e));reply(['error'=>'unavailable'],503);}

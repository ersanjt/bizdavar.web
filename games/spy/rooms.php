<?php
declare(strict_types=1);
// RĀZ private multiplayer API. PHP 8.1+, PDO SQLite, HTTPS.
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors', '0');
require_once __DIR__.'/metrics-lib.php';
require_once __DIR__.'/play-lib.php';
function reply(array $v, int $status=200): void {
    http_response_code($status);
    echo json_encode($v, JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE|JSON_THROW_ON_ERROR);
    exit;
}
class GameError extends RuntimeException { public int $status; public function __construct(string $message,int $status=400){parent::__construct($message);$this->status=$status;} }
function fail(string $message,int $status=400): void { throw new GameError($message,$status); }
function ms(): int {return (int) floor(microtime(true)*1000);}
function strvalue($v): string {return is_string($v)?$v:'';}
function bounded($v,int $min,int $max,int $default): int {if($v===null)return $default;if(!is_int($v)||$v<$min||$v>$max)fail('invalid_settings');return $v;}
function cfg(array $b): array {
    if(isset($b['category'])&&!in_array($b['category'],['all','food','animals','places','objects','nature','science','sports','culture'],true))fail('invalid_settings');
    if(isset($b['difficulty'])&&!in_array($b['difficulty'],['mixed','easy','medium','hard'],true))fail('invalid_settings');
    return ['spies'=>bounded($b['spies']??null,1,29,2),'minutes'=>bounded($b['minutes']??null,1,30,5),
    'category'=>in_array($b['category']??null,['all','food','animals','places','objects','nature','science','sports','culture'],true)?$b['category']:'all',
    'difficulty'=>in_array($b['difficulty']??null,['mixed','easy','medium','hard'],true)?$b['difficulty']:'mixed'];
}
function roomName($name): string {
    if($name===null||$name==='')return '';
    if(!is_string($name))fail('invalid_settings');
    $name=trim(preg_replace('/[\x00-\x1F\x7F]/u','',$name)??'');
    if($name!==''&&preg_match('/^.{1,48}$/us',$name)!==1)fail('invalid_settings');
    return $name;
}
function player($name,?string $provided=null): array {
    $name=trim(preg_replace('/[\x00-\x1F\x7F]/u','',strvalue($name))??'');
    if($name===''||preg_match('/^.{1,32}$/us',$name)!==1)fail('name_required');
    $token=$provided??bin2hex(random_bytes(32));
    return [['id'=>bin2hex(random_bytes(16)),'name'=>$name,'auth'=>hash('sha256',$token),'seen'=>ms()],$token];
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
    return ['code'=>$code,'roomName'=>$s['roomName']??'','phase'=>$s['phase'],'round'=>$s['round'],'cfg'=>$s['cfg'],'deadline'=>$s['deadline'],'serverTime'=>ms(),'you'=>$p['id'],'host'=>$p['id']===$s['host'],'role'=>$role,
      'word'=>$result||$role==='civilian'?($words[$s['word']]??null):null,'spyIds'=>$result?$s['spyIds']:[],'result'=>$result?($s['result']??raz_result($s)):null,'nextAt'=>$result?($s['resultAt']??0)+12000:0,'players'=>$players,'ownVote'=>$s['votes'][$p['id']]??[],'voteCount'=>count($s['votes'])];
}
function readRoom(PDO $db,string $code,int $now): array {
    $st=$db->prepare('SELECT data,expires FROM rooms WHERE code=?');$st->execute([$code]);$row=$st->fetch(PDO::FETCH_ASSOC);
    if(!$row||(int)$row['expires']<$now)fail('not_found',404);
    return json_decode($row['data'],true,64,JSON_THROW_ON_ERROR);
}
function authPlayer(array $s,string $token): array {
    if(!preg_match('/^[a-f0-9]{64}$/D',$token))fail('unauthorized',401);
    $hash=hash('sha256',$token);
    foreach($s['players'] as $q)if(hash_equals($q['auth'],$hash))return $q;
    fail('unauthorized',401);
}
function advance(array &$s,string $id,int $now): bool {
    $changed=false;$hostSeen=0;
    foreach($s['players'] as &$q){
        if($q['id']===$id && $now-($q['seen']??0)>=15000){$q['seen']=$now;$changed=true;}
        if($q['id']===$s['host'])$hostSeen=$q['seen']??0;
    }unset($q);
    if($s['host']!==$id && $now-$hostSeen>90000){$s['host']=$id;$changed=true;}
    if($s['phase']==='play' && $now>=$s['deadline']){$s['phase']='vote';$s['deadline']=$now+120000;$changed=true;}
    if($s['phase']==='vote' && $s['deadline']!==null && $now>=$s['deadline']){raz_finish($s,$now);$changed=true;}
    return $changed;
}
// Authenticated writes are admitted through an independent, short-lived limiter
// before taking a write lock on the shared room database. Read-only polls are unaffected.
function mutationLimit(string $dir,string $code,string $auth): void {
    $key=file_get_contents($dir.'/rate.key');
    if($key===false||strlen($key)<32)fail('unavailable',503);
    $path=$dir.'/mutation-limits.sqlite3';
    if(is_link($path))fail('unavailable',503);
    $bucket=hash_hmac('sha256','mutation|'.$code.'|'.$auth,$key);
    $now=time();$rate=null;$tx=false;
    try{
        $rate=new PDO('sqlite:'.$path,null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);
        $rate->exec('PRAGMA busy_timeout=50');
        $rate->exec('CREATE TABLE IF NOT EXISTS mutation_limits(bucket TEXT PRIMARY KEY,started INTEGER NOT NULL,hits INTEGER NOT NULL)');
        $rate->exec('BEGIN IMMEDIATE');$tx=true;
        $q=$rate->prepare('SELECT started,hits FROM mutation_limits WHERE bucket=?');$q->execute([$bucket]);$row=$q->fetch(PDO::FETCH_ASSOC);
        if($row&&(int)$row['started']>$now-60&&(int)$row['hits']>=60){$rate->exec('ROLLBACK');$tx=false;fail('rate_limit',429);}
        $active=$row&&(int)$row['started']>$now-60;
        $started=$active?(int)$row['started']:$now;
        $hits=$active?(int)$row['hits']+1:1;
        $q=$rate->prepare('INSERT INTO mutation_limits VALUES(?,?,?) ON CONFLICT(bucket) DO UPDATE SET started=excluded.started,hits=excluded.hits');$q->execute([$bucket,$started,$hits]);
        $q=$rate->prepare('DELETE FROM mutation_limits WHERE started<=?');$q->execute([$now-120]);
        $rate->exec('COMMIT');$tx=false;
    }catch(PDOException $e){if($tx&&$rate){try{$rate->exec('ROLLBACK');}catch(Throwable $ignored){}}if(in_array((int)($e->errorInfo[1]??0),[5,6],true))fail('rate_limit',429);throw $e;}
}
function persist(PDO $db,array $s,string $code): void {
    $st=$db->prepare('UPDATE rooms SET data=? WHERE code=?');$st->execute([json_encode($s,JSON_THROW_ON_ERROR),$code]);
}

$db=null;$inTx=false;
try{
    if(($_SERVER['HTTPS']??'')!=='on' && (int)($_SERVER['SERVER_PORT']??0)!==443)fail('https_required',403);
    if(($_SERVER['REQUEST_METHOD']??'')!=='POST'){header('Allow: POST');fail('method',405);}
    // Only the same HTTPS site can use browser credentials. No CORS.
    $origin=$_SERVER['HTTP_ORIGIN']??'';
    $allowed=['https://bizdavar.com'];
    if($origin!==''&&!in_array($origin,$allowed,true))fail('origin',403);
    if(stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0)fail('invalid',415);
    if((int)($_SERVER['CONTENT_LENGTH']??0)>4096)fail('too_large',413);
    $raw=file_get_contents('php://input',false,null,0,4097);
    if($raw===false||strlen($raw)>4096)fail('too_large',413);
    $b=json_decode($raw,true,16,JSON_THROW_ON_ERROR);if(!is_array($b))fail('invalid');
    $action=strvalue($b['action']??null);
    if(!in_array($action,['create','join','state','config','start','open_vote','vote','reveal','next','leave'],true))fail('invalid');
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
    $db->exec('PRAGMA busy_timeout=1500');
    $now=ms();$ttl=12*60*60*1000;
    // Validate room and authentication before taking a shared database write lock.
    $code='';$requestedToken=strvalue($b['token']??null);
    if($action!=='create'){
        $code=strtoupper(trim(strvalue($b['code']??null)));if(!preg_match('/^[A-Z2-9]{8}$/D',$code))fail('bad_code');
        if($action!=='join'){
            $s=readRoom($db,$code,$now);$p=authPlayer($s,$requestedToken);
            if($action==='state'){
                $probe=$s;
                if(!advance($probe,$p['id'],$now))reply(view($s,$p,$code,$words));
                mutationLimit($real,$code,$p['auth']);
                $db->exec('BEGIN IMMEDIATE');$inTx=true;
                $s=readRoom($db,$code,$now);$p=authPlayer($s,$requestedToken);
                $before=$s['phase'];if(advance($s,$p['id'],$now)){if($before!=='result'&&$s['phase']==='result')raz_record_finish($db,$s);persist($db,$s,$code);}
                $db->exec('COMMIT');$inTx=false;reply(view($s,$p,$code,$words));
            }
            mutationLimit($real,$code,$p['auth']);
        }
    }
    if(in_array($action,['create','join'],true)){
        $pending=strvalue($b['requestToken']??null);
        if($pending!==''&&!preg_match('/^[a-f0-9]{64}$/D',$pending))fail('invalid');
        [$newPlayer,$newToken]=player($b['name']??null,$pending!==''?$pending:null);
        $account=play_user($db);if($account)$newPlayer['account']=$account['id'];
    }
    // Rate limit only anonymous room creation and joining. IPs are keyed hashes, not stored verbatim.
    if(in_array($action,['create','join'],true)){
        $db->exec('BEGIN IMMEDIATE');$inTx=true;
        $keyPath=$real.'/rate.key';$key=file_get_contents($keyPath);
        if($key===false||strlen($key)<32)fail('unavailable',503);
        $ip=strvalue($_SERVER['REMOTE_ADDR']??'unknown'); // trusted proxy restoration must be configured in Apache, never trust a client-supplied forwarding header.
        $window=(int)floor(time()/60);$bucket=hash_hmac('sha256',$ip.'|'.$action,$key);
        $st=$db->prepare('INSERT INTO limits(bucket,window,hits) VALUES(?,?,1) ON CONFLICT(bucket,window) DO UPDATE SET hits=hits+1');$st->execute([$bucket,$window]);
        $st=$db->prepare('SELECT hits FROM limits WHERE bucket=? AND window=?');$st->execute([$bucket,$window]);$hits=(int)$st->fetchColumn();
        if($hits>($action==='create'?30:90)){$db->exec('COMMIT');$inTx=false;fail('rate_limit',429);}
        $st=$db->prepare('DELETE FROM limits WHERE window < ?');$st->execute([$window-10]);
        $st=$db->prepare('DELETE FROM rooms WHERE expires < ?');$st->execute([$now]);
        $db->exec('DELETE FROM create_requests WHERE NOT EXISTS (SELECT 1 FROM rooms WHERE rooms.code=create_requests.code)');
        $db->exec('COMMIT');$inTx=false;
    }
    $db->exec('BEGIN IMMEDIATE');$inTx=true;
    if($action==='create'){
        [$p,$token]=[$newPlayer,$newToken];
        if($pending!==''){$q=$db->prepare("SELECT r.code,r.data FROM create_requests c JOIN rooms r ON r.code=c.code WHERE r.expires>? AND c.auth=?");$q->execute([$now,$p['auth']]);$old=$q->fetch(PDO::FETCH_ASSOC);if($old){$prior=json_decode($old['data'],true,64,JSON_THROW_ON_ERROR);$member=authPlayer($prior,$token);$db->exec('COMMIT');$inTx=false;reply(view($prior,$member,$old['code'],$words)+['token'=>$token]);}}
        $s=['createAuth'=>$p['auth'],'host'=>$p['id'],'roomName'=>roomName($b['roomName']??null),'language'=>raz_language($b['language']??null),'players'=>[$p],'phase'=>'lobby','round'=>0,'cfg'=>cfg($b),'deadline'=>null,'word'=>null,'lastWord'=>null,'spyIds'=>[],'votes'=>[],'used'=>[]];
        for($i=0;$i<8;$i++){
            $code=roomcode();$st=$db->prepare('INSERT OR IGNORE INTO rooms(code,data,expires) VALUES(?,?,?)');
            $st->execute([$code,json_encode($s,JSON_THROW_ON_ERROR),$now+$ttl]);
            if($st->rowCount()){raz_metric($db,'online','room_created',$s['language']);raz_metric($db,'online','joined',$s['language'],[],'none',1);if($pending!==''){$q=$db->prepare('INSERT INTO create_requests(auth,code) VALUES(?,?)');$q->execute([$p['auth'],$code]);}$db->exec('COMMIT');$inTx=false;reply(view($s,$p,$code,$words)+['token'=>$token]);}
        }fail('retry',503);
    }
    $code=strtoupper(trim(strvalue($b['code']??null)));if(!preg_match('/^[A-Z2-9]{8}$/D',$code))fail('bad_code');
    $st=$db->prepare('SELECT data,expires FROM rooms WHERE code=?');$st->execute([$code]);$row=$st->fetch(PDO::FETCH_ASSOC);
    if(!$row||(int)$row['expires']<$now)fail('not_found',404);
    $s=json_decode($row['data'],true,64,JSON_THROW_ON_ERROR);$token=null;
    if($action==='join'){
        [$p,$token]=[$newPlayer,$newToken];foreach($s['players'] as $q)if(hash_equals($q['auth'],$p['auth'])){if($q['name']!==$p['name'])fail('name_taken',409);$db->exec('COMMIT');$inTx=false;reply(view($s,$q,$code,$words)+['token'=>$token]);}
        if($s['phase']!=='lobby')fail('already_started',409);if(count($s['players'])>=30)fail('room_full',409);
        foreach($s['players'] as $q){if($q['name']===$p['name'])fail('name_taken',409);if(isset($p['account'],$q['account'])&&$p['account']===$q['account'])fail('account_in_room',409);}$s['players'][]=$p;raz_metric($db,'online','joined',raz_language($b['language']??null),[],'none',1);if(!$s['host'])$s['host']=$p['id'];
    }else{
        $rawToken=strvalue($b['token']??null);if(strlen($rawToken)!==64)fail('unauthorized',401);$auth=hash('sha256',$rawToken);$p=null;
        foreach($s['players'] as $q)if(hash_equals($q['auth'],$auth)){$p=$q;break;}
        if(!$p)fail('unauthorized',401);foreach($s['players'] as &$member)if($member['id']===$p['id'])$member['seen']=$now;unset($member);$host=$p['id']===$s['host'];
        switch($action){
        case 'config': if(!$host||$s['phase']!=='lobby')fail('not_allowed',403);$s['cfg']=cfg($b);if(array_key_exists('roomName',$b))$s['roomName']=roomName($b['roomName']);break;
        case 'start':
            if(!$host||$s['phase']!=='lobby')fail('not_allowed',403);
            if(count($s['players'])<3)fail('need_players');if($s['cfg']['spies']>=count($s['players']))fail('too_many_spies');
            $pool=[];foreach($words as $i=>$w)if(($s['cfg']['category']==='all'||$w['category']===$s['cfg']['category'])&&($s['cfg']['difficulty']==='mixed'||$w['difficulty']===$s['cfg']['difficulty']))$pool[]=$i;
            if(!$pool)fail('no_words');$opts=array_values(array_diff($pool,$s['used']));
            if(!$opts){$s['used']=array_values(array_diff($s['used'],$pool));$opts=$pool;}
            if(count($opts)>1)$opts=array_values(array_diff($opts,[$s['lastWord']??null]));$s['word']=$opts[random_int(0,count($opts)-1)];$s['lastWord']=$s['word'];$s['used'][]=$s['word'];
            $ids=array_column($s['players'],'id');
            for($j=count($ids)-1;$j>0;$j--){$k=random_int(0,$j);[$ids[$j],$ids[$k]]=[$ids[$k],$ids[$j]];}
            $s['spyIds']=array_slice($ids,0,$s['cfg']['spies']);$s['phase']='play';$s['deadline']=$now+$s['cfg']['minutes']*60000;$s['round']++;$s['matchId']=bin2hex(random_bytes(16));$s['votes']=[];unset($s['result'],$s['resultAt']);$s['language']=raz_language($b['language']??null);raz_metric($db,'online','started',$s['language'],$s['cfg'],'none',count($s['players']));break;
        case 'open_vote':
            if($s['phase']!=='play'||(!$host&&$now<$s['deadline']))fail('not_allowed',403);$s['phase']='vote';$s['deadline']=$now+120000;break;
        case 'vote':
            if($s['phase']!=='vote'||isset($s['votes'][$p['id']]))fail('not_allowed',403);
            $ids=$b['ids']??null;if(!is_array($ids)||count($ids)!==$s['cfg']['spies'])fail('invalid_vote');
            $allowedIds=array_column($s['players'],'id');foreach($ids as $id)if(!is_string($id)||!in_array($id,$allowedIds,true))fail('invalid_vote');
            if(count(array_unique($ids))!==count($ids))fail('invalid_vote');$s['votes'][$p['id']]=array_values($ids);
            if(count($s['votes'])===count($s['players'])){raz_finish($s,$now);raz_record_finish($db,$s);}break;
        case 'reveal': if(!$host||!in_array($s['phase'],['play','vote'],true))fail('not_allowed',403);raz_finish($s,$now);raz_record_finish($db,$s);break;
        case 'next': if(!$host||$s['phase']!=='result')fail('not_allowed',403);if($now<($s['resultAt']??0)+12000)fail('result_wait',409);$s['phase']='lobby';$s['word']=null;$s['spyIds']=[];$s['votes']=[];$s['deadline']=null;break;
        case 'leave': if($s['phase']!=='lobby')fail('not_allowed',403);$s['players']=array_values(array_filter($s['players'],static function($q)use($p){return $q['id']!==$p['id'];}));if($host)$s['host']=$s['players'][0]['id']??null;break;
        default: fail('invalid');
        }
    }
    $st=$db->prepare('UPDATE rooms SET data=?, expires=? WHERE code=?');$st->execute([json_encode($s,JSON_THROW_ON_ERROR),$now+$ttl,$code]);
    $db->exec('COMMIT');$inTx=false;reply(view($s,$p,$code,$words)+($token!==null?['token'=>$token]:[]));
}catch(GameError $e){if($inTx&&$db)$db->exec('ROLLBACK');reply(['error'=>$e->getMessage()],$e->status);}
catch(JsonException $e){if($inTx&&$db)$db->exec('ROLLBACK');reply(['error'=>'invalid'],400);}
catch(Throwable $e){if($inTx&&$db){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('RAZ API: '.get_class($e));reply(['error'=>'unavailable'],503);}

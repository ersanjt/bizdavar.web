<?php
declare(strict_types=1);
require_once __DIR__.'/origin-lib.php';
require_once __DIR__.'/play-lib.php';
require_once __DIR__.'/google-lib.php';
header('Cache-Control: private, no-store, max-age=0');
header('Referrer-Policy: no-referrer');
header('X-Robots-Tag: noindex, nofollow');
ini_set('display_errors','0');
const GOOGLE_STATE='__Host-BizdavarGoogleState';
// Registered with Google. bizdavar.com forwards this address to play.bizdavar.com (.htaccess),
// where the state cookie lives, so the Google Cloud settings do not change.
const GOOGLE_CALLBACK='https://bizdavar.com/games/spy/google-login.php';
function google_redirect(string $locale,string $result): never {
    if(!in_array($locale,['en','fa','tr','ru'],true))$locale='en';
    header('Location: /spy/'.($locale==='en'?'':$locale).'?google='.$result.'#profile-open',true,303);exit;
}
function google_cookie(string $v): void {
    setcookie(GOOGLE_STATE,$v,['expires'=>$v===''?time()-3600:time()+600,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Lax']);
}
$locale='en';$db=null;$tx=false;
try{
    if(($_SERVER['HTTPS']??'')!=='on'&&(int)($_SERVER['SERVER_PORT']??0)!==443)throw new RuntimeException('https');
    $root=realpath($_SERVER['DOCUMENT_ROOT']??'');
    $dir=realpath(getenv('RAZ_DATA_DIR')?:($root?dirname($root).'/.raz-data':''));
    if(!$root||!$dir||$dir===$root||str_starts_with($dir,$root.DIRECTORY_SEPARATOR)||is_link($dir.'/rooms.sqlite3')||!is_file($dir.'/rooms.sqlite3'))throw new RuntimeException('data');
    $cfg=google_config($dir);$key=file_get_contents($dir.'/rate.key');
    if(!$cfg||!is_string($key)||strlen($key)<32||!extension_loaded('curl'))throw new RuntimeException('disabled');
    $db=new PDO('sqlite:'.$dir.'/rooms.sqlite3',null,null,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]);$db->exec('PRAGMA busy_timeout=1500');
    if(($_SERVER['REQUEST_METHOD']??'')==='POST'){
        if(!play_origin_ok()||(int)($_SERVER['CONTENT_LENGTH']??0)>2048)throw new RuntimeException('origin');
        $locale=is_string($_POST['locale']??null)&&in_array($_POST['locale'],['en','fa','tr','ru'],true)?$_POST['locale']:'en';
        $mode=($_POST['mode']??'')==='delete'?'delete':'login';
        $current=play_user($db);
        if($mode==='delete'&&!$current)throw new RuntimeException('session');
        if($mode==='login'&&$current)throw new RuntimeException('session');
        google_rate($db,$key,'start');
        $state=google_b64(random_bytes(32));$verifier=google_b64(random_bytes(48));
        google_cookie(google_state_encode(['state'=>$state,'verifier'=>$verifier,'locale'=>$locale,'mode'=>$mode,'session'=>$mode==='delete'?hash('sha256',play_token()):'','expires'=>time()+600],$key));
        $args=['client_id'=>$cfg['client_id'],'redirect_uri'=>GOOGLE_CALLBACK,'response_type'=>'code','scope'=>'openid','state'=>$state,'code_challenge'=>google_b64(hash('sha256',$verifier,true)),'code_challenge_method'=>'S256','prompt'=>'select_account','hl'=>$locale];
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['url'=>'https://accounts.google.com/o/oauth2/v2/auth?'.http_build_query($args,'','&',PHP_QUERY_RFC3986)],JSON_THROW_ON_ERROR);exit;
    }
    if(($_SERVER['REQUEST_METHOD']??'')!=='GET')throw new RuntimeException('method');
    $raw=$_COOKIE[GOOGLE_STATE]??'';$state=is_string($raw)?google_state_decode($raw,$key):null;
    google_cookie('');
    if(!$state||!is_string($_GET['state']??null)||!hash_equals($state['state'],$_GET['state']))throw new RuntimeException('state');
    $locale=$state['locale'];$code=$_GET['code']??'';
    if(!is_string($code)||$code===''||strlen($code)>2048)throw new RuntimeException('code');
    google_rate($db,$key,'callback');
    // OAuth code exchange and UserInfo are direct TLS requests to Google.
    // The browser never supplies a user ID or access token. Only the authenticated subject is retained.
    $token=google_request('https://oauth2.googleapis.com/token',['code'=>$code,'client_id'=>$cfg['client_id'],'client_secret'=>$cfg['client_secret'],'redirect_uri'=>GOOGLE_CALLBACK,'grant_type'=>'authorization_code','code_verifier'=>$state['verifier']]);
    if(!is_string($token['access_token']??null)||strtolower((string)($token['token_type']??''))!=='bearer')throw new RuntimeException('token');
    $user=google_request('https://openidconnect.googleapis.com/v1/userinfo',null,$token['access_token']);
    $subject=google_subject_key(is_string($user['sub']??null)?$user['sub']:'',$key);
    $db->exec('BEGIN IMMEDIATE');$tx=true;
    $q=$db->prepare('SELECT user_id FROM play_google WHERE subject=?');$q->execute([$subject]);$id=$q->fetchColumn();
    if($state['mode']==='delete'){
        $q=$db->prepare('SELECT user_id FROM play_sessions WHERE token=? AND expires>?');$q->execute([$state['session'],time()]);$current=$q->fetchColumn();
        if(!$id||$current!==$id)throw new RuntimeException('identity');
        foreach(['play_sessions','play_results','play_google'] as $table){$q=$db->prepare('DELETE FROM '.$table.' WHERE user_id=?');$q->execute([$id]);}
        $q=$db->prepare('DELETE FROM play_users WHERE id=?');$q->execute([$id]);$db->exec('COMMIT');$tx=false;play_cookie('');google_redirect($locale,'deleted');
    }
    if(!$id){
        $id=bin2hex(random_bytes(16));$handle='player_'.bin2hex(random_bytes(6));
        $pw=password_hash(bin2hex(random_bytes(32)),PASSWORD_DEFAULT);
        $q=$db->prepare('INSERT INTO play_users VALUES(?,?,?,?,0,?)');$q->execute([$id,$handle,$pw,hash('sha256',random_bytes(32)),time()]);
        $q=$db->prepare('INSERT INTO play_google VALUES(?,?)');$q->execute([$subject,$id]);
    }
    $session=play_session($db,$id);$db->exec('COMMIT');$tx=false;play_cookie($session);google_redirect($locale,'ok');
}catch(Throwable $e){if($tx&&$db){try{$db->exec('ROLLBACK');}catch(Throwable $ignored){}}error_log('Play Google OAuth: '.get_class($e));google_redirect($locale,'error');}

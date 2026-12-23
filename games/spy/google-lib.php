<?php
declare(strict_types=1);
// Credentials stay in the private data directory, not in public_html or Git.
function google_config(string $dir): ?array {
    $path=$dir.'/google-oauth.json';
    if(!is_file($path)||is_link($path)||((fileperms($path)&077)!==0))return null;
    $cfg=json_decode((string)file_get_contents($path),true);
    if(!is_array($cfg)||!is_string($cfg['client_id']??null)||!is_string($cfg['client_secret']??null))return null;
    if(!preg_match('/^[0-9]+-[a-zA-Z0-9_-]+\.apps\.googleusercontent\.com$/D',$cfg['client_id'])||strlen($cfg['client_secret'])<16)return null;
    return $cfg;
}
function google_b64(string $s): string {return rtrim(strtr(base64_encode($s),'+/','-_'),'=');}
function google_state_encode(array $data,string $key): string {
    $payload=google_b64(json_encode($data,JSON_THROW_ON_ERROR));
    return $payload.'.'.hash_hmac('sha256',$payload,$key);
}
function google_state_decode(string $cookie,string $key): ?array {
    if(strlen($cookie)>2048||substr_count($cookie,'.')!==1)return null;
    [$payload,$mac]=explode('.',$cookie,2);
    if(!hash_equals(hash_hmac('sha256',$payload,$key),$mac))return null;
    $data=json_decode((string)base64_decode(strtr($payload,'-_','+/'),true),true);
    if(!is_array($data)||!is_int($data['expires']??null)||$data['expires']<time())return null;
    return $data;
}
function google_request(string $url,?array $form=null,?string $access=null): array {
    // Fixed provider endpoints. Never follow redirects or accept URLs from the browser.
    if(!in_array($url,['https://oauth2.googleapis.com/token','https://openidconnect.googleapis.com/v1/userinfo'],true))throw new RuntimeException('endpoint');
    $ch=curl_init($url);
    $headers=['Accept: application/json'];
    if($access!==null){
        if(strlen($access)>4096||preg_match('/[\x00-\x20\x7f]/',$access))throw new RuntimeException('token');
        $headers[]='Authorization: Bearer '.$access;
    }
    $opts=[CURLOPT_RETURNTRANSFER=>true,CURLOPT_FOLLOWLOCATION=>false,CURLOPT_CONNECTTIMEOUT=>5,CURLOPT_TIMEOUT=>10,CURLOPT_SSL_VERIFYPEER=>true,CURLOPT_SSL_VERIFYHOST=>2,CURLOPT_HTTPHEADER=>$headers];
    if($form!==null){$opts[CURLOPT_POST]=true;$opts[CURLOPT_POSTFIELDS]=http_build_query($form,'','&',PHP_QUERY_RFC3986);}
    curl_setopt_array($ch,$opts);
    $raw=curl_exec($ch);$status=(int)curl_getinfo($ch,CURLINFO_RESPONSE_CODE);curl_close($ch);
    if($status!==200||!is_string($raw)||strlen($raw)>65536)throw new RuntimeException('provider');
    $value=json_decode($raw,true,16,JSON_THROW_ON_ERROR);
    if(!is_array($value))throw new RuntimeException('provider');
    return $value;
}
function google_subject_key(string $sub,string $key): string {
    if($sub===''||strlen($sub)>255||preg_match('/[\x00-\x20\x7f]/',$sub))throw new RuntimeException('subject');
    return hash_hmac('sha256','google-sub|'.$sub,$key);
}

function google_rate(PDO $db,string $key,string $stage): void {
    $bucket=hash_hmac('sha256','google|'.$stage.'|'.(string)($_SERVER['REMOTE_ADDR']??'unknown'),$key);
    $window=(int)floor(time()/900);
    $db->exec('BEGIN IMMEDIATE');
    try{
        $q=$db->prepare('INSERT INTO play_rate VALUES(?,?,1) ON CONFLICT(bucket,window) DO UPDATE SET hits=hits+1');
        $q->execute([$bucket,$window]);
        $q=$db->prepare('SELECT hits FROM play_rate WHERE bucket=? AND window=?');$q->execute([$bucket,$window]);$hits=(int)$q->fetchColumn();
        $q=$db->prepare('DELETE FROM play_rate WHERE window<?');$q->execute([$window-2]);
        $db->exec('COMMIT');
    }catch(Throwable $e){$db->exec('ROLLBACK');throw $e;}
    if($hits>25)throw new RuntimeException('rate');
}

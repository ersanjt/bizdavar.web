<?php
declare(strict_types=1);
// The Play identity and score tables are separate from BizHub. No CRM credentials.
require_once __DIR__.'/social-lib.php';
require_once __DIR__.'/arena-lib.php';
const PLAY_COOKIE='__Host-BizdavarPlay';
function play_schema(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS play_users(id TEXT PRIMARY KEY,handle TEXT NOT NULL UNIQUE,password TEXT NOT NULL,recovery TEXT NOT NULL,public_rank INTEGER NOT NULL DEFAULT 0,created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS play_sessions(token TEXT PRIMARY KEY,user_id TEXT NOT NULL,expires INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS play_sessions_user ON play_sessions(user_id);
    CREATE INDEX IF NOT EXISTS play_sessions_expires ON play_sessions(expires);
    CREATE TABLE IF NOT EXISTS play_results(match_id TEXT NOT NULL,user_id TEXT NOT NULL,game TEXT NOT NULL,played INTEGER NOT NULL,role TEXT NOT NULL,winner TEXT NOT NULL,points INTEGER NOT NULL,PRIMARY KEY(match_id,user_id));
    CREATE INDEX IF NOT EXISTS play_results_user ON play_results(user_id,played);
    CREATE TABLE IF NOT EXISTS play_google(subject TEXT PRIMARY KEY,user_id TEXT NOT NULL UNIQUE);
    CREATE TABLE IF NOT EXISTS play_rate(bucket TEXT NOT NULL,window INTEGER NOT NULL,hits INTEGER NOT NULL,PRIMARY KEY(bucket,window));");
    social_schema($db);
    arena_schema($db);
}
function play_token(): string { $t=$_COOKIE[PLAY_COOKIE]??'';return is_string($t)&&preg_match('/^[a-f0-9]{64}$/D',$t)?$t:''; }
function play_user(PDO $db): ?array {
    $t=play_token();if($t==='')return null;
    $q=$db->prepare('SELECT u.id,u.handle,u.public_rank FROM play_users u JOIN play_sessions s ON u.id=s.user_id WHERE s.token=? AND s.expires>?');
    $q->execute([hash('sha256',$t),time()]);$r=$q->fetch(PDO::FETCH_ASSOC);return $r?:null;
}
function play_session(PDO $db,string $id): string {
    $t=bin2hex(random_bytes(32));$q=$db->prepare('INSERT INTO play_sessions VALUES(?,?,?)');$q->execute([hash('sha256',$t),$id,time()+86400*7]);return $t;
}
function play_cookie(string $t): void {
    setcookie(PLAY_COOKIE,$t,['expires'=>$t===''?time()-3600:time()+86400*7,'path'=>'/','secure'=>true,'httponly'=>true,'samesite'=>'Strict']);
}
function play_record(PDO $db,array $s): void {
    if(!isset($s['matchId'])||!preg_match('/^[a-f0-9]{32}$/D',$s['matchId'])||!isset($s['result']))return;
    $winner=$s['result']['winner'];
    $q=$db->prepare('INSERT OR IGNORE INTO play_results(match_id,user_id,game,played,role,winner,points) SELECT ?,id,?,?,?,?,? FROM play_users WHERE id=?');
    foreach($s['players'] as $p){
        $id=$p['account']??null;if(!is_string($id))continue;
        $role=in_array($p['id'],$s['spyIds'],true)?'spy':'civilian';
        $won=$winner===($role==='spy'?'spies':'civilians');
        // Only completed, unanimously submitted online votes earn casual points.
        $points=0;
        if($winner!=='undecided'&&$s['result']['votes']===$s['result']['players']){
            $sum=$db->prepare('SELECT COALESCE(SUM(points),0) FROM play_results WHERE user_id=? AND played>=?');
            $sum->execute([$id,strtotime('today UTC')]);$points=max(0,min($won?10:2,100-(int)$sum->fetchColumn()));
        }
        $q->execute([$s['matchId'],'raz',time(),$role,$winner,$points,$id]);
    }
}

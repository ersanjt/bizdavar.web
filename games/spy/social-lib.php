<?php
declare(strict_types=1);
// Shared Play identity, privacy-preserving presence, invitations and party roster.
function social_schema(PDO $db): void {
    $db->exec("CREATE TABLE IF NOT EXISTS social_profiles(user_id TEXT PRIMARY KEY,nickname TEXT NOT NULL DEFAULT '',avatar TEXT NOT NULL DEFAULT 'bizi',discover INTEGER NOT NULL DEFAULT 0,seen INTEGER NOT NULL DEFAULT 0);
    CREATE INDEX IF NOT EXISTS social_presence ON social_profiles(discover,seen);
    CREATE TABLE IF NOT EXISTS social_friends(a TEXT NOT NULL,b TEXT NOT NULL,requester TEXT NOT NULL,accepted INTEGER NOT NULL DEFAULT 0,created INTEGER NOT NULL,PRIMARY KEY(a,b));
    CREATE INDEX IF NOT EXISTS social_friend_b ON social_friends(b);
    CREATE TABLE IF NOT EXISTS social_blocks(owner TEXT NOT NULL,target TEXT NOT NULL,PRIMARY KEY(owner,target));
    CREATE TABLE IF NOT EXISTS social_parties(id TEXT PRIMARY KEY,owner TEXT NOT NULL UNIQUE,name TEXT NOT NULL,created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS social_members(user_id TEXT PRIMARY KEY,party_id TEXT NOT NULL,joined INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS social_party_member ON social_members(party_id);
    CREATE TABLE IF NOT EXISTS social_invites(id TEXT PRIMARY KEY,sender TEXT NOT NULL,recipient TEXT NOT NULL,kind TEXT NOT NULL,object TEXT NOT NULL,expires INTEGER NOT NULL,UNIQUE(sender,recipient,kind,object));
    CREATE INDEX IF NOT EXISTS social_inbox ON social_invites(recipient,expires);
    CREATE TABLE IF NOT EXISTS social_open_rooms(code TEXT PRIMARY KEY,owner TEXT NOT NULL UNIQUE,created INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS social_invite_cooldown(sender TEXT NOT NULL,recipient TEXT NOT NULL,kind TEXT NOT NULL,at INTEGER NOT NULL,PRIMARY KEY(sender,recipient,kind));
    CREATE TABLE IF NOT EXISTS social_rate(user_id TEXT NOT NULL,window INTEGER NOT NULL,hits INTEGER NOT NULL,PRIMARY KEY(user_id,window));
    CREATE TRIGGER IF NOT EXISTS social_user_delete AFTER DELETE ON play_users BEGIN
      DELETE FROM social_profiles WHERE user_id=OLD.id; DELETE FROM social_friends WHERE a=OLD.id OR b=OLD.id;
      DELETE FROM social_blocks WHERE owner=OLD.id OR target=OLD.id;
      DELETE FROM social_invites WHERE sender=OLD.id OR recipient=OLD.id OR (kind='party' AND object IN (SELECT id FROM social_parties WHERE owner=OLD.id));
      DELETE FROM social_members WHERE user_id=OLD.id OR party_id IN (SELECT id FROM social_parties WHERE owner=OLD.id);
      DELETE FROM social_parties WHERE owner=OLD.id; DELETE FROM social_open_rooms WHERE owner=OLD.id;
      DELETE FROM social_rate WHERE user_id=OLD.id; DELETE FROM social_invite_cooldown WHERE sender=OLD.id OR recipient=OLD.id;
    END;");
}
function social_q(PDO $db,string $sql,array $args=[]): PDOStatement {$q=$db->prepare($sql);$q->execute($args);return $q;}
function social_blocked(PDO $db,string $a,string $b): bool {return (bool)social_q($db,'SELECT 1 FROM social_blocks WHERE (owner=? AND target=?) OR (owner=? AND target=?)',[$a,$b,$b,$a])->fetchColumn();}
function social_pair(string $a,string $b): array {return strcmp($a,$b)<0?[$a,$b]:[$b,$a];}
function social_friend(PDO $db,string $a,string $b): ?array {$q=social_q($db,'SELECT * FROM social_friends WHERE a=? AND b=?',social_pair($a,$b));return $q->fetch(PDO::FETCH_ASSOC)?:null;}
function social_person(PDO $db,string $id): ?array {
    $r=social_q($db,"SELECT u.handle,COALESCE(NULLIF(p.nickname,''),u.handle) AS nickname,COALESCE(p.avatar,'bizi') AS avatar,COALESCE(p.discover,0) AS discover,COALESCE(p.seen,0) AS seen FROM play_users u LEFT JOIN social_profiles p ON p.user_id=u.id WHERE u.id=?",[$id])->fetch(PDO::FETCH_ASSOC);if(!$r)return null;
    return ['handle'=>$r['handle'],'nickname'=>$r['nickname'],'avatar'=>$r['avatar'],'online'=>(int)$r['discover']===1&&(int)$r['seen']>=time()-90,'discover'=>(int)$r['discover']===1];
}
function social_target(PDO $db,string $handle): ?string {if(!preg_match('/^[a-z0-9_]{3,24}$/D',$handle))return null;$id=social_q($db,'SELECT id FROM play_users WHERE handle=?',[$handle])->fetchColumn();return is_string($id)?$id:null;}
function social_name($value,int $max): ?string {if(!is_string($value))return null;$value=trim($value);return preg_match('/^[\p{L}\p{N}][\p{L}\p{M}\p{N} _.-]{0,'.($max-1).'}$/uD',$value)===1?$value:null;}
function social_room(PDO $db,string $code,string $owner): ?array {
    if(!preg_match('/^[A-Z2-9]{8}$/D',$code))return null;
    $raw=social_q($db,'SELECT data FROM rooms WHERE code=? AND expires>?',[$code,(int)(microtime(true)*1000)])->fetchColumn();if(!is_string($raw)){
      $raw=social_q($db,'SELECT data FROM arena_rooms WHERE code=? AND owner=? AND expires>?',[$code,$owner,time()])->fetchColumn();
      if(!is_string($raw))return null;$s=json_decode($raw,true,64,JSON_THROW_ON_ERROR);
      if($s['phase']!=='lobby'||count($s['players'])>=16)return null;
      return ['code'=>$code,'name'=>$s['name'],'count'=>count($s['players']),'language'=>$s['language'],'game'=>$s['game']];
    }
    $s=json_decode($raw,true,64,JSON_THROW_ON_ERROR);if(($s['phase']??'')!=='lobby'||count($s['players']??[])>=30)return null;
    foreach($s['players'] as $p)if(($p['account']??'')===$owner&&$p['id']===$s['host'])return ['code'=>$code,'name'=>$s['roomName']??'','count'=>count($s['players']),'language'=>$s['language']??'en','game'=>'spy'];return null;
}
function social_party(PDO $db,string $id): ?array {return social_q($db,'SELECT p.* FROM social_members m JOIN social_parties p ON p.id=m.party_id WHERE m.user_id=?',[$id])->fetch(PDO::FETCH_ASSOC)?:null;}

<?php
declare(strict_types=1);
require __DIR__.'/../games/spy/google-lib.php';
function check(bool $success): void {if(!$success)throw new RuntimeException('Google OAuth test failed');}
$key=random_bytes(32);$state=['state'=>'test','verifier'=>'test','expires'=>time()+60,'locale'=>'fa'];
$cookie=google_state_encode($state,$key);
check(google_state_decode($cookie,$key)===$state);
check(google_state_decode($cookie.'x',$key)===null);
check(google_state_decode($cookie,random_bytes(32))===null);
check(google_state_decode(google_state_encode(['expires'=>time()-1],$key),$key)===null);
check(google_subject_key('subject-1',$key)===google_subject_key('subject-1',$key));
check(google_subject_key('subject-1',$key)!==google_subject_key('subject-2',$key));
try{google_subject_key("bad\nsubject",$key);throw new LogicException('Expected rejection');}catch(RuntimeException $e){}
check(google_config(sys_get_temp_dir().'/nonexistent-bizdavar-oauth')===null);
echo "PASS: OAuth state integrity, expiry, stable pseudonymous subject and fail-closed configuration\n";

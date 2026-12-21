<?php
if(PHP_SAPI!=='cli')exit(1);
$dir=$argv[1]??'';if(!str_starts_with($dir,sys_get_temp_dir().DIRECTORY_SEPARATOR)||!is_file($dir.'/rooms.sqlite3'))exit(1);
$db=new PDO('sqlite:'.$dir.'/rooms.sqlite3');
$checks=[["SELECT SUM(total) FROM raz_daily WHERE mode='online' AND event='room_created'",2],["SELECT SUM(total) FROM raz_daily WHERE mode='online' AND event='joined'",8],["SELECT SUM(total) FROM raz_daily WHERE mode='online' AND event='started'",7],["SELECT SUM(total) FROM raz_daily WHERE mode='online' AND event='finished' AND winner='civilians'",5],["SELECT SUM(total) FROM raz_daily WHERE mode='online' AND event='finished' AND winner='spies'",1],["SELECT SUM(total) FROM raz_daily WHERE mode='online' AND event='finished' AND winner='undecided'",1],["SELECT SUM(total) FROM raz_daily WHERE mode='local' AND event='started'",1]];
foreach($checks as [$sql,$expected])if((int)$db->query($sql)->fetchColumn()!==$expected)throw new RuntimeException('Incorrect metric: '.$sql);
require __DIR__.'/../games/spy/metrics-lib.php';
$s=['players'=>[['id'=>'a'],['id'=>'b'],['id'=>'c'],['id'=>'d']],'spyIds'=>['a'],'votes'=>['a'=>['b'],'b'=>['a']]];
if(raz_result($s)['winner']!=='spies'||!raz_result($s)['tie'])throw new RuntimeException('Tie not handled');
echo "PASS: result, tie, anonymous metrics, idempotence\n";

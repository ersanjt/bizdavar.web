<?php
declare(strict_types=1);
require_once __DIR__."/play-lib.php";
function raz_language($v): string {return in_array($v,['fa','en','tr','ru'],true)?$v:'unknown';}
function raz_metric(PDO $db,string $mode,string $event,string $lang,array $cfg=[],string $winner='none',int $players=0): void {
    $q=$db->prepare("INSERT INTO raz_daily(day,mode,event,lang,difficulty,category,winner,total,player_seats) VALUES(?,?,?,?,?,?,?,1,?) ON CONFLICT(day,mode,event,lang,difficulty,category,winner) DO UPDATE SET total=total+1,player_seats=player_seats+excluded.player_seats");
    $q->execute([gmdate('Y-m-d'),$mode,$event,$lang,$cfg['difficulty']??'none',$cfg['category']??'none',$winner,$players]);
}
function raz_result(array $s): array {
    $n=count($s['players']);$k=count($s['spyIds']);$counts=array_fill_keys(array_column($s['players'],'id'),0);
    foreach($s['votes'] as $ids)foreach($ids as $id)if(isset($counts[$id]))$counts[$id]++;
    arsort($counts,SORT_NUMERIC);$ranked=array_keys($counts);$values=array_values($counts);$suspects=array_slice($ranked,0,$k);
    $tie=$k>0&&isset($values[$k])&&$values[$k-1]===$values[$k];
    $enough=count($s['votes'])>=$n/2 && $k>0;
    $correct=count(array_intersect($suspects,$s['spyIds']));
    return ['winner'=>!$enough?'undecided':(!$tie&&$correct===$k?'civilians':'spies'),'suspects'=>$enough&&!$tie?$suspects:[],'tie'=>$enough&&$tie,'votes'=>count($s['votes']),'players'=>$n];
}
function raz_finish(array &$s,int $now): void {
    $s['phase']='result';$s['result']=raz_result($s);$s['resultAt']=$now;$s['deadline']=null;
}
function raz_record_finish(PDO $db,array $s): void {
    play_record($db,$s);
    raz_metric($db,'online','finished',$s['language']??'unknown',$s['cfg'],$s['result']['winner'],$s['result']['players']);
}

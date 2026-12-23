<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: private, no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');
// Country is a presentation hint only; never used as proof of identity or authorization.
$country=strtoupper((string)($_SERVER['HTTP_CF_IPCOUNTRY']??''));
$lang=match($country){'IR'=>'fa','TR'=>'tr','RU','BY','KZ','KG'=>'ru',default=>null};
if(!$lang){
    foreach(explode(',',(string)($_SERVER['HTTP_ACCEPT_LANGUAGE']??'')) as $item){
        $candidate=strtolower(substr(trim($item),0,2));
        if(in_array($candidate,['en','fa','tr','ru'],true)){$lang=$candidate;break;}
    }
}
echo json_encode(['language'=>$lang??'en']);

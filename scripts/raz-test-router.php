<?php
// Local CI only, not deployed under public_html.
if (PHP_SAPI !== 'cli-server' || !in_array($_SERVER['REMOTE_ADDR']??'', ['127.0.0.1','::1'],true)) { http_response_code(404); exit; }
$_SERVER['HTTP_HOST']='play.bizdavar.com'; // endpoints compare Origin with the host
$root=realpath(__DIR__.'/../games/spy');
$path=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
if($path==='/google-login.php'){$_SERVER['HTTPS']='on';$_SERVER['DOCUMENT_ROOT']=$root;require $root.'/google-login.php';return true;}
if($path==='/locale.php'){require $root.'/locale.php';return true;}
if($path==='/arena.php'){$_SERVER['HTTPS']='on';$_SERVER['DOCUMENT_ROOT']=$root;require $root.'/arena.php';return true;}
if($path==='/social.php'){$_SERVER['HTTPS']='on';$_SERVER['DOCUMENT_ROOT']=$root;require $root.'/social.php';return true;}
if($path==='/account.php'){$_SERVER['HTTPS']='on';$_SERVER['DOCUMENT_ROOT']=$root;require $root.'/account.php';return true;}
if($path==='/metrics.php'){$_SERVER['HTTPS']='on';$_SERVER['DOCUMENT_ROOT']=$root;require $root.'/metrics.php';return true;}
if($path==='/rooms.php'){
    $_SERVER['HTTPS']='on';$_SERVER['DOCUMENT_ROOT']=$root;
    unset($_SERVER['HTTP_ORIGIN']); // test transport is loopback only; production origin checks tested separately.
    require $root.'/rooms.php';return true;
}
if(str_ends_with($path,'.php')){http_response_code(404);return true;}
if($path==='/')$path='/index.html';
if(in_array($path,['/fa','/ru','/tr'],true))$path.='.html';
$file=realpath($root.$path);
if(!$file||strpos($file,$root.'/')!==0||!is_file($file)){http_response_code(404);return true;}
$types=['html'=>'text/html; charset=utf-8','js'=>'application/javascript','json'=>'application/json','css'=>'text/css','png'=>'image/png'];
header('Content-Type: '.($types[pathinfo($file,PATHINFO_EXTENSION)]??'application/octet-stream'));readfile($file);return true;

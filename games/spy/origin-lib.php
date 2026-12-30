<?php
declare(strict_types=1);
// Browser requests must come from the same host they are sent to. The old host stays
// valid so that pages opened before the move to play.bizdavar.com keep working.
const PLAY_HOSTS=['play.bizdavar.com','bizdavar.com'];
function play_origin_ok(): bool {
    $host=strtolower((string)($_SERVER['HTTP_HOST']??''));
    return in_array($host,PLAY_HOSTS,true)&&($_SERVER['HTTP_ORIGIN']??'')==='https://'.$host;
}

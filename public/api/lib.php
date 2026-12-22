<?php
/* Harsh Poly Ropes – enquiry backend (shared hosting, PHP 8 + SQLite, no database setup needed). */
declare(strict_types=1);

const HPR_DATA = __DIR__ . '/data';
const HPR_DEFAULT_NOTIFY = 'info@harshpolyropes.com';

function hpr_db(): PDO {
    static $db = null;
    if ($db) return $db;
    if (!is_dir(HPR_DATA)) mkdir(HPR_DATA, 0750, true);
    $db = new PDO('sqlite:' . HPR_DATA . '/enquiries.sqlite');
    $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    $db->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
    $db->exec('PRAGMA journal_mode=WAL');
    $db->exec("CREATE TABLE IF NOT EXISTS enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        created_at TEXT NOT NULL, type TEXT NOT NULL,
        name TEXT, phone TEXT, email TEXT, company TEXT, city TEXT, product TEXT, message TEXT,
        data TEXT, page TEXT, ip TEXT,
        status TEXT NOT NULL DEFAULT 'new', notes TEXT DEFAULT '', updated_at TEXT,
        emailed INTEGER DEFAULT 0)");
    $db->exec('CREATE TABLE IF NOT EXISTS hits (kind TEXT, ip TEXT, ts INTEGER)');
    $db->exec('CREATE INDEX IF NOT EXISTS hits_i ON hits(kind, ip, ts)');
    return $db;
}

function hpr_settings(): array {
    $f = HPR_DATA . '/settings.json';
    $s = is_file($f) ? (json_decode((string)file_get_contents($f), true) ?: []) : [];
    return $s + ['notify_to' => HPR_DEFAULT_NOTIFY, 'smtp_host' => 'smtp.hostinger.com', 'smtp_port' => 465,
                 'smtp_user' => HPR_DEFAULT_NOTIFY, 'smtp_pass' => '', 'from_name' => 'Harsh Poly Ropes Website'];
}
function hpr_save_settings(array $s): void {
    if (!is_dir(HPR_DATA)) mkdir(HPR_DATA, 0750, true);
    $f = HPR_DATA . '/settings.json';
    file_put_contents($f, json_encode($s, JSON_PRETTY_PRINT), LOCK_EX);
    @chmod($f, 0600);
}

function hpr_ip(): string { return substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 64); }

/* Count recent hits of a kind from this IP and record one more. */
function hpr_too_many(string $kind, int $max, int $windowSec, bool $record = true): bool {
    $db = hpr_db(); $ip = hpr_ip(); $now = time();
    $db->prepare('DELETE FROM hits WHERE ts < ?')->execute([$now - 86400]);
    $q = $db->prepare('SELECT COUNT(*) FROM hits WHERE kind=? AND ip=? AND ts>=?');
    $q->execute([$kind, $ip, $now - $windowSec]);
    $n = (int)$q->fetchColumn();
    if ($record) $db->prepare('INSERT INTO hits(kind, ip, ts) VALUES (?,?,?)')->execute([$kind, $ip, $now]);
    return $n >= $max;
}

function hpr_clean(?string $v, int $max = 2000): string {
    $v = trim(str_replace("\0", '', (string)$v));
    return mb_substr($v, 0, $max);
}
function hpr_header_safe(string $v): string { return trim(preg_replace('/[\r\n]+/', ' ', $v)); }

/* Send mail via authenticated SMTP (Hostinger: smtp.hostinger.com:465, SSL). Falls back to PHP mail(). */
function hpr_mail(string $to, string $subject, string $body, string $replyTo = ''): array {
    $s = hpr_settings();
    $from = $s['smtp_user'] ?: HPR_DEFAULT_NOTIFY;
    $subject = hpr_header_safe($subject);
    $headers = [
        'From: ' . '=?UTF-8?B?' . base64_encode($s['from_name']) . '?= <' . $from . '>',
        'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: 8bit',
        'Date: ' . date('r'), 'Message-ID: <' . bin2hex(random_bytes(8)) . '@' . (explode('@', $from)[1] ?? 'localhost') . '>',
    ];
    if ($replyTo && filter_var($replyTo, FILTER_VALIDATE_EMAIL)) $headers[] = 'Reply-To: ' . $replyTo;
    $encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

    if ($s['smtp_pass'] !== '') {
        $err = hpr_smtp($s, $from, $to, "To: <$to>\r\nSubject: $encSubject\r\n" . implode("\r\n", $headers) . "\r\n\r\n" . $body);
        return $err === '' ? [true, 'smtp'] : [false, $err];
    }
    $ok = @mail($to, $encSubject, $body, implode("\r\n", $headers), '-f' . $from);
    return [$ok, $ok ? 'mail()' : 'mail() failed – add the mailbox password under Settings'];
}

function hpr_smtp(array $s, string $from, string $to, string $msg): string {
    $host = ((int)$s['smtp_port'] === 465 ? 'ssl://' : 'tcp://') . $s['smtp_host'] . ':' . (int)$s['smtp_port'];
    $fp = @stream_socket_client($host, $eno, $estr, 15);
    if (!$fp) return "SMTP connect failed: $estr";
    stream_set_timeout($fp, 15);
    $read = function () use ($fp) { $d = ''; while (($l = fgets($fp, 515)) !== false) { $d .= $l; if (isset($l[3]) && $l[3] === ' ') break; } return $d; };
    $cmd = function (string $c, array $ok) use ($fp, $read) { if ($c !== '') fwrite($fp, $c . "\r\n"); $r = $read(); return in_array(substr($r, 0, 3), $ok, true) ? '' : trim($r); };
    $steps = [['', ['220']], ['EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), ['250']]];
    if ((int)$s['smtp_port'] === 587) { $steps[] = ['STARTTLS', ['220']]; }
    foreach ($steps as [$c, $ok]) { if ($e = $cmd($c, $ok)) { fclose($fp); return "SMTP: $e"; } }
    if ((int)$s['smtp_port'] === 587) {
        stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT);
        if ($e = $cmd('EHLO ' . ($_SERVER['SERVER_NAME'] ?? 'localhost'), ['250'])) { fclose($fp); return "SMTP: $e"; }
    }
    $seq = [['AUTH LOGIN', ['334']], [base64_encode($s['smtp_user']), ['334']], [base64_encode($s['smtp_pass']), ['235']],
            ["MAIL FROM:<$from>", ['250']], ["RCPT TO:<$to>", ['250', '251']], ['DATA', ['354']]];
    foreach ($seq as [$c, $ok]) { if ($e = $cmd($c, $ok)) { fclose($fp); return "SMTP: $e"; } }
    $msg = preg_replace('/^\./m', '..', str_replace(["\r\n", "\n"], ["\n", "\r\n"], $msg));
    if ($e = $cmd($msg . "\r\n.", ['250'])) { fclose($fp); return "SMTP: $e"; }
    $cmd('QUIT', ['221']); fclose($fp);
    return '';
}

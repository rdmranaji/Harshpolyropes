<?php
/* Harsh Poly Ropes – enquiry admin panel. One admin ID + password, set on first visit. */
declare(strict_types=1);
require __DIR__ . '/../api/lib.php';

$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
session_name('hpr_admin');
session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
session_start();
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header('Referrer-Policy: same-origin');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'");

function h(?string $s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function csrf(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(16)); }
function check_csrf(): void { if (!hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? ''))) { http_response_code(400); exit('Session expired. Go back and try again.'); } }
function go(string $q = ''): never { header('Location: ./' . ($q ? "?$q" : '')); exit; }
function flash(?string $m = null): ?string { if ($m !== null) { $_SESSION['flash'] = $m; return null; } $f = $_SESSION['flash'] ?? null; unset($_SESSION['flash']); return $f; }

$s = hpr_settings();
$a = (string)($_GET['a'] ?? '');
$authed = !empty($_SESSION['uid']) && ($_SESSION['uid'] === ($s['admin_user'] ?? null));
const STATUSES = ['new' => 'New', 'contacted' => 'Contacted', 'quoted' => 'Quoted', 'won' => 'Order won', 'closed' => 'Closed'];
const TYPES = ['quote' => 'Quote', 'dealer' => 'Dealer', 'product' => 'Product'];

/* ---------- first-run setup ---------- */
if (empty($s['admin_hash'])) {
    $err = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        check_csrf();
        $u = trim((string)($_POST['user'] ?? '')); $p = (string)($_POST['pass'] ?? '');
        $codeFile = HPR_DATA . '/setup-code.txt';
        $code = is_file($codeFile) ? trim((string)file_get_contents($codeFile)) : '';
        if ($code === '' || hpr_too_many('setup', 10, 3600) || !hash_equals($code, trim((string)($_POST['code'] ?? '')))) $err = 'Setup code is wrong. Use the code Global Web Guru gave you.';
        elseif (strlen($u) < 3) $err = 'Choose a login ID of at least 3 characters.';
        elseif (strlen($p) < 10) $err = 'Password must be at least 10 characters.';
        elseif ($p !== ($_POST['pass2'] ?? '')) $err = 'The two passwords do not match.';
        else {
            $s['admin_user'] = $u; $s['admin_hash'] = password_hash($p, PASSWORD_DEFAULT);
            $s['notify_to'] = filter_var($_POST['notify'] ?? '', FILTER_VALIDATE_EMAIL) ?: HPR_DEFAULT_NOTIFY;
            $s['smtp_user'] = $s['notify_to']; $s['smtp_pass'] = (string)($_POST['smtp_pass'] ?? '');
            hpr_save_settings($s);
            @unlink($codeFile);
            session_regenerate_id(true); $_SESSION['uid'] = $u;
            flash('Admin account created. You are logged in.'); go();
        }
    }
    page('Set up admin', function () use ($err) { ?>
      <form method="post" class="card narrow">
        <h1>Set up the admin panel</h1>
        <p class="muted">This shows only once. Choose the login ID and password that will open this panel.</p>
        <?php if ($err) echo '<p class="err">' . h($err) . '</p>'; ?>
        <input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
        <label>Setup code<input name="code" required autocomplete="off"></label>
        <label>Login ID<input name="user" required autocomplete="username"></label>
        <label>Password (10+ characters)<input name="pass" type="password" required minlength="10" autocomplete="new-password"></label>
        <label>Repeat password<input name="pass2" type="password" required minlength="10" autocomplete="new-password"></label>
        <hr>
        <label>Send enquiry emails to<input name="notify" type="email" value="<?= h(HPR_DEFAULT_NOTIFY) ?>"></label>
        <label>Mailbox password for that email (Hostinger), optional<input name="smtp_pass" type="password" autocomplete="off"></label>
        <p class="muted small">With the mailbox password, emails go out through Hostinger's mail server and land reliably in the inbox. You can add it later under Settings.</p>
        <button>Create admin account</button>
      </form>
    <?php }); exit;
}

/* ---------- login / logout ---------- */
if ($a === 'logout') { $_SESSION = []; session_destroy(); go(); }
if (!$authed) {
    $err = '';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        check_csrf();
        if (hpr_too_many('login', 5, 900, false)) $err = 'Too many wrong attempts. Try again in 15 minutes.';
        elseif (hash_equals($s['admin_user'], trim((string)($_POST['user'] ?? ''))) && password_verify((string)($_POST['pass'] ?? ''), $s['admin_hash'])) {
            session_regenerate_id(true); $_SESSION['uid'] = $s['admin_user']; go();
        } else { hpr_too_many('login', 5, 900, true); $err = 'Wrong login ID or password.'; }
    }
    page('Login', function () use ($err) { ?>
      <form method="post" class="card narrow">
        <h1>Enquiries login</h1>
        <?php if ($err) echo '<p class="err">' . h($err) . '</p>'; ?>
        <input type="hidden" name="csrf" value="<?= h(csrf()) ?>">
        <label>Login ID<input name="user" required autocomplete="username" autofocus></label>
        <label>Password<input name="pass" type="password" required autocomplete="current-password"></label>
        <button>Log in</button>
      </form>
    <?php }); exit;
}

$db = hpr_db();

/* ---------- actions ---------- */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_csrf();
    if ($a === 'update') {
        $id = (int)$_POST['id'];
        $st = array_key_exists($_POST['status'] ?? '', STATUSES) ? $_POST['status'] : 'new';
        $db->prepare('UPDATE enquiries SET status=?, notes=?, updated_at=? WHERE id=?')->execute([$st, hpr_clean($_POST['notes'] ?? '', 5000), date('Y-m-d H:i:s'), $id]);
        flash('Saved.'); go("a=view&id=$id");
    }
    if ($a === 'delete' && !empty($_POST['sure'])) { $db->prepare('DELETE FROM enquiries WHERE id=?')->execute([(int)$_POST['id']]); flash('Enquiry deleted.'); go(); }
    if ($a === 'settings') {
        if (($_POST['do'] ?? '') === 'password') {
            if (!password_verify((string)$_POST['old'], $s['admin_hash'])) { flash('Current password is wrong.'); go('a=settings'); }
            if (strlen((string)$_POST['new']) < 10 || $_POST['new'] !== $_POST['new2']) { flash('New password must be 10+ characters and match.'); go('a=settings'); }
            $s['admin_hash'] = password_hash((string)$_POST['new'], PASSWORD_DEFAULT); hpr_save_settings($s); flash('Password changed.'); go('a=settings');
        }
        if (($_POST['do'] ?? '') === 'email') {
            $s['notify_to'] = filter_var($_POST['notify'] ?? '', FILTER_VALIDATE_EMAIL) ?: $s['notify_to'];
            $s['smtp_user'] = filter_var($_POST['smtp_user'] ?? '', FILTER_VALIDATE_EMAIL) ?: $s['smtp_user'];
            if (($_POST['smtp_pass'] ?? '') !== '') $s['smtp_pass'] = (string)$_POST['smtp_pass'];
            if (!empty($_POST['clear_pass'])) $s['smtp_pass'] = '';
            hpr_save_settings($s); flash('Email settings saved.'); go('a=settings');
        }
        if (($_POST['do'] ?? '') === 'test') {
            [$ok, $info] = hpr_mail($s['notify_to'], 'Test email from your website', "This is a test from the Harsh Poly Ropes enquiry panel.\nIf you can read this, enquiry emails will arrive here.");
            flash($ok ? "Test email sent to {$s['notify_to']} ($info). Check the inbox and spam folder." : "Could not send: $info"); go('a=settings');
        }
    }
}

if ($a === 'export') {
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="harsh-enquiries-' . date('Y-m-d') . '.csv"');
    $o = fopen('php://output', 'w'); fwrite($o, "\xEF\xBB\xBF");
    fputcsv($o, ['ID', 'Date', 'Type', 'Status', 'Name', 'Phone', 'Email', 'Company', 'City', 'Product', 'Message', 'All details', 'Notes']);
    foreach ($db->query('SELECT * FROM enquiries ORDER BY id DESC') as $r) {
        $det = implode(' | ', array_map(fn($k, $v) => "$k: $v", array_keys($d = json_decode($r['data'] ?? '{}', true) ?: []), $d));
        fputcsv($o, [$r['id'], $r['created_at'], TYPES[$r['type']] ?? $r['type'], STATUSES[$r['status']] ?? $r['status'], $r['name'], $r['phone'], $r['email'], $r['company'], $r['city'], $r['product'], $r['message'], $det, $r['notes']]);
    }
    exit;
}

/* ---------- pages ---------- */
if ($a === 'view') {
    $q = $db->prepare('SELECT * FROM enquiries WHERE id=?'); $q->execute([(int)($_GET['id'] ?? 0)]); $r = $q->fetch();
    if (!$r) go();
    if ($r['status'] === 'new') { /* opening keeps it "new" until the team changes it */ }
    page('Enquiry #' . $r['id'], function () use ($r) {
        $d = json_decode($r['data'] ?? '{}', true) ?: [];
        $wa = preg_replace('/\D/', '', (string)$r['phone']); if (strlen($wa) === 10) $wa = '91' . $wa; ?>
      <p><a href="./">← All enquiries</a></p>
      <div class="grid2">
        <div class="card">
          <h1><?= h($r['name']) ?> <span class="pill t-<?= h($r['type']) ?>"><?= h(TYPES[$r['type']] ?? $r['type']) ?></span></h1>
          <p class="muted">#<?= (int)$r['id'] ?> · <?= h(date('d M Y, h:i A', strtotime($r['created_at']))) ?> · <?= $r['emailed'] ? 'emailed' : 'email not sent' ?></p>
          <div class="actions">
            <?php if ($wa): ?><a class="btn wa" href="https://wa.me/<?= h($wa) ?>" target="_blank" rel="noopener">WhatsApp</a><?php endif; ?>
            <?php if ($r['phone']): ?><a class="btn" href="tel:<?= h($r['phone']) ?>">Call</a><?php endif; ?>
            <?php if ($r['email']): ?><a class="btn" href="mailto:<?= h($r['email']) ?>">Email</a><?php endif; ?>
          </div>
          <table class="kv"><?php foreach ($d as $k => $v) if ($v !== '') echo '<tr><th>' . h((string)$k) . '</th><td>' . nl2br(h((string)$v)) . '</td></tr>'; ?>
            <tr><th>Page</th><td><?= h($r['page']) ?></td></tr></table>
        </div>
        <form method="post" action="?a=update" class="card">
          <input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
          <label>Status<select name="status"><?php foreach (STATUSES as $k => $l) echo '<option value="' . $k . '"' . ($k === $r['status'] ? ' selected' : '') . '>' . $l . '</option>'; ?></select></label>
          <label>Notes (only your team sees these)<textarea name="notes" rows="8"><?= h($r['notes']) ?></textarea></label>
          <button>Save</button>
        </form>
      </div>
      <form method="post" action="?a=delete" class="right">
        <input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
        <label class="check" style="justify-content:flex-end"><input type="checkbox" name="sure" value="1" required> Yes, delete this enquiry permanently</label>
        <button class="link danger">Delete enquiry</button>
      </form>
    <?php }); exit;
}

if ($a === 'settings') {
    page('Settings', function () use ($s) { ?>
      <p><a href="./">← All enquiries</a></p>
      <div class="grid2">
        <form method="post" action="?a=settings" class="card">
          <h2>Enquiry emails</h2><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="do" value="email">
          <label>Send enquiries to<input name="notify" type="email" value="<?= h($s['notify_to']) ?>"></label>
          <label>Send from (Hostinger mailbox)<input name="smtp_user" type="email" value="<?= h($s['smtp_user']) ?>"></label>
          <label>Mailbox password <?= $s['smtp_pass'] !== '' ? '(saved – leave empty to keep)' : '(not set: using PHP mail)' ?><input name="smtp_pass" type="password" autocomplete="off"></label>
          <?php if ($s['smtp_pass'] !== ''): ?><label class="check"><input type="checkbox" name="clear_pass" value="1"> Remove saved mailbox password</label><?php endif; ?>
          <p class="muted small">Server: <?= h($s['smtp_host']) ?>, port <?= (int)$s['smtp_port'] ?> (SSL).</p>
          <button>Save email settings</button>
        </form>
        <div>
          <form method="post" action="?a=settings" class="card">
            <h2>Send a test email</h2><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="do" value="test">
            <p class="muted">Sends a test to <?= h($s['notify_to']) ?>.</p><button>Send test email</button>
          </form>
          <form method="post" action="?a=settings" class="card">
            <h2>Change password</h2><input type="hidden" name="csrf" value="<?= h(csrf()) ?>"><input type="hidden" name="do" value="password">
            <p class="muted">Login ID: <b><?= h($s['admin_user']) ?></b></p>
            <label>Current password<input name="old" type="password" required autocomplete="current-password"></label>
            <label>New password (10+ characters)<input name="new" type="password" required minlength="10" autocomplete="new-password"></label>
            <label>Repeat new password<input name="new2" type="password" required minlength="10" autocomplete="new-password"></label>
            <button>Change password</button>
          </form>
        </div>
      </div>
    <?php }); exit;
}

/* list */
$st = array_key_exists($_GET['status'] ?? '', STATUSES) ? $_GET['status'] : '';
$ty = array_key_exists($_GET['type'] ?? '', TYPES) ? $_GET['type'] : '';
$qq = trim((string)($_GET['q'] ?? ''));
$w = []; $p = [];
if ($st) { $w[] = 'status=?'; $p[] = $st; }
if ($ty) { $w[] = 'type=?'; $p[] = $ty; }
if ($qq !== '') { $w[] = '(name LIKE ? OR phone LIKE ? OR city LIKE ? OR company LIKE ? OR product LIKE ? OR data LIKE ?)'; array_push($p, ...array_fill(0, 6, "%$qq%")); }
$sql = 'SELECT * FROM enquiries' . ($w ? ' WHERE ' . implode(' AND ', $w) : '') . ' ORDER BY id DESC LIMIT 500';
$q = $db->prepare($sql); $q->execute($p); $rows = $q->fetchAll();
$counts = array_column($db->query('SELECT status, COUNT(*) c FROM enquiries GROUP BY status')->fetchAll(), 'c', 'status');
$total = array_sum($counts);
$today = (int)$db->query("SELECT COUNT(*) FROM enquiries WHERE created_at >= date('now','localtime')")->fetchColumn();

page('Enquiries', function () use ($rows, $counts, $total, $today, $st, $ty, $qq) { ?>
  <div class="stats">
    <a href="./" class="<?= !$st ? 'on' : '' ?>"><b><?= $total ?></b>All</a>
    <?php foreach (STATUSES as $k => $l): ?><a href="?status=<?= $k ?>" class="<?= $st === $k ? 'on' : '' ?>"><b><?= (int)($counts[$k] ?? 0) ?></b><?= $l ?></a><?php endforeach; ?>
    <span><b><?= $today ?></b>Today</span>
  </div>
  <form class="filters" method="get">
    <?php if ($st) echo '<input type="hidden" name="status" value="' . h($st) . '">'; ?>
    <input name="q" value="<?= h($qq) ?>" placeholder="Search name, phone, city, product…">
    <select name="type"><option value="">All types</option><?php foreach (TYPES as $k => $l) echo '<option value="' . $k . '"' . ($ty === $k ? ' selected' : '') . ">$l</option>"; ?></select>
    <button>Filter</button><a class="btn" href="?a=export">Download Excel (CSV)</a>
  </form>
  <?php if (!$rows): ?><div class="card"><p class="muted">No enquiries yet. New website enquiries will appear here and be emailed to you.</p></div>
  <?php else: ?>
  <div class="card tablewrap"><table class="list">
    <thead><tr><th>Date</th><th>Type</th><th>Name</th><th>Phone</th><th>City</th><th>Product</th><th>Status</th></tr></thead>
    <tbody><?php foreach ($rows as $r): ?>
      <tr class="<?= $r['status'] === 'new' ? 'new' : '' ?>">
        <td data-l="Date"><?= h(date('d M, h:i A', strtotime($r['created_at']))) ?></td>
        <td data-l="Type"><span class="pill t-<?= h($r['type']) ?>"><?= h(TYPES[$r['type']] ?? $r['type']) ?></span></td>
        <td data-l="Name"><a href="?a=view&id=<?= (int)$r['id'] ?>"><?= h($r['name']) ?></a><?= $r['company'] ? '<br><small>' . h($r['company']) . '</small>' : '' ?></td>
        <td data-l="Phone"><?= h($r['phone']) ?></td>
        <td data-l="City"><?= h($r['city']) ?></td>
        <td data-l="Product"><?= h($r['product']) ?></td>
        <td data-l="Status"><span class="pill s-<?= h($r['status']) ?>"><?= h(STATUSES[$r['status']] ?? $r['status']) ?></span></td>
      </tr><?php endforeach; ?></tbody></table></div>
  <?php endif;
});

/* ---------- layout ---------- */
function page(string $title, callable $body): void {
    $authed = !empty($_SESSION['uid']); $f = flash(); ?>
<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow"><title><?= h($title) ?> · Harsh Poly Ropes admin</title>
<style>
:root{--ink:#0b0c0e;--acc:#f7a621;--line:#e3dfd8;--stone:#f4f2ee;--muted:#6b6f76}
*{box-sizing:border-box}body{margin:0;font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--stone)}
header{background:var(--ink);color:#fff;padding:.8rem 4vw;display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}
header b{font-size:1.05rem}header b span{color:var(--acc)}header nav{display:flex;gap:1.2rem}header a{color:#fff;text-decoration:none;opacity:.85}
main{padding:1.5rem 4vw 4rem;max-width:1300px;margin:0 auto}
a{color:#7a4a00}h1{font-size:1.5rem;margin:.2rem 0}h2{font-size:1.15rem;margin:0 0 .8rem}
.card{background:#fff;border:1px solid var(--line);border-radius:14px;padding:1.3rem;margin-bottom:1rem}
.narrow{max-width:440px;margin:6vh auto}.muted{color:var(--muted)}.small{font-size:.85rem}
label{display:grid;gap:.3rem;font-weight:600;font-size:.88rem;margin:.8rem 0}
input,select,textarea{font:inherit;font-size:16px;padding:.65rem .75rem;border:1px solid var(--line);border-radius:10px;width:100%;background:#fff}
button,.btn{font:600 .92rem system-ui;background:var(--acc);color:var(--ink);border:0;border-radius:999px;padding:.7rem 1.2rem;cursor:pointer;text-decoration:none;display:inline-block;min-height:44px}
.btn{background:#fff;border:1px solid var(--ink)}.btn.wa{background:#25d366;color:#fff;border:0}
button.link{background:none;padding:0;min-height:auto;color:var(--muted);text-decoration:underline}.danger{color:#b42318!important}
.err{background:#fde8e8;color:#8a1c1c;padding:.6rem .8rem;border-radius:8px}.flash{background:#e7f6ec;color:#14532d;padding:.7rem 1rem;border-radius:10px;margin-bottom:1rem}
.check{display:flex;align-items:center;gap:.5rem;font-weight:500}.check input{width:auto}
.stats{display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1rem}
.stats a,.stats span{background:#fff;border:1px solid var(--line);border-radius:12px;padding:.6rem 1rem;text-decoration:none;color:var(--ink);font-size:.85rem;min-width:96px}
.stats b{display:block;font-size:1.4rem}.stats .on{border-color:var(--ink);box-shadow:inset 0 0 0 1px var(--ink)}
.filters{display:flex;gap:.6rem;flex-wrap:wrap;margin-bottom:1rem}.filters input{flex:1;min-width:200px;width:auto}.filters select{width:auto}
.tablewrap{padding:0;overflow-x:auto}table{width:100%;border-collapse:collapse}
.list th,.list td{text-align:left;padding:.75rem 1rem;border-bottom:1px solid var(--line);vertical-align:top}
.list th{font-size:.78rem;color:var(--muted);font-weight:600;background:#faf9f7}
.list tbody tr:hover{background:#fffaf0}.list tr.new td:first-child{box-shadow:inset 4px 0 0 var(--acc)}
.list a{font-weight:600;text-decoration:none;color:var(--ink)}
.pill{display:inline-block;font-size:.75rem;font-weight:600;padding:.15rem .6rem;border-radius:999px;background:var(--stone);white-space:nowrap}
.s-new{background:#fff2d6;color:#7a4a00}.s-contacted{background:#e0ecff;color:#1e40af}.s-quoted{background:#ede4ff;color:#5b21b6}.s-won{background:#dcfce7;color:#166534}.s-closed{background:#eee;color:#555}
.t-dealer{background:#0b0c0e;color:#fff}
.kv th{width:38%;text-align:left;color:var(--muted);font-weight:600;padding:.55rem .6rem .55rem 0;vertical-align:top;font-size:.88rem}.kv td{padding:.55rem 0;border-bottom:1px solid var(--line)}
.grid2{display:grid;grid-template-columns:1.3fr 1fr;gap:1rem;align-items:start}.actions{display:flex;gap:.5rem;flex-wrap:wrap;margin:1rem 0}
.right{text-align:right}hr{border:0;border-top:1px solid var(--line);margin:1.2rem 0}
@media(max-width:800px){.grid2{grid-template-columns:1fr}.list thead{display:none}.list tr{display:grid;padding:.6rem 0;border-bottom:1px solid var(--line)}.list td{border:0;padding:.2rem 1rem}.list td::before{content:attr(data-l)": ";color:var(--muted);font-size:.8rem}}
</style></head><body>
<header><b>HARSH <span>POLY ROPES</span> · Enquiries</b><?php if ($authed): ?><nav><a href="./">Enquiries</a><a href="?a=settings">Settings</a><a href="?a=logout">Log out</a></nav><?php endif; ?></header>
<main><?php if ($f) echo '<div class="flash">' . h($f) . '</div>'; $body(); ?></main></body></html>
<?php }

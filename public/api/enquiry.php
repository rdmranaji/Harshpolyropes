<?php
/* POST endpoint for website forms. Stores the enquiry and emails it to the notify address. */
declare(strict_types=1);
require __DIR__ . '/lib.php';
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');

function out(int $code, array $j): never { http_response_code($code); echo json_encode($j); exit; }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(405, ['ok' => false]);
$in = json_decode((string)file_get_contents('php://input'), true);
if (!is_array($in)) out(400, ['ok' => false]);
if (!empty($in['website'])) out(200, ['ok' => true]);           // honeypot: bots fill hidden field
if (hpr_too_many('enquiry', 15, 3600)) out(429, ['ok' => false, 'error' => 'Too many enquiries, please WhatsApp us.']);

$type = in_array($in['type'] ?? '', ['quote', 'dealer', 'product'], true) ? $in['type'] : 'quote';
$f = is_array($in['fields'] ?? null) ? $in['fields'] : [];
$fields = [];
foreach (array_slice($f, 0, 30, true) as $k => $v) $fields[hpr_clean((string)$k, 60)] = hpr_clean(is_array($v) ? implode(', ', $v) : (string)$v, 2000);

$pick = fn(array $keys) => (function () use ($fields, $keys) { foreach ($keys as $k) if (!empty($fields[$k])) return $fields[$k]; return ''; })();
$row = [
    'name' => $pick(['Name', 'Your name']), 'phone' => $pick(['Phone', 'Phone / WhatsApp']), 'email' => $pick(['Email']),
    'company' => $pick(['Company', 'Firm name']), 'city' => $pick(['City']), 'product' => $pick(['Product', 'Interested in']),
    'message' => $pick(['Message']),
];
if ($row['name'] === '' || $row['phone'] === '') out(422, ['ok' => false, 'error' => 'Name and phone are required.']);

$db = hpr_db();
$db->prepare('INSERT INTO enquiries (created_at, type, name, phone, email, company, city, product, message, data, page, ip, updated_at)
              VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)')
   ->execute([date('Y-m-d H:i:s'), $type, $row['name'], $row['phone'], $row['email'], $row['company'], $row['city'],
              $row['product'], $row['message'], json_encode($fields, JSON_UNESCAPED_UNICODE),
              hpr_clean($in['page'] ?? '', 300), hpr_ip(), date('Y-m-d H:i:s')]);
$id = (int)$db->lastInsertId();

$labels = ['quote' => 'Quote request', 'dealer' => 'Dealer application', 'product' => 'Product enquiry'];
$lines = ["New {$labels[$type]} #$id from the website", str_repeat('-', 40)];
foreach ($fields as $k => $v) if ($v !== '') $lines[] = "$k: $v";
$lines[] = ''; $lines[] = 'Page: ' . hpr_clean($in['page'] ?? '', 300);
$lines[] = 'Received: ' . date('d M Y, h:i A');
$wa = preg_replace('/\D/', '', $row['phone']); if (strlen($wa) === 10) $wa = '91' . $wa;
if ($wa) $lines[] = "Reply on WhatsApp: https://wa.me/$wa";
$lines[] = ''; $lines[] = 'All enquiries: https://' . ($_SERVER['HTTP_HOST'] ?? 'www.harshpolyropes.com') . '/admin/';

$s = hpr_settings();
[$sent] = hpr_mail($s['notify_to'], "{$labels[$type]}: {$row['name']}" . ($row['city'] ? " ({$row['city']})" : ''), implode("\n", $lines), $row['email']);
$db->prepare('UPDATE enquiries SET emailed=? WHERE id=?')->execute([$sent ? 1 : 0, $id]);
out(200, ['ok' => true, 'id' => $id]);

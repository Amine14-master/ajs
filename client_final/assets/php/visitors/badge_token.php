<?php

if (!defined('BADGE_QR_SECRET')) {
    define('BADGE_QR_SECRET', hash('sha256', (defined('DB_NAME') ? DB_NAME : 'default') . '|ajs-badge-fallback'));
}

function ajs_badge_base64url_encode(string $bin): string
{
    return rtrim(strtr(base64_encode($bin), '+/', '-_'), '=');
}

function ajs_badge_base64url_decode(string $s): string
{
    $s = strtr($s, '-_', '+/');
    $pad = strlen($s) % 4;
    if ($pad > 0) {
        $s .= str_repeat('=', 4 - $pad);
    }
    $out = base64_decode($s, true);
    return $out === false ? '' : $out;
}

/**
 * Signed token encoding visitor identity for QR (v1 payload + HMAC).
 *
 * @param array{visitor_code: string, nom: string, prenom: string, email: string, fonction: string, wilaya: string} $data
 */
function ajs_badge_build_token(array $data): string
{
    $payload = [
        'v' => 1,
        'visitor_code' => $data['visitor_code'],
        'nom' => $data['nom'],
        'prenom' => $data['prenom'],
        'email' => $data['email'],
        'fonction' => $data['fonction'],
        'wilaya' => $data['wilaya'],
        'iat' => time(),
    ];
    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false) {
        throw new RuntimeException('ajs_badge_build_token: json_encode failed');
    }
    $sig = hash_hmac('sha256', $json, BADGE_QR_SECRET, false);
    return ajs_badge_base64url_encode($json . '|' . $sig);
}

/**
 * @return array<string, mixed>|null Decoded payload v1 or null if invalid/tampered.
 */
function ajs_badge_decode_token(string $token): ?array
{
    $token = trim($token);
    if ($token === '') {
        return null;
    }
    $raw = ajs_badge_base64url_decode($token);
    if ($raw === '' || strrpos($raw, '|') === false) {
        return null;
    }
    $pos = strrpos($raw, '|');
    $json = substr($raw, 0, $pos);
    $sig = substr($raw, $pos + 1);
    if (!hash_equals(hash_hmac('sha256', $json, BADGE_QR_SECRET, false), $sig)) {
        return null;
    }
    $data = json_decode($json, true);
    if (!is_array($data) || (int)($data['v'] ?? 0) !== 1) {
        return null;
    }
    $code = $data['visitor_code'] ?? '';
    if (!is_string($code) || !preg_match('/^AJS-/', $code)) {
        return null;
    }
    return $data;
}

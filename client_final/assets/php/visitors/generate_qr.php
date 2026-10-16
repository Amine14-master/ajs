<?php
/**
 * Build absolute URL for visitor badge verification with signed payload (?t=).
 */
function ajs_visitor_badge_verify_url(string $badge_token): string
{
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost:8001';
    return $scheme . '://' . $host . '/assets/php/visitors/verify.php?t=' . rawurlencode($badge_token);
}

/** Legacy URL using only visitor_code (old printed badges still work). */
function ajs_visitor_verify_url($visitor_code)
{
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost:8001';
    return $scheme . '://' . $host . '/assets/php/visitors/verify.php?code=' . rawurlencode($visitor_code);
}

/**
 * Returns PNG file path (relative to this folder) when GD is available, else null.
 * Always sets full public URL for <img src> (local file or external QR service).
 * `png_binary` is filled whenever possible (e.g. DB storage on hosting without relying on disk URLs).
 *
 * @param string $badge_token Signed token from ajs_badge_build_token() (encodes full visitor fields in QR).
 * @return array{file_relative: ?string, qr_public_url: string, png_binary: ?string}
 */
function generateQRCode($badge_token)
{
    $verifyUrl = ajs_visitor_badge_verify_url($badge_token);

    $gdOk = extension_loaded('gd')
        && (function_exists('imagecreate') || function_exists('imagecreatetruecolor'));

    if (!$gdOk) {
        $remote = 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&ecc=M&data='
            . rawurlencode($verifyUrl);
        $ctx = stream_context_create([
            'http' => ['timeout' => 25, 'follow_location' => 1],
            'ssl'  => ['verify_peer' => true, 'verify_peer_name' => true],
        ]);
        $bin = @file_get_contents($remote, false, $ctx);

        return [
            'file_relative' => null,
            'qr_public_url' => $remote,
            'png_binary'    => ($bin !== false && strlen($bin) > 50) ? $bin : null,
        ];
    }

    include_once __DIR__ . '/../phpqrcode/qrlib.php';

    $folder = 'qrcodes/';
    if (!file_exists($folder)) {
        mkdir($folder, 0777, true);
    }

    $file_name = 'badge_' . hash('sha256', $badge_token) . '.png';
    $file_path = $folder . $file_name;

    QRcode::png(
        $verifyUrl,
        $file_path,
        QR_ECLEVEL_M,
        8,
        2
    );

    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost:8001';
    $publicUrl = $scheme . '://' . $host . '/assets/php/visitors/' . ltrim($file_path, '/');

    $bin = @file_get_contents(__DIR__ . '/' . $file_path);

    return [
        'file_relative' => $file_path,
        'qr_public_url' => $publicUrl,
        'png_binary'    => ($bin !== false && strlen($bin) > 50) ? $bin : null,
    ];
}

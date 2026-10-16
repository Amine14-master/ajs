<?php
/**
 * Common CORS and security headers for admin API endpoints
 */

if (!defined('ADMIN_API_CONTEXT')) {
    if (headers_sent()) {
        return;
    }
}

// Robust Security Headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('X-XSS-Protection: 1; mode=block');
header('Referrer-Policy: strict-origin-when-cross-origin');

// Controlled origin handling
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';

if (!empty($origin)) {
    $parsed = parse_url($origin);
    $originHost = $parsed['host'] ?? '';
    // Allow same-host or authorized local/production domains
    if (
        $originHost === $host ||
        $originHost === 'localhost' ||
        $originHost === '127.0.0.1' ||
        preg_match('/(^|\.)(summit\.dz|algeriajobsummit\.dz)$/i', $originHost)
    ) {
        header("Access-Control-Allow-Origin: $origin");
        header('Access-Control-Allow-Credentials: true');
    }
}

header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

<?php
/**
 * Common CORS and security headers for admin API endpoints
 */

// Prevent direct access without proper context
if (!defined('ADMIN_API_CONTEXT')) {
    // Allow this to be included multiple times safely
    if (headers_sent()) {
        return; // Headers already sent, skip
    }
}

// CORS headers to prevent CORB issues
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

// Security headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');

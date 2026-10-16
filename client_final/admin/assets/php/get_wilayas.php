<?php
/**
 * Proxy: when the PHP built-in server uses admin/ as document root, /assets/php/*
 * maps here. Delegate to the project-root API.
 */
require dirname(__DIR__, 2) . '/assets/php/get_wilayas.php';

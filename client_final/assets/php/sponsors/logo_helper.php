<?php
/**
 * Sponsor/partner logo paths. DB stores relative path under assets/images/ (e.g. partner01.png, sponsors/file.png) or a full URL.
 */
if (!function_exists('ajs_sponsor_logo_web_src')) {

    function ajs_sponsor_logo_project_root(): string
    {
        // current file is in client/assets/php/sponsors/
        // we want the client/ root
        return dirname(__DIR__, 3);
    }

    /**
     * Public <img src> path relative to site root (e.g. assets/images/sponsors/x.png).
     * Picks the first path where a file exists (handles legacy admin uploads).
     */
    function ajs_sponsor_logo_web_src(?string $logo): string
    {
        $logo = trim((string) $logo);
        if ($logo === '') {
            return '';
        }
        if (preg_match('#^https?://#i', $logo)) {
            return $logo;
        }
        $logo = str_replace('\\', '/', $logo);
        $root = ajs_sponsor_logo_project_root();

        // If logo already contains assets/ or admin/assets/
        if (strpos($logo, 'assets/') === 0) {
            if (is_file($root . '/' . $logo)) {
                return $logo;
            }
        }
        if (strpos($logo, 'admin/assets/') === 0) {
            if (is_file($root . '/' . $logo)) {
                return $logo;
            }
        }

        $clean_logo = basename($logo);

        // Candidates for is_file (relative to $root = client/) 
        // mapped to return value (relative to website root = client/)
        $search_map = [
            'assets/images/sponsors/' . $clean_logo => 'assets/images/sponsors/' . $clean_logo,
            'assets/images/' . $clean_logo          => 'assets/images/' . $clean_logo,
            'assets/php/exposants/uploads/logos/' . $clean_logo => 'assets/php/exposants/uploads/logos/' . $clean_logo,
            'admin/assets/uploads/sponsors/' . $clean_logo  => 'admin/assets/uploads/sponsors/' . $clean_logo,
            'admin/assets/images/sponsors/' . $clean_logo   => 'admin/assets/images/sponsors/' . $clean_logo,
        ];

        // Also check with the full original path if it's different and relative
        if ($logo !== $clean_logo && strpos($logo, '/') !== false) {
             $search_map[$logo] = $logo;
        }

        foreach ($search_map as $fs_rel => $web_rel) {
            if (is_file($root . '/' . $fs_rel)) {
                return $web_rel;
            }
        }

        // --- FUZZY FALLBACK ---
        // If logo is like "123456789_file.png" but the file is just "file.png" or vice-versa
        // Or if logo contains "partner" or "sponsor" which we have locally
        $stripped_logo = preg_replace('/^\d+_/', '', $logo);
        if ($stripped_logo !== $logo) {
            $fuzzy_map = [
                'assets/images/sponsors/' . $stripped_logo => 'assets/images/sponsors/' . $stripped_logo,
                'assets/images/' . $stripped_logo          => 'assets/images/' . $stripped_logo,
            ];
            foreach ($fuzzy_map as $fs_rel => $web_rel) {
                if (is_file($root . '/' . $fs_rel)) {
                    return $web_rel;
                }
            }
        }

        if (preg_match('/^partner\d+\./i', $logo)) {
            return 'assets/images/' . $logo;
        }
        if (strpos($logo, 'sponsors/') === 0) {
            return 'assets/images/' . $logo;
        }
        if (strpos($logo, '/') !== false) {
            return 'assets/images/' . ltrim($logo, '/');
        }
        return 'assets/images/sponsors/' . $logo;
    }

    /**
     * Path for admin pages under /admin/ (relative to admin/*.php).
     */
    function ajs_sponsor_logo_admin_src(?string $logo): string
    {
        $src = ajs_sponsor_logo_web_src($logo);
        if ($src === '') {
            return '';
        }
        if (preg_match('#^https?://#i', $src)) {
            return $src;
        }
        if (strpos($src, 'admin/') === 0) {
            return substr($src, strlen('admin/'));
        }
        return '../' . $src;
    }

    /**
     * Remove physical file(s) for a logo value (new path + legacy admin upload folder).
     */
    function ajs_sponsor_logo_unlink_files(?string $logo): void
    {
        if (!$logo || preg_match('#^https?://#i', $logo)) {
            return;
        }
        $root = ajs_sponsor_logo_project_root();
        $norm = str_replace('\\', '/', $logo);
        $basename = basename($norm);

        $paths = [];
        $web = ajs_sponsor_logo_web_src($logo);
        if ($web !== '' && !preg_match('#^https?://#i', $web)) {
            $paths[] = $root . '/' . $web;
        }
        $paths[] = $root . '/admin/assets/uploads/sponsors/' . $basename;
        $paths[] = $root . '/assets/images/sponsors/' . $basename;

        $paths = array_unique($paths);
        foreach ($paths as $p) {
            if (is_file($p)) {
                @unlink($p);
            }
        }
    }
}

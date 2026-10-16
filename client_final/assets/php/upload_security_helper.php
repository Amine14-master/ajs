<?php
/**
 * Shared Secure File Upload & Validation Helper
 * Protection against Arbitrary File Upload & Remote Code Execution (RCE)
 */

if (!function_exists('secure_validate_and_upload_file')) {
    /**
     * Securely validates and uploads a file with extension allowlisting,
     * MIME inspection, randomized file naming, and directory permission enforcement.
     *
     * @param array  $fileArray         $_FILES['field']
     * @param string $targetDir         Destination directory path
     * @param array  $allowedExtensions Allowed file extensions (lowercase)
     * @param array  $allowedMimeTypes  Allowed MIME types from finfo
     * @param int    $maxSizeBytes      Max size in bytes (default 5MB)
     * @param string $prefix            Filename prefix
     * @return array ['success' => bool, 'filename' => string, 'error' => string]
     */
    function secure_validate_and_upload_file(
        array $fileArray,
        string $targetDir,
        array $allowedExtensions = ['jpg', 'jpeg', 'png', 'webp'],
        array $allowedMimeTypes = ['image/jpeg', 'image/png', 'image/webp'],
        int $maxSizeBytes = 5242880,
        string $prefix = 'file_'
    ): array {
        if (!isset($fileArray['error']) || is_array($fileArray['error'])) {
            return ['success' => false, 'error' => 'Paramètres de fichier invalides.'];
        }

        switch ($fileArray['error']) {
            case UPLOAD_ERR_OK:
                break;
            case UPLOAD_ERR_NO_FILE:
                return ['success' => false, 'error' => 'Aucun fichier téléchargé.'];
            case UPLOAD_ERR_INI_SIZE:
            case UPLOAD_ERR_FORM_SIZE:
                return ['success' => false, 'error' => 'Fichier trop volumineux.'];
            default:
                return ['success' => false, 'error' => 'Erreur de téléchargement du fichier.'];
        }

        if ($fileArray['size'] > $maxSizeBytes) {
            return ['success' => false, 'error' => 'Le fichier dépasse la taille maximale autorisée.'];
        }

        if ($fileArray['size'] <= 0) {
            return ['success' => false, 'error' => 'Fichier vide non autorisé.'];
        }

        // Strict extension validation
        $rawExt = pathinfo($fileArray['name'], PATHINFO_EXTENSION);
        $ext = strtolower(preg_replace('/[^a-zA-Z0-9]/', '', $rawExt));

        // Dangerous extensions blacklist check
        $dangerousExts = [
            'php', 'php3', 'php4', 'php5', 'php7', 'php8', 'phtml', 'phps', 'phar',
            'inc', 'cgi', 'pl', 'py', 'sh', 'bash', 'exe', 'bat', 'cmd', 'msi',
            'vbs', 'vbe', 'js', 'jsp', 'asp', 'aspx', 'cer', 'asa', 'shtml', 'htaccess', 'htpasswd'
        ];
        if (in_array($ext, $dangerousExts, true)) {
            return ['success' => false, 'error' => 'Type de fichier strictement interdit.'];
        }

        if (!in_array($ext, $allowedExtensions, true)) {
            return ['success' => false, 'error' => 'Extension de fichier non autorisée.'];
        }

        // Server-side MIME verification using fileinfo
        if (class_exists('finfo')) {
            $finfo = new finfo(FILEINFO_MIME_TYPE);
            $mime = $finfo->file($fileArray['tmp_name']);
            if (!in_array($mime, $allowedMimeTypes, true)) {
                return ['success' => false, 'error' => 'Format réel du fichier non valide (' . htmlspecialchars($mime) . ').'];
            }
        }

        // Check image integrity if image
        if (in_array($ext, ['jpg', 'jpeg', 'png', 'webp'], true) && function_exists('getimagesize')) {
            $imageInfo = @getimagesize($fileArray['tmp_name']);
            if ($imageInfo === false) {
                return ['success' => false, 'error' => 'Le fichier n\'est pas une image valide.'];
            }
        }

        // Ensure directory exists with safe permissions
        $targetDir = rtrim($targetDir, '/\\') . DIRECTORY_SEPARATOR;
        if (!is_dir($targetDir)) {
            if (!mkdir($targetDir, 0755, true) && !is_dir($targetDir)) {
                return ['success' => false, 'error' => 'Impossible de créer le répertoire de destination.'];
            }
        }

        // Ensure .htaccess protection exists in target directory
        $htaccessPath = $targetDir . '.htaccess';
        if (!file_exists($htaccessPath)) {
            $htaccessContent = "# Disable script execution in uploads\n"
                . "<FilesMatch \"\\.(php|phtml|php[0-9]|phps|phar|inc|cgi|pl|py|sh|bash)$\">\n"
                . "    Order Deny,Allow\n"
                . "    Deny from all\n"
                . "</FilesMatch>\n"
                . "Options -ExecCGI -Indexes\n";
            @file_put_contents($htaccessPath, $htaccessContent);
        }

        // Generate safe random unique filename (no user input in filename)
        $safeName = $prefix . bin2hex(random_bytes(16)) . '.' . $ext;
        $destination = $targetDir . $safeName;

        if (!move_uploaded_file($fileArray['tmp_name'], $destination)) {
            return ['success' => false, 'error' => 'Échec de l\'enregistrement du fichier.'];
        }

        @chmod($destination, 0644);

        return [
            'success' => true,
            'filename' => $safeName,
            'filepath' => $destination,
            'extension' => $ext
        ];
    }
}

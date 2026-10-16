<?php
/**
 * Shared helpers so public registration (insert) and admin listing (select) stay coherent.
 */

if (!function_exists('ajs_reg_table_exists')) {
    function ajs_reg_table_exists(PDO $bdd, string $table): bool
    {
        try {
            $st = $bdd->prepare("SHOW TABLES LIKE ?");
            $st->execute([$table]);
            return (bool) $st->fetch();
        } catch (Throwable $e) {
            return false;
        }
    }

    function ajs_reg_ensure_visitors_table(PDO $bdd): void
    {
        $bdd->exec("CREATE TABLE IF NOT EXISTS visitors (
            id INT AUTO_INCREMENT PRIMARY KEY,
            visitor_code VARCHAR(100) NOT NULL DEFAULT '',
            nom VARCHAR(100) NOT NULL,
            prenom VARCHAR(100) NOT NULL,
            email VARCHAR(150) NOT NULL,
            phone VARCHAR(50) NULL,
            fonction VARCHAR(100) NOT NULL,
            wilaya VARCHAR(100) NOT NULL,
            source VARCHAR(100) DEFAULT 'Direct',
            qr_image_png MEDIUMBLOB NULL,
            qr_scanned TINYINT(1) DEFAULT 0,
            qr_scanned_at DATETIME NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");

        try {
            $cols = $bdd->query('SHOW COLUMNS FROM visitors')->fetchAll(PDO::FETCH_COLUMN, 0);
            $have = array_fill_keys($cols, true);
            if (empty($have['visitor_code'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN visitor_code VARCHAR(100) NOT NULL DEFAULT \'\' AFTER id');
            }
            if (empty($have['qr_scanned'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN qr_scanned TINYINT(1) DEFAULT 0');
            }
            if (empty($have['qr_scanned_at'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN qr_scanned_at DATETIME NULL');
            }
            if (empty($have['created_at'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP');
            }
            if (empty($have['updated_at'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP');
            }
            if (empty($have['phone'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN phone VARCHAR(50) NULL AFTER email');
            } else {
                // Ensure length is sufficient
                $bdd->exec('ALTER TABLE visitors MODIFY COLUMN phone VARCHAR(50) NULL');
            }
            if (empty($have['source'])) {
                $bdd->exec("ALTER TABLE visitors ADD COLUMN source VARCHAR(100) DEFAULT 'Direct' AFTER wilaya");
            }
            if (empty($have['qr_image_png'])) {
                $bdd->exec('ALTER TABLE visitors ADD COLUMN qr_image_png MEDIUMBLOB NULL');
            }
        } catch (Throwable $e) {
            // ignore migration edge cases
        }

        ajs_reg_fix_visitors_id_autoincrement($bdd);
    }

    /**
     * Legacy tables sometimes have id as PRIMARY KEY without AUTO_INCREMENT.
     * Inserts then reuse id=0 → SQLSTATE 23000 duplicate primary '0'.
     */
    function ajs_reg_fix_visitors_id_autoincrement(PDO $bdd): void
    {
        try {
            $db = $bdd->query('SELECT DATABASE()')->fetchColumn();
            if (!$db || !ajs_reg_table_exists($bdd, 'visitors')) {
                return;
            }
            $st = $bdd->prepare('
                SELECT EXTRA, COLUMN_KEY, DATA_TYPE
                FROM INFORMATION_SCHEMA.COLUMNS
                WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = \'id\'
            ');
            $st->execute([$db, 'visitors']);
            $row = $st->fetch(PDO::FETCH_ASSOC);
            if (!$row || ($row['COLUMN_KEY'] ?? '') !== 'PRI') {
                return;
            }
            $extra = strtolower((string) ($row['EXTRA'] ?? ''));
            if (strpos($extra, 'auto_increment') !== false) {
                return;
            }
            $bdd->exec('ALTER TABLE visitors MODIFY COLUMN id INT NOT NULL AUTO_INCREMENT');
            $maxId = (int) $bdd->query('SELECT COALESCE(MAX(id), 0) FROM visitors')->fetchColumn();
            $next = max(1, $maxId + 1);
            $bdd->exec('ALTER TABLE visitors AUTO_INCREMENT = ' . $next);
        } catch (Throwable $e) {
            error_log('ajs_reg_fix_visitors_id_autoincrement: ' . $e->getMessage());
        }
    }

    function ajs_reg_visitors_fetch_for_admin(PDO $bdd): array
    {
        ajs_reg_ensure_visitors_table($bdd);

        $hasCreatedAt = false;
        $col = $bdd->query("SHOW COLUMNS FROM visitors LIKE 'created_at'");
        if ($col && $col->rowCount() > 0) {
            $hasCreatedAt = true;
        }
        $orderBy = $hasCreatedAt ? 'v.created_at DESC' : 'v.id DESC';

        if (ajs_reg_table_exists($bdd, 'wilayas')) {
            $sql = "
                SELECT v.id, v.visitor_code, v.nom, v.prenom, v.email, v.phone, v.fonction, v.wilaya, v.source, v.qr_scanned, v.qr_scanned_at, v.created_at, v.updated_at, COALESCE(NULLIF(w.name, ''), NULLIF(v.wilaya, ''), '—') AS wilaya_name
                FROM visitors v
                LEFT JOIN wilayas w ON TRIM(CAST(v.wilaya AS CHAR)) = TRIM(CAST(w.wilaya_code AS CHAR))
                ORDER BY {$orderBy}
            ";
        } else {
            $sql = "
                SELECT v.id, v.visitor_code, v.nom, v.prenom, v.email, v.phone, v.fonction, v.wilaya, v.source, v.qr_scanned, v.qr_scanned_at, v.created_at, v.updated_at, NULL AS wilaya_name
                FROM visitors v
                ORDER BY {$orderBy}
            ";
        }

        $st = $bdd->query($sql);
        return $st ? $st->fetchAll(PDO::FETCH_ASSOC) : [];
    }

    /**
     * Ensures the 'type' column exists in the 'exposants' table.
     * Returns true if it exists or was successfully created.
     */
    function ajs_reg_exposants_ensure_type_column(PDO $bdd): bool
    {
        try {
            $stmt = $bdd->query("SHOW COLUMNS FROM exposants LIKE 'type'");
            if (!$stmt || $stmt->rowCount() == 0) {
                $bdd->exec("ALTER TABLE exposants ADD COLUMN type VARCHAR(20) DEFAULT 'exposant' AFTER status");
            }

            // Ensure extra phone columns
            $col2 = $bdd->query("SHOW COLUMNS FROM exposants LIKE 'telephone_2'");
            if (!$col2 || $col2->rowCount() == 0) {
                $bdd->exec("ALTER TABLE exposants ADD COLUMN telephone_2 VARCHAR(255) NULL, ADD COLUMN fix VARCHAR(255) NULL, ADD COLUMN fax VARCHAR(255) NULL");
            }
            return true;
        } catch (Exception $e) {
            error_log("Schema Error (ensure_type_column): " . $e->getMessage());
            return false;
        }
    }

    /**
     * Fetches exhibitors/sponsors with wilaya and pack resolution.
     * If type is 'exposant', it also includes records where type is NULL or empty ('').
     */
    function ajs_reg_exposants_fetch_for_admin(PDO $bdd, string $type = 'exposant'): array
    {
        $hasTypeCol   = ajs_reg_exposants_ensure_type_column($bdd);
        $hasWilayaCol = false;
        $hasPackCol   = false;
        $hasWilayasTable = ajs_reg_table_exists($bdd, 'wilayas');
        $hasPacksTable = ajs_reg_table_exists($bdd, 'packs');

        try {
            $cols = $bdd->query("SHOW COLUMNS FROM exposants")->fetchAll(PDO::FETCH_ASSOC);
            foreach ($cols as $c) {
                $f = strtolower($c['Field']);
                if ($f === 'wilaya') $hasWilayaCol = true;
                if ($f === 'pack')   $hasPackCol   = true;
            }
        } catch (Exception $e) {
            error_log("Schema Error (fetch_for_admin columns): " . $e->getMessage());
        }

        $useWilayas = $hasWilayaCol && $hasWilayasTable;
        $usePacks = $hasPackCol && $hasPacksTable;

        $wilayaSelect = $useWilayas ? " w.name AS wilaya_name " : " '—' AS wilaya_name ";
        $packSelect   = $usePacks   ? " p.name_fr AS pack_name " : " '—' AS pack_name ";
        
        $joinWilaya = $useWilayas ? " LEFT JOIN wilayas w ON TRIM(CAST(e.wilaya AS CHAR)) = TRIM(CAST(w.wilaya_code AS CHAR)) " : "";
        $joinPack   = $usePacks   ? " LEFT JOIN packs p ON TRIM(CAST(e.pack AS CHAR)) = TRIM(CAST(p.id AS CHAR)) " : "";

        $sql = "
            SELECT e.*, e.id AS id_expo, {$wilayaSelect}, {$packSelect}
            FROM exposants e
            {$joinWilaya}
            {$joinPack}
        ";

        $params = [];
        if ($hasTypeCol) {
            if ($type === 'exposant') {
                $sql .= " WHERE (e.type = ? OR e.type IS NULL OR e.type = '') 
                          AND (e.exposant_code NOT LIKE 'AJS-SPN-%' OR e.exposant_code IS NULL) ";
                $params[] = $type;
            } elseif ($type === 'sponsor') {
                $sql .= " WHERE (e.type = ? OR (e.exposant_code LIKE 'AJS-SPN-%')) ";
                $params[] = $type;
            } else {
                $sql .= " WHERE e.type = ? ";
                $params[] = $type;
            }
        } else {
            if ($type === 'sponsor') {
                $sql .= " WHERE (e.exposant_code LIKE 'AJS-SPN-%') ";
            } elseif ($type === 'exposant') {
                $sql .= " WHERE (e.exposant_code IS NULL OR e.exposant_code = '' OR e.exposant_code NOT LIKE 'AJS-SPN-%') ";
            }
        }

        $sql .= " ORDER BY e.id DESC ";

        try {
            $stmt = $bdd->prepare($sql);
            $stmt->execute($params);
            return $stmt->fetchAll(PDO::FETCH_ASSOC);
        } catch (Exception $e) {
            error_log("Query Error (fetch_for_admin): " . $e->getMessage() . " | SQL: " . $sql);
            return [];
        }
    }
    /**
     * Ensures the 'type' column exists in the 'packs' table.
     * Returns true if it exists or was successfully created.
     */
    function ajs_reg_packs_ensure_type_column(PDO $bdd): bool
    {
        try {
            $stmt = $bdd->query("SHOW COLUMNS FROM packs LIKE 'type'");
            if ($stmt && $stmt->rowCount() > 0) {
                return true;
            }
            // Check if column exists via information_schema (more reliable on some environments)
            $dbName = $bdd->query("SELECT DATABASE()")->fetchColumn();
            $check = $bdd->prepare("
                SELECT 1 FROM information_schema.COLUMNS 
                WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'packs' AND COLUMN_NAME = 'type'
            ");
            $check->execute([$dbName]);
            if ($check->rowCount() > 0) {
                return true;
            }

            $bdd->exec("ALTER TABLE packs ADD COLUMN type VARCHAR(20) DEFAULT 'exposant'");
            return true;
        } catch (Exception $e) {
            error_log("Schema Error (ensure_type_column packs): " . $e->getMessage());
            return false;
        }
    }
}
